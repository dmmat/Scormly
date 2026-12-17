import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { Block, BlockBackground, BlockSpacing, BlockWidth, ParagraphSpacing, TextSpacing } from '../../types/course'
import { useCourseStore } from '../../store/courseStore'
import { useT } from '../../i18n/I18nProvider'
import { BLOCK_BACKGROUNDS, blockSpacingOf, GAP_MAX, gapPx, PAD_MAX, padPx, TEXT_SPACING_BLOCKS } from '../../blocks/styleClasses'
import { IMAGE_ACCEPT, Segmented, useAssetUpload } from './controls'
import { useAssetUrl } from '../../hooks/useAssetUrl'

const MARGIN = 8 // px kept free around the popover at the edges of its area
const CUSTOM_PULL = 16 // px: custom padding without a panel moves in by this (--blk-pull, blocks.css)
const GAP = 6 // px between the toolbar button and the popover

// The visible area the popover stays in: the canvas scroll container (so it
// never covers the app header), within the viewport.
function boundsOf(anchor: HTMLElement): { top: number; bottom: number; left: number; right: number } {
  let el = anchor.parentElement
  while (el && el !== document.body) {
    const { overflowY } = getComputedStyle(el)
    if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) break
    el = el.parentElement
  }
  const r = el && el !== document.body ? el.getBoundingClientRect() : null
  return {
    top: Math.max(0, r?.top ?? 0),
    bottom: Math.min(window.innerHeight, r?.bottom ?? window.innerHeight),
    left: Math.max(0, r?.left ?? 0),
    right: Math.min(window.innerWidth, r?.right ?? window.innerWidth),
  }
}

// The parts whose gap paragraph spacing sets, and the margin that holds it
// (blocks.css), in the order a custom gap is seeded from.
const GAP_PARTS: [string, 'marginTop' | 'marginBottom'][] = [
  ['.sc-head-sub', 'marginTop'],
  ['.sc-head-eyebrow', 'marginBottom'],
  ['.rich-text > :is(p, ul, ol) + :is(p, ul, ol)', 'marginTop'],
  ['.sc-list > li + li', 'marginTop'],
  ['.sc-note-title', 'marginBottom'],
  ['.sc-column-title', 'marginBottom'],
]

