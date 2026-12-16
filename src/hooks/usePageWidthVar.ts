import { useCallback, useRef } from 'react'

// Exposes the scroll container's inner width as the CSS variable --page-w, so
// full-bleed content (full-width images, cover pages) can break out of the
// centered content column: width: var(--page-w); margin-left: calc(50% - var(--page-w) / 2).
// Returns a callback ref, so it follows the container when it is replaced
// (the preview moves it into a device frame and back).
export function usePageWidthVar(): (el: HTMLElement | null) => void {
  const observer = useRef<ResizeObserver | null>(null)
  return useCallback((el: HTMLElement | null) => {
    observer.current?.disconnect()
    observer.current = null
    // The element's own window: it may live in a device frame.
    const RO = el?.ownerDocument.defaultView?.ResizeObserver
    if (!el || !RO) return
    // --page-w-raw: the same width, for content that redefines --page-w for
    // itself (the preview's zoomed text sizes, index.css).
    const apply = () => {
      el.style.setProperty('--page-w', `${el.clientWidth}px`)
      el.style.setProperty('--page-w-raw', `${el.clientWidth}px`)
    }
    apply()
    observer.current = new RO(apply)
    observer.current.observe(el)
  }, [])
}
