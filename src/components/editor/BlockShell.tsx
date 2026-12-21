import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useCourseStore } from '../../store/courseStore'
import { deleteBlockWithUndo } from '../../lib/deleteWithUndo'
import type { Block } from '../../types/course'
import BlockRenderer from '../../blocks/BlockRenderer'
import { useT } from '../../i18n/I18nProvider'
import ContextMenu, { type ContextMenuItem } from './ContextMenu'
import { KEYS, isEditableTarget } from '../../lib/keyboard'
import { useBlockWrapper } from '../../blocks/useBlockWrapper'
import { blockSpacingOf, padPx } from '../../blocks/styleClasses'
import BlockStylePopover from './BlockStylePopover'
import { useReviewStore } from '../../store/reviewStore'
import { CommentBadge, CommentIcon } from '../review/reviewUi'
import { BlockBarSlot } from './BlockBar'

interface BlockShellProps {
  block: Block
  lessonId: string
  index: number
  total: number
  /** Same background as the previous / next block: render as one panel. */
  joinPrev?: boolean
  joinNext?: boolean
}

// Wrapper for a content block in the editor: selection, toolbar (up/down/
// duplicate/delete). The content itself is rendered by BlockRenderer.
export default function BlockShell({
  block,
  lessonId,
  index,
  total,
  joinPrev,
  joinNext,
}: BlockShellProps) {
  const selectedBlockId = useCourseStore((s) => s.selectedBlockId)
  const selectBlock = useCourseStore((s) => s.selectBlock)
  const moveBlock = useCourseStore((s) => s.moveBlock)
  const duplicateBlock = useCourseStore((s) => s.duplicateBlock)

  const { t } = useT('common')
  const selected = block.id === selectedBlockId
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const [styleOpen, setStyleOpen] = useState(false)
  // The style popover floats over the block, anchored to this button.
  const styleButtonRef = useRef<HTMLButtonElement>(null)
  // The block's styled wrapper: the popover reads its padding from it.
  const blockRef = useRef<HTMLDivElement>(null)
  // The shelf the block's own controls float on (BlockBar): state, so the
  // block re-renders into it once it is mounted.
  const [shelf, setShelfState] = useState<HTMLDivElement | null>(null)
  const shelfRef = useRef<HTMLDivElement | null>(null)
  const setShelf = useCallback((el: HTMLDivElement | null) => {
    shelfRef.current = el
    setShelfState(el)
  }, [])
  function toggleStyle() {
    setStyleOpen((v) => !v)
  }
  const hasBackground = (block.settings.background ?? 'none') !== 'none'
  // A wide or full-width block breaks out of the column; its frame (ring,
  // toolbar, selected background) goes with it (index.css, .blk-shell-*).
  const width = block.settings.width
  const shellWidth = width === 'wide' ? ' blk-shell-wide' : width === 'full' ? ' blk-shell-full ring-inset' : ''
  const wrapper = useBlockWrapper(block.settings)
  // How far below the frame's top edge the content starts: the frame's 1rem
  // padding, less the pull of compact / custom spacing without a panel
  // (blocks.css, --blk-pull). The shelf and the toolbar stay above it, so
  // they never cover the block's own first line.
  const courseSpacing = useCourseStore((s) => s.course.settings?.blockSpacing)
  const spacing = blockSpacingOf(block.settings, courseSpacing)
  const contentInset = joinPrev
    ? 0
    : hasBackground || (spacing !== 'compact' && spacing !== 'custom')
      ? 16
      : spacing === 'custom'
        ? Math.min(16, padPx(block.settings.paddingTop))
        : 0
  const { t: td } = useT('design')
  const { t: tr } = useT('review')
  const startComment = useReviewStore((s) => s.startComment)

  const menuItems: ContextMenuItem[] = [
    { label: t('moveUp'), icon: <ArrowIcon up small />, shortcut: KEYS.moveUp, disabled: index === 0, onClick: () => moveBlock(lessonId, index, index - 1) },
    { label: t('moveDown'), icon: <ArrowIcon small />, shortcut: KEYS.moveDown, disabled: index === total - 1, onClick: () => moveBlock(lessonId, index, index + 1) },
    { label: t('duplicate'), icon: <DuplicateIcon small />, shortcut: KEYS.duplicate, onClick: () => duplicateBlock(lessonId, block.id) },
    { label: tr('addCommentMenu'), icon: <CommentIcon className={SMALL} />, shortcut: KEYS.comment, onClick: () => startComment(block.id) },
    { label: t('delete'), icon: <DeleteIcon small />, shortcut: KEYS.delete, danger: true, onClick: () => deleteBlockWithUndo(lessonId, block.id) },
  ]

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: block.id })
  const elRef = useRef<HTMLDivElement | null>(null)

  // Bring a newly selected block into view (e.g. one just added or duplicated
  // below the fold). 'nearest' is a no-op for blocks that are already visible.
  // Its settings (the shelf, growing upward over the block above) would sit
  // under the app header near the top of the canvas: whenever the shelf
  // grows (settings, then the formatting bar, a table picker…) and the
  // block's own top is in view, the canvas scrolls just enough to show them,
  // or at the top of the page gets that much room above its content.
  useEffect(() => {
    if (!selected) return setStyleOpen(false)
    const el = elRef.current
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    const shelfEl = shelfRef.current
    const canvas = el?.closest<HTMLElement>('.canvas')
    const RO = el?.ownerDocument.defaultView?.ResizeObserver
    if (!el || !shelfEl || !canvas || !RO) return
    const reveal = () => {
      const top = canvas.getBoundingClientRect().top + 8
      const hidden = top - shelfEl.getBoundingClientRect().top
      // Not when working further down a block taller than the screen.
      if (hidden <= 0 || el.getBoundingClientRect().top < top) return
      if (canvas.scrollTop >= hidden) return canvas.scrollBy({ top: -hidden, behavior: 'smooth' })
      const room = parseFloat(canvas.style.getPropertyValue('--shelf-room')) || 0
      canvas.style.setProperty('--shelf-room', `${room + hidden - canvas.scrollTop}px`)
      canvas.scrollTop = 0
    }
    const ro = new RO(reveal)
    ro.observe(shelfEl)
    return () => {
      ro.disconnect()
      canvas.style.removeProperty('--shelf-room')
    }
  }, [selected])
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : undefined,
  }

  return (
    <div
      ref={(el) => {
        setNodeRef(el)
        elRef.current = el
      }}
      style={style}
      data-block-id={block.id}
      onClick={() => selectBlock(block.id)}
      onContextMenu={(e) => {
        // Text fields keep the browser menu (cut/copy/paste, spellcheck);
        // children with their own menu (hotspot markers, inline images)
        // prevent the event first.
        if (e.defaultPrevented || isEditableTarget(e.target)) return
        e.preventDefault()
        selectBlock(block.id)
        setMenu({ x: e.clientX, y: e.clientY })
      }}
      className={`group relative rounded-xl px-4${shellWidth} ${joinPrev ? 'pt-0' : 'pt-4'} ${joinNext ? 'pb-0' : 'pb-4'} transition-[box-shadow,background-color] duration-200 ${
        selected
          ? `${hasBackground ? '' : 'bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.18)]'} ring-2 ring-brand`
          : 'ring-1 ring-transparent hover:bg-white/60 hover:ring-gray-200'
      }`}
    >
      <button
        type="button"
        aria-label={t('drag')}
        {...attributes}
        {...listeners}
        onClick={(e) => e.stopPropagation()}
        className="absolute -left-1 top-1/2 z-10 flex h-8 w-6 -translate-y-1/2 cursor-grab touch-none items-center justify-center rounded text-gray-300 opacity-0 outline-none hover:text-gray-500 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-brand group-hover:opacity-100 pointer-coarse:opacity-100"
      >
        ⠿
      </button>
      {selected && (
        <div
          style={{ top: `${contentInset - 30}px` }}
          className="absolute right-3 z-20 flex items-center gap-0.5 rounded-lg border border-gray-200 bg-white p-0.5 shadow-md">
          <ToolbarButton label={tr('addComment')} shortcut={KEYS.comment} onClick={() => startComment(block.id)}>
            <CommentIcon className={ICON} />
          </ToolbarButton>
          <ToolbarButton
            label={td('blockStyle')}
            active={styleOpen}
            buttonRef={styleButtonRef}
            popup
            onClick={toggleStyle}
          >
            <Icon>
              <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z" />
              <circle cx="7.5" cy="11" r="1" fill="currentColor" />
              <circle cx="10.5" cy="7" r="1" fill="currentColor" />
              <circle cx="15" cy="7.5" r="1" fill="currentColor" />
            </Icon>
          </ToolbarButton>
          <span aria-hidden className="mx-0.5 h-4 w-px bg-gray-200" />
          <ToolbarButton
            label={t('moveUp')}
            shortcut={KEYS.moveUp}
            disabled={index === 0}
            onClick={() => moveBlock(lessonId, index, index - 1)}
          >
            <ArrowIcon up />
          </ToolbarButton>
          <ToolbarButton
            label={t('moveDown')}
            shortcut={KEYS.moveDown}
            disabled={index === total - 1}
            onClick={() => moveBlock(lessonId, index, index + 1)}
          >
            <ArrowIcon />
          </ToolbarButton>
          <ToolbarButton
            label={t('duplicate')}
            shortcut={KEYS.duplicate}
            onClick={() => duplicateBlock(lessonId, block.id)}
          >
            <DuplicateIcon />
          </ToolbarButton>
          <ToolbarButton
            label={t('delete')}
            shortcut={KEYS.delete}
            danger
            onClick={() => deleteBlockWithUndo(lessonId, block.id)}
          >
            <DeleteIcon />
          </ToolbarButton>
        </div>
      )}
      {selected && (
        // On the frame's top edge, left of the toolbar (above it on phones),
        // growing upward over the block above: the content below never moves.
        <div
          ref={setShelf}
          style={{ '--shelf-inset': `${contentInset}px` } as CSSProperties}
          className="pointer-events-none absolute left-3 right-[13rem] bottom-[calc(100%-var(--shelf-inset))] z-30 flex flex-col items-start gap-1.5 max-sm:right-3 max-sm:bottom-[calc(100%+1.25rem)]"
        />
      )}
      <CommentBadge blockId={block.id} />
      {selected && styleOpen && (
        <BlockStylePopover
          block={block}
          lessonId={lessonId}
          anchorRef={styleButtonRef}
          blockRef={blockRef}
          onClose={() => setStyleOpen(false)}
        />
      )}
      <div
        ref={blockRef}
        {...wrapper}
        className={`${wrapper.className}${joinPrev ? ' blk-join-top' : ''}${joinNext ? ' blk-join-bottom' : ''}`}
      >
        <BlockBarSlot.Provider value={selected ? shelf : undefined}>
          <BlockRenderer block={block} lessonId={lessonId} selected={selected} />
        </BlockBarSlot.Provider>
      </div>

      {menu && (
        <ContextMenu
          x={menu.x}
          y={menu.y}
          items={menuItems}
          onClose={() => setMenu(null)}
        />
      )}
    </div>
  )
}

