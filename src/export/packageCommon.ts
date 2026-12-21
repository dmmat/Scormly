import type JSZip from 'jszip'
import { isScoredBlock, type Course } from '../types/course'
import { customThemeTokens, DEFAULT_CUSTOM_THEME } from '../theme/customTheme'
import { getMemoryAsset, memoryAssetPaths } from '../lib/assets'
import { htmlBundleDir } from '../lib/htmlBundle'
import { playerWording } from '../lib/courseWording'
import { SCORM_LAUNCH_FILE } from './scormManifest'
import { writeZip, ZipTooLargeError, ZIP_MAX_BYTES, type ZipEntry } from '../lib/zipStream'

// Shared helpers for building the export .zip (SCORM and cmi5). Both targets
// ship the same vanilla player; only the tracking script and the manifest
// differ, so the player/asset/course-data packaging lives here.

/** Tracking runtime to bundle: SCORM (scorm.js) or cmi5/xAPI (xapi.js). */
export type TrackingScript = 'scorm.js' | 'xapi.js'

const STATIC_FILES = ['index.html', 'player.css', 'player.js', 'kit.css']

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function sanitize(name: string): string {
  return (
    name.trim().replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-+|-+$/g, '') ||
    'course'
  )
}

// Passing score (0..100) declared in the manifest so the LMS knows the mastery
// threshold. Undefined when the course is not scored or has no scored blocks
// (quiz, ordering, fill in the blanks).
export function overallPassingScore(course: Course): number | undefined {
  if (!course.settings?.scored) return undefined
  const hasQuiz = course.lessons.some((l) =>
    l.blocks.some(isScoredBlock),
  )
  if (!hasQuiz) return undefined
  return Math.round(course.settings.passingScore)
}

type DirEntries = {
  entries(): AsyncIterableIterator<[string, FileSystemHandle]>
}

