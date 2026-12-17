import type { CSSProperties, ReactNode } from 'react'
import { useCourseStore } from '../../store/courseStore'
import { useT } from '../../i18n/I18nProvider'
import { courseTextSpacingClass } from '../../blocks/styleClasses'
import { NOTE_ICONS } from '../../preview/components/NoteView'
import type { BlockSpacingPreset, CourseSettings, TextSpacing } from '../../types/course'

type Level = 0 | 1 | 2
const LEVELS: Level[] = [0, 1, 2]
const SPACINGS: TextSpacing[] = ['tight', 'normal', 'relaxed']
const PADDINGS: BlockSpacingPreset[] = ['compact', 'normal', 'spacious']

// Project settings → Appearance → Spacing: the course's standard block
// padding, line spacing and paragraph spacing. Each is a row of cards drawn
// like what they do; beside them a small lesson shows the three together,
// in the course's typography and theme.
export default function SpacingSettings() {
  const stored = useCourseStore((s) => s.course.settings)
  const updateSettings = useCourseStore((s) => s.updateSettings)
  const { t } = useT('design')
  const blockSpacing = stored?.blockSpacing ?? 'normal'
  const lineSpacing = stored?.lineSpacing ?? 'normal'
  const paragraphSpacing = stored?.paragraphSpacing ?? 'normal'
  // 'normal' is the default: it is stored as nothing.
  const set = (patch: Partial<CourseSettings>) =>
    updateSettings(Object.fromEntries(Object.entries(patch).map(([k, v]) => [k, v === 'normal' ? undefined : v])))

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)]">
      <div className="space-y-5">
        <CardRow
          name="settings-block-spacing"
          label={t('blockPadding')}
          value={PADDINGS.indexOf(blockSpacing) as Level}
          labels={[t('pad_compact'), t('ts_normal'), t('pad_spacious')]}
          draw={(l) => <BlocksIcon level={l} />}
          onChange={(l) => set({ blockSpacing: PADDINGS[l] })}
        />
        <CardRow
          name="settings-line-spacing"
          label={t('lineSpacing')}
          value={SPACINGS.indexOf(lineSpacing) as Level}
          labels={[t('ts_tight'), t('ts_normal'), t('ts_relaxed')]}
          draw={(l) => <LinesIcon level={l} />}
          onChange={(l) => set({ lineSpacing: SPACINGS[l] })}
        />
        <CardRow
          name="settings-paragraph-spacing"
          label={t('paragraphSpacing')}
          value={SPACINGS.indexOf(paragraphSpacing) as Level}
          labels={[t('ts_tight'), t('ts_normal'), t('ts_relaxed')]}
          draw={(l) => <ParagraphsIcon level={l} />}
          onChange={(l) => set({ paragraphSpacing: SPACINGS[l] })}
        />
      </div>
      <SampleLesson settings={stored} />
    </div>
  )
}

// One setting: a radiogroup of three cards, each a drawing and its name.
function CardRow({
  name,
  label,
  value,
  labels,
  draw,
  onChange,
}: {
  name: string
  label: string
  value: Level
  labels: [string, string, string]
  draw: (level: Level) => ReactNode
  onChange: (level: Level) => void
}) {
  return (
    <fieldset role="radiogroup" className="min-w-0">
      <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</legend>
      <div className="grid grid-cols-3 gap-2.5">
        {LEVELS.map((l) => {
          const checked = value === l
          return (
            <label
              key={l}
              className={`group flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 px-2 pb-2.5 pt-3 transition focus-within:ring-2 focus-within:ring-brand/40 ${
                checked ? 'border-brand bg-brand/5 text-brand' : 'border-gray-200 text-gray-300 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <input type="radio" name={name} checked={checked} onChange={() => onChange(l)} className="sr-only" />
              <span aria-hidden className="flex h-12 w-full items-center justify-center">
                {draw(l)}
              </span>
              <span className={`text-sm font-medium ${checked ? 'text-gray-900' : 'text-gray-600'}`}>{labels[l]}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

// Drawings in currentColor (brand when picked, gray otherwise), with the
// gaps growing from left to right.
function BlocksIcon({ level }: { level: Level }) {
  const gap = [2, 5, 9][level]
  return (
    <span className="flex w-14 flex-col" style={{ gap }}>
      <span className="h-2 w-3/5 rounded-sm bg-current" />
      <span className="h-3.5 rounded-sm bg-current opacity-60" />
      <span className="h-2.5 rounded-sm bg-current opacity-35" />
    </span>
  )
}

function LinesIcon({ level }: { level: Level }) {
  const gap = [2.5, 5, 8][level]
  return (
    <span className="flex w-14 flex-col" style={{ gap }}>
      {['100%', '88%', '100%', '55%'].map((w, i) => (
        <span key={i} className="h-[3px] rounded-full bg-current" style={{ width: w }} />
      ))}
    </span>
  )
}

function ParagraphsIcon({ level }: { level: Level }) {
  const gap = [3, 8, 14][level]
  const para = (widths: string[]) => (
    <span className="flex flex-col gap-[3px]">
      {widths.map((w, i) => (
        <span key={i} className="h-[3px] rounded-full bg-current" style={{ width: w }} />
      ))}
    </span>
  )
  return (
    <span className="flex w-14 flex-col" style={{ gap }}>
      {para(['100%', '62%'])}
      {para(['100%', '80%'])}
    </span>
  )
}

// A heading with a subtitle, a paragraph and a tip, laid out as in a lesson
// (blocks.css, the preview's 1.75rem between blocks) and shown at 3/4 size.
function SampleLesson({ settings }: { settings: CourseSettings | undefined }) {
  const { t } = useT('design')
  const pad = `blk blk-pad-${settings?.blockSpacing ?? 'normal'}`
  return (
    <div className="self-start overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-3">
      <div
        aria-hidden
        className={`typo-${settings?.typography ?? 'modern'} ${courseTextSpacingClass(settings)} rounded-lg bg-white px-6 py-6 shadow-sm ring-1 ring-gray-900/5 [&>*+*]:mt-7`}
        style={{ zoom: 0.75 } as CSSProperties}
      >
        <div className={pad}>
          <div className="sc-head sc-head-left sc-head-open">
            <h2 className="text-2xl font-bold text-gray-900">{t('sampleHeading')}</h2>
            <div className="sc-head-sub">{t('sampleSubtitle')}</div>
          </div>
        </div>
        <div className={pad}>
          <div className="rich-text text-gray-800">
            <p>{t('sampleText1')}</p>
            <p>{t('sampleText2')}</p>
          </div>
        </div>
        <div className={pad}>
          <div className="sc-note sc-note-tip">
            <span className="sc-note-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d={NOTE_ICONS.tip} />
              </svg>
            </span>
            <div className="sc-note-body">
              <div className="sc-note-text">{t('sampleNote')}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
