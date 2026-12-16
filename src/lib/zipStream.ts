// A .zip written piece by piece to a file, so a course with gigabytes of video
// never has to fit in memory (JSZip reads every file whole before it writes).
// Plain zip: no data descriptors (each header is patched once its entry is
// written) and no zip64, so every LMS unpacks it like the in-memory one.

export interface ZipEntry {
  /** Path inside the archive; a folder ends with "/". */
  name: string
  data: Blob
  /** Already compressed (video, photos): written as is, not deflated. */
  store: boolean
  date?: Date
}

/** Where the archive goes: every write names its position. */
export interface ZipSink {
  write(data: Uint8Array, position: number): Promise<void>
}

/** The archive would pass what a plain .zip can hold (4 GB, 65 535 files). */
export class ZipTooLargeError extends Error {}

export const ZIP_MAX_BYTES = 0xffffffff
const MAX_ENTRIES = 0xffff

let table: Uint32Array | null = null
function crc32(crc: number, data: Uint8Array): number {
  if (!table) {
    table = new Uint32Array(256)
    for (let n = 0; n < 256; n++) {
      let c = n
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
      table[n] = c
    }
  }
  let c = crc ^ 0xffffffff
  for (let i = 0; i < data.length; i++) c = table[(c ^ data[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function dosDateTime(d: Date): [time: number, date: number] {
  const year = Math.max(1980, d.getFullYear())
  return [
    (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
    ((year - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(),
  ]
}

interface Written {
  name: Uint8Array
  dir: boolean
  method: number
  time: number
  date: number
  crc: number
  packed: number
  size: number
  offset: number
}

// Local file header (central = false) or central directory record.
function header(e: Written, central: boolean): Uint8Array {
  const fixed = central ? 46 : 30
  const out = new Uint8Array(fixed + e.name.length)
  const v = new DataView(out.buffer)
  let p = 0
  const u16 = (n: number) => { v.setUint16(p, n, true); p += 2 }
  const u32 = (n: number) => { v.setUint32(p, n, true); p += 4 }
  u32(central ? 0x02014b50 : 0x04034b50)
  if (central) u16(20) // made by
  u16(20) // needed to extract
  u16(0x0800) // names are UTF-8
  u16(e.method)
  u16(e.time)
  u16(e.date)
  u32(e.crc)
  u32(e.packed)
  u32(e.size)
  u16(e.name.length)
  u16(0) // extra field
  if (central) {
    u16(0) // comment
    u16(0) // disk
    u16(0) // internal attributes
    u32(e.dir ? 0x10 : 0) // external attributes: the DOS folder bit
    u32(e.offset)
  }
  out.set(e.name, fixed)
  return out
}

/**
 * Write `entries` to `sink` as a .zip. `onBytes` gets the count of source
 * bytes read so far (for a progress bar).
 */
export async function writeZip(
  entries: ZipEntry[],
  sink: ZipSink,
  onBytes?: (done: number) => void,
): Promise<void> {
  if (entries.length > MAX_ENTRIES) throw new ZipTooLargeError()
  const encoder = new TextEncoder()
  const written: Written[] = []
  let offset = 0
  let read = 0
  const put = async (data: Uint8Array) => {
    if (offset + data.length > ZIP_MAX_BYTES) throw new ZipTooLargeError()
    await sink.write(data, offset)
    offset += data.length
  }

  for (const entry of entries) {
    const dir = entry.name.endsWith('/')
    const [time, date] = dosDateTime(entry.date ?? new Date())
    const e: Written = {
      name: encoder.encode(entry.name),
      dir,
      method: dir || entry.store ? 0 : 8,
      time,
      date,
      crc: 0,
      packed: 0,
      size: 0,
      offset,
    }
    // Sizes and checksum are not known yet: the header is rewritten below.
    await put(header(e, false))
    if (!dir && entry.data.size > 0) {
      const counted = new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          e.crc = crc32(e.crc, chunk)
          e.size += chunk.length
          read += chunk.length
          onBytes?.(read)
          controller.enqueue(chunk)
        },
      })
      const raw = (entry.data.stream() as ReadableStream<Uint8Array>).pipeThrough(counted)
      const out = e.method === 0
        ? raw
        : (raw.pipeThrough(new CompressionStream('deflate-raw') as unknown as ReadableWritablePair<Uint8Array, Uint8Array>))
      const reader = out.getReader()
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        e.packed += value.length
        await put(value)
      }
      await sink.write(header(e, false), e.offset)
    }
    written.push(e)
  }

  const start = offset
  for (const e of written) await put(header(e, true))
  const end = new Uint8Array(22)
  const v = new DataView(end.buffer)
  v.setUint32(0, 0x06054b50, true)
  v.setUint16(8, written.length, true)
  v.setUint16(10, written.length, true)
  v.setUint32(12, offset - start, true)
  v.setUint32(16, start, true)
  await put(end)
}