// Every assets/ path the course actually references. The course is scanned as
// JSON so this covers structured fields (image/video/audio/gallery/scenario
// src, cover) AND inline rich-text images (paths embedded in block HTML), and
// stays correct as new block types are added. Orphaned files left in assets/
// (e.g. after replacing a video) are therefore excluded from the package.
export function collectAssetPaths(course: Course): Set<string> {
  const paths = new Set<string>()
  // A path runs until a character that can't be part of a file name inside a
  // JSON string / HTML attribute / CSS url() (quote, backslash escape, angle
  // bracket, query/fragment, line break). Spaces, Unicode, parentheses and
  // %-escapes are allowed, so the match is lazy and must end in `.ext`
  // followed by a terminator: "see assets/a.png for details" stops at `.png`,
  // while "assets/my file (1).png" is matched whole. Candidates are only ever
  // compared against real files in assets/, so an over-match is harmless.
  const re = /assets\/[^"'<>\\`?#\r\n]+?\.[A-Za-z0-9]+(?=["'<>\\`?#)\s,;]|$)/gu
  let m: RegExpExecArray | null
  const json = JSON.stringify(course)
  while ((m = re.exec(json)) !== null) {
    paths.add(m[0])
    // URLs in HTML may be %-encoded and/or entity-escaped; the zip needs the
    // on-disk name.
    const unescaped = m[0].replace(/&amp;/g, '&')
    paths.add(unescaped)
    try {
      paths.add(decodeURIComponent(unescaped))
    } catch {
      // Malformed %-sequence: keep the literal path only.
    }
  }
  return paths
}

// Folders of custom HTML uploads (assets/html/<folder>/): the course names
// only the entry page, but the page loads its sibling files by relative path,
// so the whole folder ships.
export function collectBundleDirs(referenced: Set<string>): string[] {
  return [...new Set([...referenced].map(htmlBundleDir).filter((d): d is string => !!d))]
}

const isShipped = (path: string, referenced: Set<string>, dirs: string[]) =>
  referenced.has(path) || dirs.some((d) => path.startsWith(d))

// Recursively add a directory's files to the zip under `prefix`, returning paths.
// Only files whose path is in `referenced` are included.
async function addDir(
  zip: JSZip,
  dir: FileSystemDirectoryHandle,
  prefix: string,
  referenced: Set<string>,
  dirs: string[],
): Promise<string[]> {
  const paths: string[] = []
  for await (const [name, child] of (dir as unknown as DirEntries).entries()) {
    const path = prefix + name
    if (child.kind === 'directory') {
      paths.push(
        ...(await addDir(zip, child as FileSystemDirectoryHandle, path + '/', referenced, dirs)),
      )
    } else if (isShipped(path, referenced, dirs)) {
      const file = await (child as FileSystemFileHandle).getFile()
      addMedia(zip, path, file)
      paths.push(path)
    }
  }
  return paths
}

// Who is told how far the .zip being built is (0–100): the export toast.
let progressListener: ((percent: number) => void) | null = null
export function onZipProgress(listener: ((percent: number) => void) | null): void {
  progressListener = listener
}

// The media of a zip being built (blobs by path). They are kept beside JSZip,
// which starts reading a blob into memory the moment it is added: downloadZip
// decides whether they are streamed to a file or added after all.
const mediaOf = new WeakMap<JSZip, Map<string, Blob>>()
// Text files (player, manifest) count as this much in the progress bar.
const SMALL_FILE = 20_000
function addMedia(zip: JSZip, path: string, data: Blob): void {
  let media = mediaOf.get(zip)
  if (!media) mediaOf.set(zip, (media = new Map()))
  media.set(path, data)
}

// Video, audio, photos and archives are compressed already: deflating them
// again only costs time (minutes on a course with large videos), so they are
// stored as they are. Text, SVG and uncompressed formats still get deflated.
const STORED = /\.(mp4|m4v|mov|webm|mkv|mp3|m4a|aac|ogg|oga|opus|flac|jpe?g|png|gif|webp|avif|heic|zip|gz|7z|rar|woff2?|pdf|docx|xlsx|pptx)$/i
export function zipFileOptions(path: string): { compression: 'STORE' } | undefined {
  return STORED.test(path) ? { compression: 'STORE' } : undefined
}

/**
 * The player runtime couldn't be downloaded from the site (offline, or a
 * deploy in progress), unrelated to the project's own media files.
 */
export class PlayerFilesError extends Error {}

// Fetch one of the bundled player files. Fail loudly: silently zipping an
// HTML 404 page as player.js would produce a package that just shows a blank
// screen in the LMS.
async function fetchPlayerFile(base: string, name: string): Promise<string> {
  let res: Response
  try {
    res = await fetch(`${base}scorm-player/${name}`)
  } catch (err) {
    throw new PlayerFilesError(`Could not load player file "${name}": ${String(err)}`)
  }
  if (!res.ok) {
    throw new PlayerFilesError(`Could not load player file "${name}" (HTTP ${res.status})`)
  }
  return res.text()
}

// Add the player runtime + embedded course data. The chosen tracking script is
// bundled and wired into index.html (which ships referencing scorm.js).
// Returns the list of file paths added (for the manifest's file listing).
export async function addPlayer(
  zip: JSZip,
  course: Course,
  tracking: TrackingScript,
  /** SCORM packages: the version the manifest declares, so the runtime looks
   *  for that LMS API first. */
  scormVersion?: '1.2' | '2004',
): Promise<string[]> {
  const base = import.meta.env.BASE_URL
  const files: string[] = []

  for (const name of STATIC_FILES) {
    let content = await fetchPlayerFile(base, name)
    if (name === 'index.html') {
      // Replacer function: a string replacement would interpret `$&`, `$1`, …
      // sequences in the course title.
      const title = escapeHtml(course.title || 'Course')
      content = content.replace('{{COURSE_TITLE}}', () => title)
      if (tracking !== 'scorm.js') content = content.replace('scorm.js', () => tracking)
    }
    zip.file(name, content)
    files.push(name)
    // SCORM launches a copy under another name (see SCORM_LAUNCH_FILE);
    // index.html stays for opening the unpacked package by hand.
    if (name === 'index.html' && scormVersion) {
      zip.file(SCORM_LAUNCH_FILE, content)
      files.push(SCORM_LAUNCH_FILE)
    }
  }

  zip.file(tracking, await fetchPlayerFile(base, tracking))
  files.push(tracking)

  // Course data, embedded as a JS global rather than a fetched JSON file: many
  // LMS sandbox the SCO or serve it from a CDN that rejects runtime fetch()/XHR
  // for sibling files, whereas a <script src> always loads. Escape '<' so block
  // HTML can't break out of the <script> tag.
  const dataJs = `window.__SCORMLY_COURSE__ = ${JSON.stringify(playerCourse(course)).replace(/</g, '\\u003c')};`
    + (scormVersion ? `\nwindow.__SCORMLY_SCORM__ = '${scormVersion}';` : '')
  zip.file('course-data.js', dataJs)
  files.push('course-data.js')

  return files
}

// A custom theme travels as its resolved palette, so the player applies the
// exact colors the editor shows without repeating the color math.
export function withThemeTokens(course: Course): Course & { themeTokens?: ReturnType<typeof customThemeTokens> } {
  if (course.theme !== 'custom') return course
  return { ...course, themeTokens: customThemeTokens(course.customTheme ?? DEFAULT_CUSTOM_THEME) }
}

// What the player reads: the course plus what the editor resolves for it (the
// custom palette, the phrases of a renamed course).
export function playerCourse(course: Course): Course {
  const courseWording = playerWording(course)
  return { ...withThemeTokens(course), ...(courseWording && { courseWording }) }
}

// ADL/IMS control documents (XSD/DTD) referenced by imsmanifest.xml's
// xsi:schemaLocation. Modern LMSes ignore them, but legacy and validating
// importers (and the ADL conformance suite) expect them at the package root.
// Unmodified copies from the ADL sample packages, in public/scorm-player/schemas/.
export const SCHEMA_FILES: Record<'scorm12' | 'scorm2004', string[]> = {
  scorm12: ['adlcp_rootv1p2.xsd', 'ims_xml.xsd', 'imscp_rootv1p1p2.xsd', 'imsmd_rootv1p2p1.xsd'],
  scorm2004: [
    'adlcp_v1p3.xsd', 'adlnav_v1p3.xsd', 'adlseq_v1p3.xsd', 'imscp_v1p1.xsd',
    'imsss_v1p0.xsd', 'imsss_v1p0auxresource.xsd', 'imsss_v1p0control.xsd',
    'imsss_v1p0delivery.xsd', 'imsss_v1p0limit.xsd', 'imsss_v1p0objective.xsd',
    'imsss_v1p0random.xsd', 'imsss_v1p0rollup.xsd', 'imsss_v1p0seqrule.xsd',
    'imsss_v1p0util.xsd', 'xml.xsd', 'datatypes.dtd', 'XMLSchema.dtd',
    // IEEE LOM binding, for the inline <lom:lom> course metadata.
    'lom.xsd', 'common/anyElement.xsd', 'common/dataTypes.xsd',
    'common/elementNames.xsd', 'common/elementTypes.xsd', 'common/rootElement.xsd',
    'common/vocabTypes.xsd', 'common/vocabValues.xsd', 'extend/strict.xsd',
    'unique/strict.xsd', 'vocab/strict.xsd',
  ],
}

/**
 * Add the SCORM schema files for `set` at the package root (byte-for-byte).
 * Best effort: the schemas are optional for nearly every LMS, so failing to
 * load them must not fail the export. All or nothing: a partial set would
 * break validators that follow the imports. Resolves to whether they were added.
 */
export async function addSchemas(zip: JSZip, set: 'scorm12' | 'scorm2004'): Promise<boolean> {
  const base = `${import.meta.env.BASE_URL}scorm-player/schemas/${set}/`
  try {
    const files = await Promise.all(
      SCHEMA_FILES[set].map(async (name) => {
        const res = await fetch(base + name)
        if (!res.ok) throw new Error(`Could not load schema "${name}" (HTTP ${res.status})`)
        return [name, await res.arrayBuffer()] as const
      }),
    )
    for (const [name, data] of files) zip.file(name, data)
    return true
  } catch (err) {
    console.warn('[export] SCORM schema files skipped:', err)
    return false
  }
}

// Add media from the project's assets/ folder, only the files the course
// references (orphans from replaced/removed media are skipped).
export async function addAssets(
  zip: JSZip,
  directoryHandle: FileSystemDirectoryHandle | null,
  course: Course,
): Promise<string[]> {
  const referenced = collectAssetPaths(course)
  if (referenced.size === 0) return []
  const dirs = collectBundleDirs(referenced)
  // No folder: the media lives in memory (see saveAsset).
  if (!directoryHandle) {
    const added: string[] = []
    const bundled = memoryAssetPaths().filter((p) => dirs.some((d) => p.startsWith(d)))
    for (const path of new Set([...referenced, ...bundled])) {
      const blob = getMemoryAsset(path)
      if (blob) {
        addMedia(zip, path, blob)
        added.push(path)
      }
    }
    return added
  }
  try {
    const assets = await directoryHandle.getDirectoryHandle('assets', {
      create: false,
    })
    return await addDir(zip, assets, 'assets/', referenced, dirs)
  } catch {
    // No assets folder: media is either absent or embedded as data URLs.
    return []
  }
}

/** Generate the zip and trigger a browser download; resolves to the filename. */
/**
 * Put the media kept beside `zip` (see mediaOf) into it, for a zip that is
 * built in memory. They get the date of the entries already there.
 */
export function includeMedia(zip: JSZip): void {
  const media = mediaOf.get(zip)
  if (!media) return
  const date = Object.values(zip.files)[0]?.date
  for (const [path, blob] of media) zip.file(path, blob, { ...zipFileOptions(path), ...(date && { date }) })
}

/** The author closed the "save as" window: the export just stops. */
export class ExportCancelledError extends Error {}

// With this much media the package is written straight to a file the author
// picks (Chrome / Edge), not built in memory first.
const STREAM_FROM = 200 * 1024 * 1024

// Ask where to save a large package. null = build it in memory instead (no
// such API, or the browser refused to open the window).
async function pickZipFile(filename: string): Promise<FileSystemFileHandle | null> {
  if (!window.showSaveFilePicker) return null
  try {
    return await window.showSaveFilePicker({
      id: 'scormly-export',
      suggestedName: filename,
      types: [{ accept: { 'application/zip': ['.zip'] } }],
    })
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw new ExportCancelledError()
    return null
  }
}

// JSZip writes a date's UTC fields as the entry's time; the same time here.
function asWritten(d: Date): Date {
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds())
}

