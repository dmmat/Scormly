import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useT } from '../../i18n/I18nProvider'
import { tabStops } from '../../hooks/useDialog'

// Phone and tablet emulation for the preview: the learner view is rendered
// (through a portal, so it stays in the same React tree) into a same-origin
// frame of the device's real CSS size, so the viewport media queries of the
// learner styles apply exactly as on the device.

export type PreviewDevice = 'desktop' | 'tablet' | 'phone'
type FramedDevice = Exclude<PreviewDevice, 'desktop'>

// Portrait CSS viewports; `radius` is the body's outer corner.
const DEVICES: Record<FramedDevice, { w: number; h: number; bezel: number; radius: number }> = {
  phone: { w: 390, h: 844, bezel: 12, radius: 52 },
  tablet: { w: 820, h: 1180, bezel: 16, radius: 36 },
}

const STORAGE_KEY = 'scormly.previewDevice'
// Narrower windows have no room for a device: the switcher is hidden there.
const WIDE_QUERY = '(min-width: 768px)'

function subscribeWide(cb: () => void) {
  const mq = window.matchMedia(WIDE_QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const isWide = () => window.matchMedia(WIDE_QUERY).matches

function loadDevice(): PreviewDevice {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'tablet' || v === 'phone' ? v : 'desktop'
  } catch {
    return 'desktop'
  }
}

/** The device the preview shows (always desktop in a narrow window) and the
 *  author's choice, remembered in this browser. */
export function usePreviewDevice(): [PreviewDevice, (device: PreviewDevice) => void] {
  const [device, setDevice] = useState(loadDevice)
  const wide = useSyncExternalStore(subscribeWide, isWide, () => true)
  const choose = useCallback((d: PreviewDevice) => {
    setDevice(d)
    try {
      localStorage.setItem(STORAGE_KEY, d)
    } catch {
      // Not remembered; the choice still applies now.
    }
  }, [])
  return [wide ? device : 'desktop', choose]
}

const ICONS: Record<PreviewDevice, ReactNode> = {
  desktop: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" strokeLinecap="round" />
    </>
  ),
  tablet: (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="2" />
      <path d="M11 18.5h2" strokeLinecap="round" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 18h2" strokeLinecap="round" />
    </>
  ),
}
const ORDER: PreviewDevice[] = ['desktop', 'tablet', 'phone']

/** Segmented Desktop / Tablet / Phone switch (a radio group: arrow keys move
 *  the choice). `refocus` puts focus on the checked button when the switch
 *  mounts, as it moves between the learner header and the author bar. */