// Toolbar and context-menu icons: one 24px grid, one stroke, one size, so
// none of them looks bigger than the rest (text glyphs like ↑ ⧉ ✕ don't).
const ICON = 'h-4 w-4'
const SMALL = 'h-3.5 w-3.5'

function Icon({ small, children }: { small?: boolean; children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
      strokeLinejoin="round" className={small ? SMALL : ICON} aria-hidden>
      {children}
    </svg>
  )
}

function ArrowIcon({ up, small }: { up?: boolean; small?: boolean }) {
  return <Icon small={small}>{up ? <path d="M12 19V5M6 11l6-6 6 6" /> : <path d="M12 5v14M6 13l6 6 6-6" />}</Icon>
}

function DuplicateIcon({ small }: { small?: boolean }) {
  return (
    <Icon small={small}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </Icon>
  )
}

function DeleteIcon({ small }: { small?: boolean }) {
  return <Icon small={small}><path d="M6 6l12 12M18 6 6 18" /></Icon>
}

interface ToolbarButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
  danger?: boolean
  active?: boolean
  shortcut?: string
  buttonRef?: React.Ref<HTMLButtonElement>
  /** Opens a popover: announced as expanded / collapsed instead of pressed. */
  popup?: boolean
  children: React.ReactNode
}

function ToolbarButton({
  label,
  onClick,
  disabled,
  danger,
  active,
  shortcut,
  buttonRef,
  popup,
  children,
}: ToolbarButtonProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      title={shortcut ? `${label} (${shortcut})` : label}
      aria-label={label}
      aria-pressed={popup ? undefined : active}
      aria-haspopup={popup ? 'dialog' : undefined}
      aria-expanded={popup ? !!active : undefined}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className={`flex h-7 w-7 items-center justify-center rounded text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
        danger
          ? 'text-gray-500 hover:bg-red-50 hover:text-red-600'
          : active
            ? 'bg-brand/10 text-brand-dark'
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      {children}
    </button>
  )
}