async function streamZip(zip: JSZip, media: Map<string, Blob>, file: FileSystemFileHandle, total: number): Promise<void> {
  const entries: ZipEntry[] = []
  for (const name of Object.keys(zip.files)) {
    const f = zip.files[name]
    const data = f.dir ? new Blob([]) : new Blob([await f.async('arraybuffer')])
    entries.push({ name, data, store: false, date: asWritten(f.date) })
  }
  const date = entries[0]?.date
  for (const [name, data] of media) entries.push({ name, data, store: !!zipFileOptions(name), date })
  const out = await file.createWritable()
  let shown = -1
  try {
    await writeZip(
      entries,
      { write: (data, position) => out.write({ type: 'write', position, data: data as Uint8Array<ArrayBuffer> }) },
      (done) => {
        // 100 only once the file is closed (the browser then moves it in place).
        const whole = Math.min(99, Math.floor((done / total) * 100))
        if (whole <= shown) return
        shown = whole
        progressListener?.(whole)
      },
    )
    await out.close()
  } catch (err) {
    await out.abort().catch(() => {})
    throw err
  }
  progressListener?.(100)
}

export async function downloadZip(zip: JSZip, filename: string): Promise<string> {
  const media = mediaOf.get(zip) ?? new Map<string, Blob>()
  let mediaBytes = 0
  for (const blob of media.values()) mediaBytes += blob.size
  // Neither way writes zip64; a little room is left for the headers.
  if (mediaBytes > ZIP_MAX_BYTES - 64 * 1024 * 1024) throw new ZipTooLargeError()
  if (mediaBytes >= STREAM_FROM) {
    const file = await pickZipFile(filename)
    if (file) {
      await streamZip(zip, media, file, mediaBytes)
      return file.name
    }
  }
  includeMedia(zip)

  // JSZip counts progress in files, so forty small player files would weigh as
  // much as a video. The bar goes by bytes instead: the media before the file
  // being written, plus JSZip's share of that file.
  // Every entry, folders included: JSZip's percent counts them too.
  const names = Object.keys(zip.files)
  const weight = (name: string) => (zip.files[name].dir ? 0 : (media.get(name)?.size ?? 0) + SMALL_FILE)
  const before = new Map<string, number>()
  let total = 0
  for (const name of names) {
    before.set(name, total)
    total += weight(name)
  }
  let shown = -1
  const blob = await zip.generateAsync(
    {
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 },
    },
    // Fires for every chunk written: report whole percents only, never backwards.
    ({ percent, currentFile }) => {
      const at = currentFile ? before.get(currentFile) : undefined
      let done = percent
      if (at !== undefined && currentFile && total > 0) {
        const within = Math.min(1, Math.max(0, (percent / 100) * names.length - names.indexOf(currentFile)))
        done = ((at + within * weight(currentFile)) / total) * 100
      }
      const whole = Math.min(100, Math.floor(done))
      if (whole <= shown) return
      shown = whole
      progressListener?.(whole)
    },
  )
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  // Revoking synchronously can cancel the download in some browsers before it
  // has started reading the blob.
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
  return filename
}
