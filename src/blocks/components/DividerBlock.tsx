import { useRef, useState } from 'react'
import type { BlockComponentProps } from '../types'
import { SettingsBar } from '../../components/editor/controls'
import type { BlockOfType, DividerStyle } from '../../types/course'
import { useCourseStore } from '../../store/courseStore'
import { useT } from '../../i18n/I18nProvider'
import DividerView from '../../preview/components/DividerView'
import { useMenu } from '../../hooks/useMenu'

const STYLES: DividerStyle[] = ['solid', 'dashed', 'dotted', 'double', 'gradient', 'bar', 'dots', 'ornament', 'arrow', 'wave', 'label', 'spacer']

export default function DividerBlock({
  block,
  lessonId,
  selected,
}: BlockComponentProps<BlockOfType<'divider'>>) {
  const update = useCourseStore((s) => s.updateBlockData)
  const { t } = useT('blocks')
  const { style, label } = block.data

  return (
    <div className="space-y-3">
      {selected && (
        <SettingsBar>
          <StylePicker
            value={style}
            onChange={(s) =>
              update(lessonId, block.id, s === 'label' && !label ? { style: s, label: t('dividerLabelDefault') } : { style: s })
            }
          />
        </SettingsBar>
      )}
      {style === 'spacer' ? (
        // Empty space for the learner; a faint outline only while editing.
        <div className="sc-spacer rounded-md border border-dashed border-gray-200" />
      ) : (
        <DividerView
          style={style}
          label={label}
          editLabel={
            style === 'label' ? (
              <span>
                <input
                  type="text"
                  value={label ?? ''}
                  aria-label={t('dividerLabel')}
                  placeholder={t('dividerLabel')}
                  size={Math.max(4, (label ?? '').length + 1)}
                  onChange={(e) => update(lessonId, block.id, { label: e.target.value }, `divider-label-${block.id}`)}
                  className="bg-transparent text-center outline-none"
                />
              </span>
            ) : undefined
          }
        />
      )}
    </div>
  )
}

// A style drawn small, in a strip of fixed height ("!": the learner styles are
// unlayered, so they beat utilities).
function Sample({ style }: { style: DividerStyle }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none flex h-7 w-full items-center overflow-hidden [&_.sc-divider]:my-0! [&_.sc-divider-dots]:py-0! [&_.sc-divider-label>span]:px-2! [&_.sc-divider-label>span]:py-0.5! [&_.sc-divider-arrow>span]:h-6! [&_.sc-divider-arrow>span]:w-6!"
    >
      <span className="w-full">
        {style === 'spacer' ? (
          <span className="block h-4 rounded border border-dashed border-gray-300" />
        ) : (
          <DividerView style={style} label="01" />
        )}
      </span>
    </span>
  )
}

// One button in the settings row (the current style, drawn); the styles open
// under it as an even grid, over the block rather than above the page.
function StylePicker({ value, onChange }: { value: DividerStyle; onChange: (s: DividerStyle) => void }) {
  const { t } = useT('blocks')
  const { t: tt } = useT('text')
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  useMenu({ open, onClose: () => setOpen(false), rootRef, triggerRef })
  return (
    <div ref={rootRef} className="relative flex items-center gap-2">
      <span className="text-xs font-medium text-gray-500">{tt('paragraphStyle')}</span>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-8 items-center gap-2 rounded-lg border border-gray-200 bg-white pl-2.5 pr-2 text-xs font-medium text-gray-700 hover:border-gray-300"
      >
        <span className="w-12">
          <Sample style={value} />
        </span>
        {t(`divider_${value}`)}
        <svg aria-hidden viewBox="0 0 16 16" className={`h-3.5 w-3.5 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          aria-label={t('divider')}
          className="pop-in absolute left-0 top-full z-40 mt-2 grid w-[27rem] max-w-[calc(100vw-2rem)] grid-cols-3 gap-1.5 rounded-xl border border-gray-200 bg-white p-2 shadow-lg"
        >
          {STYLES.map((s) => (
            <button
              key={s}
              type="button"
              role="menuitem"
              aria-current={s === value || undefined}
              onClick={() => {
                onChange(s)
                setOpen(false)
              }}
              className={`flex flex-col gap-1 rounded-lg border px-2.5 pb-1.5 pt-1 text-left text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                s === value
                  ? 'border-brand bg-brand/5 text-brand-dark'
                  : 'border-gray-100 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Sample style={s} />
              <span className="truncate">{t(`divider_${s}`)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