export function DeviceSwitcher({
  value,
  onChange,
  refocus,
  className = '',
}: {
  value: PreviewDevice
  onChange: (device: PreviewDevice) => void
  refocus?: { current: boolean }
  className?: string
}) {
  const { t } = useT('preview')
  const refs = useRef<Partial<Record<PreviewDevice, HTMLButtonElement | null>>>({})

  useLayoutEffect(() => {
    if (!refocus?.current) return
    refocus.current = false
    refs.current[value]?.focus()
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function pick(d: PreviewDevice) {
    // Into or out of a device the switch remounts elsewhere.
    if (refocus && (d === 'desktop') !== (value === 'desktop')) refocus.current = true
    onChange(d)
    refs.current[d]?.focus()
  }

  function onKeyDown(e: ReactKeyboardEvent, i: number) {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? ORDER.length - 1 : step ? (i + step + ORDER.length) % ORDER.length : -1
    if (to < 0) return
    e.preventDefault()
    pick(ORDER[to])
  }

  return (
    <div role="radiogroup" aria-label={t('device')} className={`items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 ${className}`}>
      {ORDER.map((d, i) => {
        const on = d === value
        return (
          <button
            key={d}
            ref={(el) => {
              refs.current[d] = el
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            aria-label={t(`device_${d}`)}
            title={t(`device_${d}`)}
            onClick={() => !on && pick(d)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
              on ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-[18px] w-[18px]" aria-hidden>
              {ICONS[d]}
            </svg>
          </button>
        )
      })}
    </div>
  )
}

// The frame's own document: no margins, no page scroll (the learner view
// scrolls inside), and no scrollbars, as phones and tablets overlay theirs
// instead of giving up width for them.
const FRAME_DOC =
  '<!doctype html><html><head><meta charset="utf-8">' +
  '<style>html,body{height:100%;margin:0;overflow:hidden}*{scrollbar-width:none!important}::-webkit-scrollbar{display:none}</style>' +
  '</head><body></body></html>'

const STAGE_PAD = 24
const CAPTION_H = 28

/**
 * A phone or tablet drawn in the middle of a neutral stage, showing
 * `children` on its screen. The device is scaled down (never up) to fit; the
 * screen frame keeps its real CSS size so the media queries stay exact.
 */
export function DeviceStage({ device, title, children }: { device: FramedDevice; title: string; children: ReactNode }) {
  const spec = DEVICES[device]
  const outerW = spec.w + spec.bezel * 2
  const outerH = spec.h + spec.bezel * 2
  const stageRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState(1)
  const [mount, setMount] = useState<HTMLElement | null>(null)
  const stop = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    const el = stageRef.current
    if (!el) return
    const fit = () => {
      const s = Math.min(1, (el.clientWidth - STAGE_PAD * 2) / outerW, (el.clientHeight - STAGE_PAD * 2 - CAPTION_H) / outerH)
      setScale(Math.max(0.1, s))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [outerW, outerH])

  useEffect(() => () => stop.current?.(), [])

  // The srcdoc page has loaded: give it the app's styles, then show the view.
  function onLoad() {
    const doc = frameRef.current?.contentDocument
    if (!doc?.body) return
    stop.current?.()
    doc.documentElement.lang = document.documentElement.lang
    doc.documentElement.dir = document.documentElement.dir
    const styles = mirrorStyles(doc)
    const keys = forwardKeys(doc)
    let live = true
    stop.current = () => {
      live = false
      styles.stop()
      keys()
    }
    styles.ready.then(() => live && setMount(doc.body))
  }

  const screenRadius = spec.radius - spec.bezel
  const camera = 6
  return (
    <div ref={stageRef} className="flex min-w-0 flex-1 flex-col items-center justify-center overflow-hidden bg-gray-100">
      <div className="relative shrink-0" style={{ width: outerW * scale, height: outerH * scale }}>
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: outerW, height: outerH, transform: scale < 1 ? `scale(${scale})` : undefined }}
        >
          {device === 'phone' && (
            <>
              <span aria-hidden className="absolute -left-[3px] top-[116px] h-7 w-[3px] rounded-l bg-gray-800" />
              <span aria-hidden className="absolute -left-[3px] top-[168px] h-14 w-[3px] rounded-l bg-gray-800" />
              <span aria-hidden className="absolute -left-[3px] top-[236px] h-14 w-[3px] rounded-l bg-gray-800" />
              <span aria-hidden className="absolute -right-[3px] top-[196px] h-20 w-[3px] rounded-r bg-gray-800" />
            </>
          )}
          <div
            className="relative h-full w-full bg-gray-900 shadow-2xl shadow-gray-900/30 ring-1 ring-black/20"
            style={{ borderRadius: spec.radius, padding: spec.bezel }}
          >
            <span
              aria-hidden
              className="absolute left-1/2 rounded-full bg-gray-700 ring-1 ring-gray-600/60"
              style={{ top: (spec.bezel - camera) / 2, width: camera, height: camera, marginLeft: -camera / 2 }}
            />
            <iframe
              ref={frameRef}
              title={title}
              srcDoc={FRAME_DOC}
              onLoad={onLoad}
              // A stop in the preview's focus trap, so Tab reaches the screen.
              tabIndex={0}
              allow="autoplay *; fullscreen *; clipboard-write *; encrypted-media *; picture-in-picture *"
              allowFullScreen
              className="block bg-white"
              style={{ width: spec.w, height: spec.h, borderRadius: screenRadius }}
            />
            {/* Tab leaving the screen's last stop by itself (from a widget's
                frame, or after a click below the last control) lands here
                and goes round to the dialog's first stop. */}
            <span
              tabIndex={0}
              data-focus-wrap=""
              aria-hidden
              className="sr-only"
              onFocus={(e) => {
                const dialog = e.currentTarget.closest<HTMLElement>('[role="dialog"]')
                if (dialog) tabStops(dialog)[0]?.focus()
              }}
            />
          </div>
        </div>
      </div>
      <p className="mt-3 h-4 text-xs leading-4 tabular-nums text-gray-500">
        {spec.w} × {spec.h}
        {scale < 1 ? ` · ${Math.round(scale * 100)}%` : ''}
      </p>
      {mount && createPortal(children, mount)}
    </div>
  )
}

/** Keeps copies of the app's stylesheets (document.head's <style> and
 *  <link rel=stylesheet>) in the frame's head, in order: Vite swaps <style>
 *  text on hot updates and lazy chunks add <link>s in production. Copies are
 *  only added, removed or updated, never rebuilt: a re-inserted <link> would
 *  load again and flash. `ready` waits for the first links to load. */
function mirrorStyles(doc: Document): { ready: Promise<unknown>; stop: () => void } {
  const copies = new Map<Element, Element>()
  // The frame's own rules stay last.
  const anchor = doc.head.lastElementChild
  const loading: Promise<unknown>[] = []

  function sync() {
    const sources = [...document.head.querySelectorAll('style, link[rel~="stylesheet"]')]
    const current = new Set(sources)
    for (const [src, copy] of copies) {
      if (current.has(src)) continue
      copy.remove()
      copies.delete(src)
    }
    let next: Element | null = anchor
    for (let i = sources.length - 1; i >= 0; i--) {
      const src = sources[i]
      let copy = copies.get(src)
      if (!copy) {
        copy = doc.importNode(src, true)
        copies.set(src, copy)
        if (copy.tagName === 'LINK') {
          loading.push(new Promise((done) => {
            copy!.addEventListener('load', done, { once: true })
            copy!.addEventListener('error', done, { once: true })
          }))
        }
      } else if (copy.tagName === 'STYLE' && copy.textContent !== src.textContent) {
        copy.textContent = src.textContent
      }
      if (copy.nextElementSibling !== next || !copy.isConnected) doc.head.insertBefore(copy, next)
      next = copy
    }
  }

  sync()
  const observer = new MutationObserver(sync)
  observer.observe(document.head, { childList: true, subtree: true, characterData: true })
  const ready = Promise.race([Promise.all(loading), new Promise((done) => setTimeout(done, 2000))])
  return { ready, stop: () => observer.disconnect() }
}

/** Keys the preview handles on the app's document: Esc (close the menu, the
 *  comments or the preview), Tab at the screen's first or last stop, so the
 *  preview's focus trap can take focus around, and Ctrl / Cmd+S (save the
 *  project, as outside the frame; otherwise the browser saves the frame).
 *  Keys handled inside the view (an open Aa menu's Esc) stop before they
 *  reach the frame's document. */
function forwardKeys(doc: Document): () => void {
  function atEdge(back: boolean): boolean {
    const stops = tabStops(doc)
    const active = doc.activeElement
    if (!stops.length) return true
    return back ? active === stops[0] || active === doc.body : active === stops[stops.length - 1]
  }
  function onKey(e: KeyboardEvent) {
    const save = (e.ctrlKey || e.metaKey) && (e.code === 'KeyS' || e.key.toLowerCase() === 's')
    if (!save && e.key !== 'Escape' && !(e.key === 'Tab' && atEdge(e.shiftKey))) return
    const copy = new KeyboardEvent('keydown', {
      key: e.key,
      code: e.code,
      shiftKey: e.shiftKey,
      ctrlKey: e.ctrlKey,
      metaKey: e.metaKey,
      altKey: e.altKey,
      bubbles: true,
      cancelable: true,
    })
    document.dispatchEvent(copy)
    if (copy.defaultPrevented) e.preventDefault()
  }
  doc.addEventListener('keydown', onKey)
  return () => doc.removeEventListener('keydown', onKey)
}
