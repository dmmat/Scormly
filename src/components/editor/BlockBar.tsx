import { createContext, useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

// A selected block's own controls (style, type, formatting) float on a shelf
// on the top edge of its frame (BlockShell), over the block above, instead of
// taking space in the block: selecting or editing a block never moves its
// text. undefined = not in a block frame (render in place, e.g. the cover
// page settings); null = the frame's shelf is not mounted yet (render nothing
// for that one pass, so the controls don't flash in place first).
export const BlockBarSlot = createContext<HTMLElement | null | undefined>(undefined)

/** Renders its children on the selected block's shelf, which is anchored at
 *  the frame's edge and grows upward. Lower `order` sits higher: the block's
 *  settings (0) on top, the text formatting (1) under them, nearest the text. */
export function BlockBar({ children, order = 0 }: { children: ReactNode; order?: number }) {
  const slot = useContext(BlockBarSlot)
  if (slot === undefined) return <>{children}</>
  if (!slot) return null
  return createPortal(
    <div className="pointer-events-auto max-w-full" style={{ order }}>
      {children}
    </div>,
    slot,
  )
}
