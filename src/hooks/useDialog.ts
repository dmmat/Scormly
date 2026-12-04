import { useEffect, useRef, type RefObject } from 'react'

// Everything Tab can reach, media controls and frames included: the trap
// wraps at the last of these, so one left out (a required video) would be
// skipped for good.
export const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), ' +
  'iframe, video[controls], audio[controls], summary, [contenteditable]:not([contenteditable="false"]), ' +
  '[tabindex]:not([tabindex="-1"])'

/** The elements Tab stops at in `root`, in order: not hidden (e.g. md-only
 *  controls), not taken out of the order, and not a focus sentinel. A video
 *  or an editable's tabIndex reads -1 without the attribute, yet Tab stops
 *  at them. */
export function tabStops(root: ParentNode): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (el) =>
      (el.hasAttribute('tabindex') ? el.tabIndex >= 0 : true) &&
      !el.hasAttribute('data-focus-wrap') &&
      el.getClientRects().length > 0,
  )
}

// Focus the last stop, inside a same-origin frame when that is the last one
// (the preview's device screen), not the frame itself.
function focusLast(list: HTMLElement[]) {
  const last = list[list.length - 1]
  const inner = last instanceof HTMLIFrameElement ? last.contentDocument : null
  const stop = inner && tabStops(inner).pop()
  if (stop) stop.focus()
  else last.focus()
}

// Modal dialog focus handling: move focus into the dialog on open, keep Tab
// cycling inside it, close on Esc, and give focus back to whatever had it
// before (e.g. the button that opened the dialog).
export function useDialog(
  ref: RefObject<HTMLElement | null>,
  onClose: () => void,
  { focusContainer = false }: { focusContainer?: boolean } = {},
) {
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const previous = document.activeElement as HTMLElement | null
    const focusables = () => tabStops(root)
    if (focusContainer) root.focus()
    else (focusables()[0] ?? root).focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        close.current()
        return
      }
      if (e.key !== 'Tab') return
      const list = focusables()
      if (!list.length) return
      const first = list[0]
      const last = list[list.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || !root!.contains(active))) {
        e.preventDefault()
        focusLast(list)
      } else if (!e.shiftKey && (active === last || !root!.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus?.()
    }
  }, [ref, focusContainer])
}