// Block format: a background from the theme palette, the width and the
// padding (a preset, or custom top / bottom px with a slider and a field);
// for blocks of body text also line and paragraph spacing, which otherwise
// follow the course's (Project settings → Appearance).
// Floats over the block, anchored to the toolbar's palette button: below it,
// or above when there's no room, always inside the viewport (it follows the
// button while the canvas scrolls). Rendered in the themed builder root so
// theme colors apply. Esc (focus back to the button), a click outside or
// tabbing out closes it.
export default function BlockStylePopover({
  block,
  lessonId,
  anchorRef,
  blockRef,
  onClose,
}: {
  block: Block
  lessonId: string
  /** The toolbar button that opened the popover. */
  anchorRef: RefObject<HTMLElement | null>
  /** The block's styled wrapper (its padding seeds the custom values). */
  blockRef: RefObject<HTMLElement | null>
  onClose: () => void
}) {
  const updateSettings = useCourseStore((s) => s.updateBlockSettings)
  const courseSpacing = useCourseStore((s) => s.course.settings?.blockSpacing ?? 'normal')
  const courseLine = useCourseStore((s) => s.course.settings?.lineSpacing ?? 'normal')
  const courseParagraph = useCourseStore((s) => s.course.settings?.paragraphSpacing ?? 'normal')
  const { t } = useT('design')
  const ref = useRef<HTMLDivElement>(null)
  const background = block.settings.background ?? 'none'
  // 'normal' is the course's standard padding ("Standard"); shown is what
  // the block looks like with it.
  const spacing = block.settings.spacing ?? 'normal'
  const shown = blockSpacingOf(block.settings, courseSpacing)
  const width = block.settings.width ?? 'normal'
  const photo = block.settings.backgroundImage ?? ''
  const photoUrl = useAssetUrl(photo)
  const fileRef = useRef<HTMLInputElement>(null)
  const upload = useAssetUpload('image', (path) =>
    updateSettings(lessonId, block.id, { background: 'image', backgroundImage: path }),
  )

  function pickSpacing(v: BlockSpacing) {
    if (v === spacing) return
    if (v !== 'custom') {
      updateSettings(lessonId, block.id, { spacing: v, paddingTop: undefined, paddingBottom: undefined })
      return
    }
    // Custom starts from the space the block shows now, so nothing jumps:
    // its padding plus the content's own pull, as the learner sees it.
    // Without a panel custom pulls in by CUSTOM_PULL, so that is added back.
    const el = blockRef.current
    const cs = el ? getComputedStyle(el) : null
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    const panel = background !== 'none'
    // A heading with an eyebrow or subtitle sits 0.75rem closer to what
    // follows, and "spacious" adds no space below it (blocks.css,
    // .sc-head-open). Worked out from the data rather than measured: the
    // editor may show a field just added and still empty, which the learner
    // won't see. With a panel it applies to custom as well; without one
    // custom's pull replaces it.
    const headOpen = !panel && block.type === 'heading' && !!(block.data.eyebrow || block.data.subtitle)
    const padTop = cs ? parseFloat(cs.paddingTop) : 0
    const padBottom = headOpen && shown === 'spacious' ? 0 : cs ? parseFloat(cs.paddingBottom) : 0
    // The content's own pull at each edge: compact without a panel, 1rem.
    const compact = !panel && shown === 'compact'
    const pullTop = compact ? rem : 0
    const pullBottom = compact ? rem : headOpen ? 0.75 * rem : 0
    const add = panel ? 0 : CUSTOM_PULL
    updateSettings(lessonId, block.id, {
      spacing: 'custom',
      paddingTop: padPx(padTop - pullTop + add),
      paddingBottom: padPx(padBottom - pullBottom + add),
    })
  }

  // Text spacing shows what the block looks like: its own, else the course's.
  // Picking the course's value drops the block's own, so it follows the
  // course again.
  const hasText = TEXT_SPACING_BLOCKS.has(block.type)
  const lineSpacing = block.settings.lineSpacing ?? courseLine
  const paragraphSpacing = block.settings.paragraphSpacing ?? courseParagraph
  const ownSpacing = block.settings.lineSpacing !== undefined || block.settings.paragraphSpacing !== undefined

  function pickLine(v: TextSpacing) {
    updateSettings(lessonId, block.id, { lineSpacing: v === courseLine ? undefined : v })
  }

  function pickParagraph(v: ParagraphSpacing) {
    if (v === paragraphSpacing) return
    if (v !== 'custom') {
      updateSettings(lessonId, block.id, { paragraphSpacing: v === courseParagraph ? undefined : v, paragraphGap: undefined })
      return
    }
    // Custom starts from the gap the block shows now, so nothing jumps.
    let gap = 8
    for (const [selector, side] of GAP_PARTS) {
      const el = blockRef.current?.querySelector(selector)
      if (el) {
        gap = parseFloat(getComputedStyle(el)[side]) || 0
        break
      }
    }
    updateSettings(lessonId, block.id, { paragraphSpacing: 'custom', paragraphGap: gapPx(gap) })
  }

  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)

  // Position from the button's box and the popover's own size; re-placed on
  // scroll (any container), resize and when the content grows (photo row).
  useLayoutEffect(() => {
    function place() {
      const anchor = anchorRef.current
      const el = ref.current
      if (!anchor || !el) return
      const a = anchor.getBoundingClientRect()
      const b = boundsOf(anchor)
      const w = el.offsetWidth
      const h = el.offsetHeight
      // Below the button; above it when that doesn't fit; else as low as fits.
      let top = a.bottom + GAP
      if (top + h > b.bottom - MARGIN) {
        const above = a.top - GAP - h
        top = above >= b.top + MARGIN ? above : b.bottom - MARGIN - h
      }
      top = Math.max(b.top + MARGIN, top)
      const left = Math.max(b.left + MARGIN, Math.min(a.right - w, b.right - w - MARGIN))
      setPos((p) => (p && p.left === left && p.top === top ? p : { left, top }))
    }
    place()
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(place)
    if (ref.current) ro?.observe(ref.current)
    return () => {
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
      ro?.disconnect()
    }
  }, [anchorRef])

  // Focus moves into the popover (the selected background) once it is placed.
  const placed = pos !== null
  useEffect(() => {
    if (!placed) return
    const el = ref.current
    const first = el?.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]') ?? el?.querySelector<HTMLElement>('button')
    first?.focus({ preventScroll: true })
  }, [placed])

  useEffect(() => {
    function onDown(e: MouseEvent) {
      const target = e.target as Node
      // The palette button toggles the popover itself.
      if (ref.current?.contains(target) || anchorRef.current?.contains(target)) return
      onClose()
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        anchorRef.current?.focus()
      }
    }
    // Deferred so the click that opened the popover doesn't close it.
    const id = setTimeout(() => document.addEventListener('mousedown', onDown))
    document.addEventListener('keydown', onKey, true)
    return () => {
      clearTimeout(id)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [onClose, anchorRef])

  const host = anchorRef.current?.closest('[data-theme]') ?? document.body

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-label={t('blockStyle')}
      // React events bubble through the portal to the block: don't re-select
      // it or open its context menu from here.
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.stopPropagation()}
      // Tabbing past either end closes it (focus stays where it went). A null
      // relatedTarget (e.g. the OS file dialog for a photo) keeps it open.
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null
        if (next && !e.currentTarget.contains(next) && !anchorRef.current?.contains(next)) onClose()
      }}
      style={{
        position: 'fixed',
        left: pos?.left ?? 0,
        top: pos?.top ?? 0,
        visibility: pos ? 'visible' : 'hidden',
        maxHeight: `calc(100vh - ${MARGIN * 2}px)`,
      }}
      className="pop-in z-50 w-[22rem] max-w-[calc(100vw-1rem)] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-4 text-gray-700 shadow-xl"
    >
      <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
        {t('background')}
      </p>
      <div role="radiogroup" aria-label={t('background')} className="grid grid-cols-7 gap-1.5">
        {BLOCK_BACKGROUNDS.map((bg: BlockBackground) => {
          const checked = bg === background
          return (
            <button
              key={bg}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={t(`bg_${bg}`)}
              title={t(`bg_${bg}`)}
              onClick={() => {
                // A photo panel needs a picture first: pick one right away.
                if (bg === 'image' && !photo) fileRef.current?.click()
                else updateSettings(lessonId, block.id, { background: bg })
              }}
              className={`swatch h-8 w-8 rounded-full ring-offset-2 transition hover:scale-105 ${
                checked ? 'ring-2 ring-brand' : 'ring-1 ring-gray-200'
              }`}
              data-bg={bg}
            />
          )
        })}
      </div>
      <p className="mt-1.5 text-xs text-gray-500">{t(`bg_${background}`)}</p>
      <input ref={fileRef} type="file" accept={IMAGE_ACCEPT} onChange={upload.onPick} className="sr-only" tabIndex={-1} />
      {background === 'image' && photo && (
        <div className="mt-2 flex items-center gap-2.5">
          <img src={photoUrl || undefined} alt="" className="h-10 w-16 rounded-md object-cover ring-1 ring-gray-200" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="rounded-md px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
          >
            {t('replaceBgImage')}
          </button>
          <button
            type="button"
            onClick={() => updateSettings(lessonId, block.id, { background: 'none', backgroundImage: undefined })}
            className="rounded-md px-2 py-1 text-xs font-medium text-gray-500 hover:bg-red-50 hover:text-red-600"
          >
            {t('removeImage')}
          </button>
        </div>
      )}
      {upload.error && <p className="mt-1.5 text-xs text-red-600">{t('unsupportedImage')}</p>}

      <div className="mt-4 space-y-3 border-t border-gray-100 pt-3">
        <Segmented<BlockWidth>
          label={t('blockWidth')}
          value={width}
          onChange={(v) => updateSettings(lessonId, block.id, { width: v })}
          options={[
            ['narrow', t('width_narrowBlock')],
            ['normal', t('width_column')],
            ['wide', t('width_wideBlock')],
            ['full', t('width_fullBleed')],
          ]}
        />
        <Segmented<BlockSpacing>
          label={t('padding')}
          value={spacing}
          onChange={pickSpacing}
          options={[
            ['compact', t('pad_compact')],
            ['normal', t('pad_normal')],
            ['spacious', t('pad_spacious')],
            ['custom', t('pad_custom')],
          ]}
        />
        {spacing === 'normal' && courseSpacing !== 'normal' && (
          <p className="-mt-1.5 text-xs text-gray-500">{t('padStandardIs', { value: t(`pad_${courseSpacing}`) })}</p>
        )}
        {spacing === 'custom' && (
          <div className="space-y-2 rounded-lg bg-gray-50 px-3 py-2.5">
            <PadField
              label={t('padTop')}
              unit={t('padUnit')}
              value={padPx(block.settings.paddingTop)}
              onChange={(v) => updateSettings(lessonId, block.id, { paddingTop: v }, `pad-top-${block.id}`)}
            />
            <PadField
              label={t('padBottom')}
              unit={t('padUnit')}
              value={padPx(block.settings.paddingBottom)}
              onChange={(v) => updateSettings(lessonId, block.id, { paddingBottom: v }, `pad-bottom-${block.id}`)}
            />
          </div>
        )}
        <p className="text-xs leading-snug text-gray-500">{t('blockWidthHelp')}</p>
      </div>

      {hasText && (
        <div className="mt-4 space-y-3 border-t border-gray-100 pt-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{t('textSpacing')}</p>
          <Segmented<TextSpacing>
            label={t('lineSpacing')}
            value={lineSpacing}
            onChange={pickLine}
            options={[
              ['tight', t('ts_tight')],
              ['normal', t('ts_normal')],
              ['relaxed', t('ts_relaxed')],
            ]}
          />
          <Segmented<ParagraphSpacing>
            label={t('paragraphSpacing')}
            value={paragraphSpacing}
            onChange={pickParagraph}
            options={[
              ['tight', t('ts_tight')],
              ['normal', t('ts_normal')],
              ['relaxed', t('ts_relaxed')],
              ['custom', t('pad_custom')],
            ]}
          />
          {paragraphSpacing === 'custom' && (
            <div className="rounded-lg bg-gray-50 px-3 py-2.5">
              <PadField
                label={t('gapSize')}
                unit={t('padUnit')}
                max={GAP_MAX}
                step={2}
                value={gapPx(block.settings.paragraphGap)}
                onChange={(v) => updateSettings(lessonId, block.id, { paragraphGap: v }, `gap-${block.id}`)}
              />
            </div>
          )}
          <p className="text-xs leading-snug text-gray-500">
            {t('textSpacingHelp')}
            {ownSpacing && (
              <>
                {' '}
                <button
                  type="button"
                  onClick={() =>
                    updateSettings(lessonId, block.id, {
                      lineSpacing: undefined,
                      paragraphSpacing: undefined,
                      paragraphGap: undefined,
                    })
                  }
                  className="font-medium text-brand-dark underline underline-offset-2 hover:text-brand"
                >
                  {t('useCourseSpacing')}
                </button>
              </>
            )}
          </p>
        </div>
      )}
    </div>,
    host,
  )
}

