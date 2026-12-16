import { useEffect, useRef, useState } from 'react'
import { LESSON_HEADER_STYLES, lessonHeaderStyle, lessonNumberShown, type LessonHeaderSize, type LessonHeaderStyle } from '../../types/course'
import { useCourseStore } from '../../store/courseStore'
import { useT } from '../../i18n/I18nProvider'
import { Segmented } from './controls'

// Mini page showing where a lesson header style puts the number line and title.
function Thumb({ style }: { style: LessonHeaderStyle }) {
  const filled = style === 'panel' || style === 'band'
  const head =
    style === 'panel' ? 'm-1.5 rounded-sm bg-brand p-1.5'
    : style === 'side' ? 'ml-3 mt-2.5 border-l-2 border-brand py-0.5 pl-1.5'
    : style === 'band' ? 'bg-brand px-3 py-2'
    : style === 'tint' ? 'bg-brand/15 px-3 py-2'
    : 'px-3 pt-2.5'
  return (
    <span aria-hidden className="flex h-16 w-24 flex-col overflow-hidden rounded-md border border-gray-200 bg-white">
      <span className={`flex flex-col items-start gap-1 ${head}`}>
        <span className={`h-0.5 w-5 rounded-full ${filled ? 'bg-white/70' : 'bg-brand'}`} />
        <span className={`h-1.5 w-12 rounded-full ${filled ? 'bg-white' : 'bg-gray-800'}`} />
        {style === 'accent' && <span className="mt-0.5 h-1 w-4 rounded-full bg-brand" />}
      </span>
      <span className={`flex flex-col gap-1 px-3 ${style === 'plain' || style === 'accent' || style === 'side' ? 'pt-2' : 'pt-1'}`}>
        <span className="h-0.5 w-full rounded-full bg-gray-200" />
        <span className="h-0.5 w-2/3 rounded-full bg-gray-200" />
      </span>
    </span>
  )
}

// The button above a lesson's title in the editor: picks the look of every
// lesson's header (course setting lessonHeader). Esc or a click outside
// closes the list.
export default function LessonHeaderStylePicker() {
  const current = useCourseStore((s) => lessonHeaderStyle(s.course.settings))
  const align = useCourseStore((s) => (s.course.settings?.lessonHeaderAlign === 'center' ? 'center' : 'left'))
  const numberShown = useCourseStore((s) => lessonNumberShown(s.course.settings))
  const size = useCourseStore((s): LessonHeaderSize => {
    const v = s.course.settings?.lessonHeaderSize
    return v === 'small' || v === 'large' ? v : 'normal'
  })
  const updateSettings = useCourseStore((s) => s.updateSettings)
  const { t } = useT('design')
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [open])

  return (
    // Closed, it stays under the app header's menus (z-20); open, its list
    // covers the block toolbars below.
    <div ref={ref} className={`absolute -top-6 right-4 sm:-top-8 ${open ? 'z-30' : 'z-10'}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition hover:bg-white hover:text-gray-900 ${
          open ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
        }`}
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5">
          <path d="M4 6h16M4 12h10M4 18h6" />
        </svg>
        {t('lessonHeader')}
      </button>
      {open && (
        <div
          className="absolute right-0 mt-1.5 w-[22.5rem] max-w-[calc(100vw-2rem)] rounded-xl border border-gray-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_8px_20px_-8px_rgba(15,23,42,0.25)]"
        >
          <p className="mb-2.5 text-xs text-gray-500">{t('lessonHeaderHelp')}</p>
          <div role="radiogroup" aria-label={t('lessonHeader')} className="grid grid-cols-3 gap-2">
            {LESSON_HEADER_STYLES.map((style) => {
              const checked = current === style
              return (
                <button
                  key={style}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => updateSettings({ lessonHeader: style })}
                  className={`flex flex-col items-center gap-2 rounded-lg border-2 px-1 py-2.5 transition ${
                    checked ? 'border-brand bg-brand/5' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <Thumb style={style} />
                  <span className="text-xs font-medium text-gray-900">{t(`lessonHeader_${style}`)}</span>
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <Segmented
              label={t('lessonHeaderAlign')}
              value={align}
              options={[['left', t('lessonAlign_left')], ['center', t('lessonAlign_center')]] as const}
              onChange={(lessonHeaderAlign) => updateSettings({ lessonHeaderAlign })}
            />
            <Segmented<LessonHeaderSize>
              label={t('lessonHeaderSize')}
              value={size}
              options={[['small', t('lessonSize_small')], ['normal', t('lessonSize_normal')], ['large', t('lessonSize_large')]]}
              onChange={(lessonHeaderSize) => updateSettings({ lessonHeaderSize })}
            />
          </div>
          <label className="mt-3 flex items-center gap-2 text-xs font-medium text-gray-700">
            <input
              type="checkbox"
              checked={numberShown}
              onChange={(e) => updateSettings({ lessonHeaderNumber: e.target.checked })}
              className="h-4 w-4 accent-brand"
            />
            {t('lessonHeaderNumber')}
          </label>
        </div>
      )}
    </div>
  )
}