// One custom padding (or gap) value: a slider to drag (4 px steps) and a
// field to type any whole px. While the field has focus it shows what is
// typed; the value used is clamped to 0..max, and the field shows it again
// on blur.
function PadField({
  label,
  unit,
  value,
  onChange,
  max = PAD_MAX,
  step = 4,
}: {
  label: string
  unit: string
  value: number
  onChange: (v: number) => void
  max?: number
  step?: number
}) {
  const clamp = (n: number) => Math.min(max, Math.max(0, Math.round(n)))
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-xs font-medium text-gray-500">{label}</span>
      <input
        type="range"
        min={0}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={`${value} ${unit}`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 min-w-0 flex-1 cursor-pointer accent-brand"
      />
      <span className="flex shrink-0 items-center gap-1">
        <input
          type="number"
          min={0}
          max={max}
          step={1}
          inputMode="numeric"
          value={draft ?? String(value)}
          aria-label={`${label} (${unit})`}
          onFocus={(e) => {
            setDraft(String(value))
            e.currentTarget.select()
          }}
          onChange={(e) => {
            const raw = e.target.value
            const n = Number(raw)
            if (raw.trim() === '' || !Number.isFinite(n)) {
              setDraft(raw)
              return
            }
            const v = clamp(n)
            setDraft(n === v ? raw : String(v))
            onChange(v)
          }}
          onBlur={() => setDraft(null)}
          className="h-7 w-14 rounded-md border border-gray-300 bg-white px-1.5 text-center text-xs tabular-nums text-gray-900 outline-none focus:border-brand"
        />
        <span className="text-xs text-gray-500">{unit}</span>
      </span>
    </div>
  )
}
