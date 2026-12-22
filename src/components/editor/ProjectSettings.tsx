import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { useDialog } from '../../hooks/useDialog'
import { useCourseStore } from '../../store/courseStore'
import { useLang, useT } from '../../i18n/I18nProvider'
import ThemeChooser from './ThemeChooser'
import SpacingSettings from './SpacingSettings'
import { readUserInstructions, writeUserInstructions } from '../../lib/userInstructions'
import { saveAsset, toastUploadError } from '../../lib/assets'
import { useAssetUrl } from '../../hooks/useAssetUrl'
import {
  DEFAULT_CONTENT_WIDTH,
  DEFAULT_COURSE_SETTINGS,
  isScoredBlock,
  PLAYER_LANGUAGES,
  type BlockAnimation,
  type CompletionRule,
  type ContentWidth,
  type LessonTransition,
  type NavigationMode,
  type Typography,
  type PlayerLanguage,
  type UnitNumbering,
} from '../../types/course'
import { hasUnits, unitNumbering } from '../../lib/units'
import { COURSE_WORDING, wordingFor, wordingLanguage } from '../../lib/courseWording'
import { useWordingT } from '../../preview/useCourseWording'

const IMAGE_ACCEPT = 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml'

type TabId = 'general' | 'appearance' | 'learner' | 'completion' | 'ai'
const TABS: TabId[] = ['general', 'appearance', 'learner', 'completion', 'ai']
const TAB_LABEL_KEY: Record<TabId, string> = {
  general: 'tabGeneral',
  appearance: 'tabAppearance',
  learner: 'tabLearner',
  completion: 'tabCompletion',
  ai: 'tabAi',
}

// Suggestions for the content language field (any BCP 47 tag is accepted).
const COMMON_LANGUAGES = [
  'en', 'uk', 'de', 'fr', 'es', 'it', 'pl', 'pt', 'pt-BR', 'nl', 'cs', 'sk',
  'ro', 'hu', 'bg', 'hr', 'sl', 'lt', 'lv', 'et', 'fi', 'sv', 'da', 'no',
  'el', 'tr', 'ka', 'kk', 'ar', 'he', 'hi', 'ja', 'ko', 'zh-Hans', 'zh-Hant',
]

function isValidLanguageTag(tag: string): boolean {
  try {
    return Intl.getCanonicalLocales(tag).length === 1
  } catch {
    return false
  }
}

// Module-level so the last opened tab survives closing/reopening the dialog
// within the same session.
let lastTab: TabId = 'general'

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-[15px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20'

// Tabs sit on top (horizontal) on phones and on the left (vertical) from `sm`.
const DESKTOP_QUERY = '(min-width: 640px)'
function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches

// Project settings modal: tabbed sections for course info, theme, learner
// experience (player behaviour) and SCORM completion/scoring rules.
export default function ProjectSettings({ onClose }: { onClose: () => void }) {
  const { t } = useT('settings')
  const [tab, setTabState] = useState<TabId>(lastTab)
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({})
  const vertical = useSyncExternalStore(subscribeDesktop, isDesktop, () => true)

  const dialogRef = useRef<HTMLDivElement>(null)
  useDialog(dialogRef, onClose)

  function setTab(id: TabId) {
    lastTab = id
    setTabState(id)
  }

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>) {
    const i = TABS.indexOf(tab)
    let next: number
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = (i + 1) % TABS.length
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        next = (i - 1 + TABS.length) % TABS.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = TABS.length - 1
        break
      default:
        return
    }
    e.preventDefault()
    setTab(TABS[next])
    tabRefs.current[TABS[next]]?.focus()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        className="flex h-[min(820px,92vh)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex shrink-0 items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-6">
          <h2 id="settings-title" className="text-lg font-semibold text-gray-900">
            {t('title')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('close')}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            ✕
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
          <div
            role="tablist"
            aria-label={t('tabsLabel')}
            aria-orientation={vertical ? 'vertical' : 'horizontal'}
            className="flex shrink-0 gap-1 overflow-x-auto border-b border-gray-200 bg-gray-50 px-3 py-2 sm:w-64 sm:flex-col sm:overflow-x-visible sm:border-b-0 sm:border-r sm:px-3 sm:py-4"
          >
            {TABS.map((id) => {
              const selected = tab === id
              return (
                <button
                  key={id}
                  ref={(el) => {
                    tabRefs.current[id] = el
                  }}
                  type="button"
                  role="tab"
                  id={`settings-tab-${id}`}
                  aria-selected={selected}
                  aria-controls={`settings-panel-${id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(id)}
                  onKeyDown={onTabKey}
                  className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-brand sm:py-2.5 ${
                    selected
                      ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200'
                      : 'text-gray-600 hover:bg-white/70 hover:text-gray-900'
                  }`}
                >
                  <span className={selected ? 'text-brand' : 'text-gray-400'}>
                    <TabIcon id={id} />
                  </span>
                  {t(TAB_LABEL_KEY[id])}
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            id={`settings-panel-${tab}`}
            aria-labelledby={`settings-tab-${tab}`}
            className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-10 sm:py-8"
          >
            {tab === 'general' && <GeneralPanel />}
            {tab === 'appearance' && <AppearancePanel />}
            {tab === 'learner' && <LearnerPanel />}
            {tab === 'completion' && <CompletionPanel />}
            {tab === 'ai' && <AiPanel />}
          </div>
        </div>
      </div>
    </div>
  )
}

function GeneralPanel() {
  const course = useCourseStore((s) => s.course)
  const updateCourseMeta = useCourseStore((s) => s.updateCourseMeta)
  const updateSettings = useCourseStore((s) => s.updateSettings)
  const { t } = useT('settings')
  const { lang } = useLang()
  const contentLanguage = course.settings?.contentLanguage ?? ''
  const languageInvalid = contentLanguage.trim() !== '' && !isValidLanguageTag(contentLanguage.trim())
  let languageNames: Intl.DisplayNames | null = null
  try {
    languageNames = new Intl.DisplayNames([lang], { type: 'language' })
  } catch {
    // Older engines: suggestions fall back to the bare codes.
  }
  const coverUrl = useAssetUrl(course.coverImage ?? '')

  async function pickCover(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const src = await saveAsset(file, 'image')
      updateCourseMeta({ coverImage: src })
    } catch (err) {
      toastUploadError(err)
    }
  }

  return (
    <Panel intro={t('generalIntro')}>
      <Field label={t('courseTitle')} htmlFor="settings-course-title">
        <input
          id="settings-course-title"
          type="text"
          value={course.title}
          placeholder={t('titlePlaceholder')}
          onChange={(e) => updateCourseMeta({ title: e.target.value })}
          className={inputClass}
        />
      </Field>

      <Field label={t('description')} htmlFor="settings-course-description">
        <textarea
          id="settings-course-description"
          rows={4}
          value={course.description}
          placeholder={t('descriptionPlaceholder')}
          onChange={(e) => updateCourseMeta({ description: e.target.value })}
          className={`${inputClass} resize-y`}
        />
      </Field>

      <Field
        label={t('contentLanguage')}
        htmlFor="settings-content-language"
        help={t('contentLanguageHelp')}
      >
        <input
          id="settings-content-language"
          type="text"
          list="settings-content-language-list"
          value={contentLanguage}
          placeholder="en"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={languageInvalid || undefined}
          aria-describedby={languageInvalid ? 'settings-content-language-error' : undefined}
          onChange={(e) => updateSettings({ contentLanguage: e.target.value.trim() }, 'content-language')}
          className={`${inputClass} sm:w-auto sm:min-w-80`}
        />
        <datalist id="settings-content-language-list">
          {COMMON_LANGUAGES.map((code) => (
            <option key={code} value={code}>
              {languageNames?.of(code) ?? code}
            </option>
          ))}
        </datalist>
        {languageInvalid && (
          <span id="settings-content-language-error" className="mt-1.5 block text-sm text-red-600">
            {t('contentLanguageInvalid')}
          </span>
        )}
      </Field>

      <Group label={t('cover')} help={t('coverHelp')}>
        {course.coverImage ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <img
              src={coverUrl || undefined}
              alt=""
              className="aspect-video w-full rounded-xl border border-gray-200 bg-gray-50 object-cover shadow-sm sm:w-96"
            />
            <div className="flex gap-2">
              <label className="btn-secondary cursor-pointer text-sm focus-within:outline-2 focus-within:outline-brand">
                {t('replaceCover')}
                <input type="file" accept={IMAGE_ACCEPT} onChange={pickCover} className="sr-only" />
              </label>
              <button
                type="button"
                onClick={() => updateCourseMeta({ coverImage: undefined })}
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600"
              >
                {t('removeCover')}
              </button>
            </div>
          </div>
        ) : (
          <label className="flex aspect-video w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 text-gray-500 transition focus-within:border-brand hover:border-brand hover:text-brand sm:w-96">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-8 w-8" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="9" cy="10" r="1.8" />
              <path d="m21 16-5-5-9 9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-sm font-medium">{t('addCover')}</span>
            <span className="text-xs text-gray-400">{t('coverDrop')}</span>
            <input type="file" accept={IMAGE_ACCEPT} onChange={pickCover} className="sr-only" />
          </label>
        )}
      </Group>
    </Panel>
  )
}

function AppearancePanel() {
  const stored = useCourseStore((s) => s.course.settings)
  const updateSettings = useCourseStore((s) => s.updateSettings)
  const { t } = useT('settings')
  const { t: td } = useT('design')
  const contentWidth = stored?.contentWidth ?? DEFAULT_CONTENT_WIDTH
  const typography = stored?.typography ?? 'modern'

  return (
    <Panel intro={t('appearanceIntro')}>
      <Group label={t('theme')}>
        <ThemeChooser />
      </Group>

      <Group label={td('contentWidth')} help={td('contentWidthHelp')} radio>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(['narrow', 'normal', 'wide', 'full'] as ContentWidth[]).map((w, i) => {
            const checked = contentWidth === w
            return (
              <label
                key={w}
                className={`flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 px-3 py-4 transition focus-within:ring-2 focus-within:ring-brand/40 ${
                  checked ? 'border-brand bg-brand/5' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="settings-content-width"
                  checked={checked}
                  onChange={() => updateSettings({ contentWidth: w })}
                  className="sr-only"
                />
                {/* Mini page with a column of the chosen width. */}
                <span aria-hidden className="flex h-12 w-20 justify-center rounded-md border border-gray-200 bg-white p-1.5">
                  <span
                    className={`flex flex-col gap-1 rounded-sm ${checked ? 'bg-brand/25' : 'bg-gray-200'}`}
                    style={{ width: `${[38, 52, 72, 92][i]}%` }}
                  />
                </span>
                <span className="text-sm font-medium text-gray-900">{td(`width_${w}`)}</span>
              </label>
            )
          })}
        </div>
      </Group>

      <Group label={td('typography')} help={td('typographyHelp')} radio>
        <div className="grid gap-3 sm:grid-cols-3">
          {(['modern', 'editorial', 'rounded'] as Typography[]).map((ty) => {
            const checked = typography === ty
            return (
              <label
                key={ty}
                className={`typo-${ty} flex cursor-pointer flex-col gap-1 rounded-xl border-2 px-4 py-3.5 transition focus-within:ring-2 focus-within:ring-brand/40 ${
                  checked ? 'border-brand bg-brand/5' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="settings-typography"
                  checked={checked}
                  onChange={() => updateSettings({ typography: ty })}
                  className="sr-only"
                />
                <h3 className="text-2xl font-bold text-gray-900">Aa</h3>
                <span className="text-sm font-semibold text-gray-900">{td(`typo_${ty}`)}</span>
                <span className="text-xs text-gray-500">{td(`typo_${ty}Help`)}</span>
              </label>
            )
          })}
        </div>
      </Group>

      <Group label={td('spacingTitle')} help={td('spacingHelp')}>
        <SpacingSettings />
      </Group>

      <Field label={td('blockAnimation')} htmlFor="settings-block-animation" help={td('blockAnimationHelp')}>
        <select
          id="settings-block-animation"
          value={stored?.blockAnimation ?? 'fade'}
          onChange={(e) => updateSettings({ blockAnimation: e.target.value as BlockAnimation })}
          className={`${inputClass} sm:w-auto sm:min-w-80`}
        >
          {(['none', 'fade', 'slide', 'zoom'] as BlockAnimation[]).map((a) => (
            <option key={a} value={a}>
              {td(`anim_${a}`)}
            </option>
          ))}
        </select>
      </Field>

      <Field label={td('lessonTransition')} htmlFor="settings-lesson-transition" help={td('lessonTransitionHelp')}>
        <select
          id="settings-lesson-transition"
          value={stored?.lessonTransition ?? 'fade'}
          onChange={(e) => updateSettings({ lessonTransition: e.target.value as LessonTransition })}
          className={`${inputClass} sm:w-auto sm:min-w-80`}
        >
          {(['none', 'fade', 'slide'] as LessonTransition[]).map((a) => (
            <option key={a} value={a}>
              {td(`trans_${a}`)}
            </option>
          ))}
        </select>
      </Field>
    </Panel>
  )
}

function LearnerPanel() {
  const course = useCourseStore((s) => s.course)
  const stored = course.settings
  const updateSettings = useCourseStore((s) => s.updateSettings)
  const { t } = useT('settings')
  const { t: td } = useT('design')
  const settings = stored ?? DEFAULT_COURSE_SETTINGS
  // "Lesson 2 of 5" in the author's own words for a lesson, if any.
  const showProgressExample = useWordingT(course, useT('preview').t)('progress', { n: 2, total: 5 })

  return (
    <Panel intro={t('learnerIntro')}>
      <Group label={t('navigationLabel')} radio>
        <RadioCards<NavigationMode>
          name="settings-navigation"
          value={settings.navigation ?? 'free'}
          onChange={(navigation) => updateSettings({ navigation })}
          options={[
            ['free', t('navFree'), t('navFreeHelp')],
            ['linear', t('navLinear'), t('navLinearHelp')],
          ]}
        />
      </Group>

      <Field label={t('playerLanguage')} htmlFor="settings-player-language" help={t('playerLanguageHelp')}>
        <select
          id="settings-player-language"
          value={settings.playerLanguage ?? 'auto'}
          onChange={(e) => updateSettings({ playerLanguage: e.target.value as PlayerLanguage })}
          className={`${inputClass} sm:w-auto sm:min-w-80`}
        >
          <option value="auto">{t('playerLangAuto')}</option>
          {PLAYER_LANGUAGES.map((id) => (
            <option key={id} value={id}>{t(`playerLang_${id}`)}</option>
          ))}
        </select>
      </Field>

      <CourseLabelField />

      <Toggle
        checked={settings.showProgress !== false}
        onChange={(showProgress) => updateSettings({ showProgress })}
        label={t('showProgressLabel')}
        help={t('showProgressHelp', { example: showProgressExample })}
      />

      <LessonLabelField />

      {hasUnits(course) && (
        <>
          <Group label={t('unitNumbering')} help={t('unitNumberingHelp')} radio>
            <RadioCards<UnitNumbering>
              name="settings-unit-numbering"
              value={unitNumbering(course)}
              onChange={(unitNumbering) => updateSettings({ unitNumbering })}
              options={[
                ['unit', t('unitNumUnit'), t('unitNumUnitHelp')],
                ['dotted', t('unitNumDotted'), t('unitNumDottedHelp')],
                ['none', t('unitNumNone'), t('unitNumNoneHelp')],
              ]}
            />
          </Group>

          <Field label={t('unitLabel')} htmlFor="settings-unit-label" help={t('unitLabelHelp')}>
            <input
              id="settings-unit-label"
              type="text"
              value={settings.unitLabel ?? ''}
              placeholder={td('unitWord')}
              onChange={(e) => updateSettings({ unitLabel: e.target.value }, 'unit-label')}
              className={`${inputClass} sm:w-auto sm:min-w-80`}
            />
          </Field>
        </>
      )}

      <Group label={t('finishActionLabel')} radio>
        <RadioCards<'screen' | 'exit'>
          name="settings-finish-action"
          value={settings.finishAction === 'exit' ? 'exit' : 'screen'}
          onChange={(finishAction) => updateSettings({ finishAction })}
          options={[
            ['screen', t('finishActionScreen'), t('finishActionScreenHelp')],
            ['exit', t('finishActionExit'), t('finishActionExitHelp')],
          ]}
        />
      </Group>

      <Field label={t('finishMessage')} htmlFor="settings-finish-message" help={t('finishMessageHelp')}>
        <textarea
          id="settings-finish-message"
          rows={3}
          value={settings.finishMessage ?? ''}
          placeholder={t('finishMessageDefault')}
          onChange={(e) => updateSettings({ finishMessage: e.target.value }, 'finish-message')}
          className={`${inputClass} resize-y`}
        />
      </Field>
    </Panel>
  )
}

// What the player calls the package ("Start lesson" for a course that is one
// lesson of a bigger one in the LMS), with the phrases the learner will read.
function CourseLabelField() {
  const settings = useCourseStore((s) => s.course.settings) ?? DEFAULT_COURSE_SETTINGS
  const updateSettings = useCourseStore((s) => s.updateSettings)
  const { t } = useT('settings')
  const { lang } = useLang()
  const language = wordingLanguage(settings.playerLanguage, lang)
  const { course: defaultWord, suggestions, phrases: templates } = COURSE_WORDING[language]
  const word = settings.courseLabel?.trim() ?? ''
  const shown = word || suggestions[0]
  const phrases = wordingFor(language, { course: shown })

  return (
    <div>
      <label htmlFor="settings-course-label" className="mb-2 block text-sm font-medium text-gray-900">
        {t('courseLabel')}
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id="settings-course-label"
          type="text"
          lang={language}
          maxLength={40}
          value={settings.courseLabel ?? ''}
          placeholder={defaultWord}
          aria-describedby="settings-course-label-help"
          onChange={(e) => updateSettings({ courseLabel: e.target.value }, 'course-label')}
          className={`${inputClass} sm:w-56`}
        />
        <WordChips
          language={language}
          options={['', ...suggestions].map((option) => ({
            label: option || defaultWord,
            active: option === word,
            pick: () => updateSettings({ courseLabel: option }),
          }))}
        />
      </div>
      <span id="settings-course-label-help" className="mt-1.5 block text-sm text-gray-500">
        {t('courseLabelHelp', { start: (templates.startCourse ?? '').replace(/\{c\}/i, '…') })}
      </span>
      <WordingExample language={language} word={word ? '' : shown}>
        <span className="btn-primary pointer-events-none text-sm">
          {phrases.startCourse} <span aria-hidden>→</span>
        </span>
        <span className="text-[15px] font-semibold text-gray-900">{phrases.courseComplete}</span>
        <span className="btn-secondary pointer-events-none text-sm">{phrases.review}</span>
      </WordingExample>
    </div>
  )
}

// What the player calls a lesson of this course ("Part 2 of 5") and several
// of them ("Parts", "4 parts"): two words, as no rule makes one from the other.
function LessonLabelField() {
  const settings = useCourseStore((s) => s.course.settings) ?? DEFAULT_COURSE_SETTINGS
  const lessonCount = useCourseStore((s) => s.course.lessons.length)
  const updateSettings = useCourseStore((s) => s.updateSettings)
  const { t } = useT('settings')
  const { lang } = useLang()
  const language = wordingLanguage(settings.playerLanguage, lang)
  const { one: defaultOne, many: defaultMany, suggestions } = COURSE_WORDING[language].lesson
  const one = settings.lessonLabel?.trim() ?? ''
  const many = settings.lessonsLabel?.trim() ?? ''
  const example = !one && !many
  const phrases = wordingFor(language, {
    lesson: one || (example ? suggestions[0][0] : defaultOne),
    lessons: many || (example ? suggestions[0][1] : defaultMany),
  })
  const fillVars = (text = '', n: number) => text.replace('{n}', String(n)).replace('{total}', String(Math.max(n, 5)))
  const field = (id: string, label: string, key: 'lessonLabel' | 'lessonsLabel', placeholder: string) => (
    <label htmlFor={id} className="block">
      <span className="mb-1 block text-xs font-medium text-gray-500">{label}</span>
      <input
        id={id}
        type="text"
        lang={language}
        maxLength={40}
        value={settings[key] ?? ''}
        placeholder={placeholder}
        aria-describedby="settings-lesson-label-help"
        onChange={(e) => updateSettings({ [key]: e.target.value }, key)}
        className={`${inputClass} sm:w-44`}
      />
    </label>
  )

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 block text-sm font-medium text-gray-900">{t('lessonLabel')}</legend>
      <div className="flex flex-wrap items-end gap-2">
        {field('settings-lesson-label', t('lessonLabelOne'), 'lessonLabel', defaultOne)}
        {field('settings-lessons-label', t('lessonLabelMany'), 'lessonsLabel', defaultMany)}
        <WordChips
          language={language}
          className="pb-1"
          options={[['', ''] as [string, string], ...suggestions].map(([a, b]) => ({
            label: a ? `${a} / ${b}` : `${defaultOne} / ${defaultMany}`,
            active: a === one && b === many,
            pick: () => updateSettings({ lessonLabel: a, lessonsLabel: b }),
          }))}
        />
      </div>
      <span id="settings-lesson-label-help" className="mt-1.5 block text-sm text-gray-500">
        {t('lessonLabelHelp', { example: fillVars(COURSE_WORDING[language].lesson.onePhrases.progress, 2).replace('{L}', '…') })}
      </span>
      <WordingExample language={language} word={example ? `${suggestions[0][0]} / ${suggestions[0][1]}` : ''}>
        <span className="text-sm font-medium text-gray-600">{fillVars(phrases.progress, 2)}</span>
        <span className="text-[15px] font-semibold text-gray-900">{phrases.lessonsMenu}</span>
        <span className="text-sm text-gray-600">{fillVars(phrases.lessonsCount, Math.max(lessonCount, 2))}</span>
        <span className="btn-secondary pointer-events-none text-sm">
          {phrases.nextLesson} <span aria-hidden>→</span>
        </span>
      </WordingExample>
    </fieldset>
  )
}

// Ready-made words to pick; the first one is the default (clears the field).
function WordChips({
  language,
  options,
  className = '',
}: {
  language: string
  options: { label: string; active: boolean; pick: () => void }[]
  className?: string
}) {
  const { t } = useT('settings')
  return (
    <div role="group" aria-label={t('courseLabelSuggest')} lang={language} className={`flex flex-wrap gap-1.5 ${className}`}>
      {options.map(({ label, active, pick }) => (
        <button
          key={label}
          type="button"
          aria-pressed={active}
          onClick={pick}
          className={`rounded-full border px-3 py-1.5 text-sm transition ${
            active
              ? 'border-brand bg-brand-light font-medium text-brand-dark'
              : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

// The phrases the learner will read; `word` set = an example for an empty field.
function WordingExample({ language, word, children }: { language: string; word: string; children: ReactNode }) {
  const { t } = useT('settings')
  return (
    <div className="mt-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5">
      <p className="text-xs font-medium text-gray-500">
        {word ? t('courseLabelExample', { word }) : t('courseLabelPreview')}
      </p>
      <div lang={language} className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
        {children}
      </div>
    </div>
  )
}

function CompletionPanel() {
  const course = useCourseStore((s) => s.course)
  const updateSettings = useCourseStore((s) => s.updateSettings)
  const { t } = useT('settings')
  const settings = course.settings ?? DEFAULT_COURSE_SETTINGS
  const hasQuiz = course.lessons.some((l) => l.blocks.some(isScoredBlock))

  const setScore = (v: number) =>
    updateSettings({ passingScore: Math.max(0, Math.min(100, Math.round(v) || 0)) }, 'passing-score')

  return (
    <Panel intro={t('completionIntro')}>
      <Group label={t('completionLabel')} radio>
        <RadioCards<CompletionRule>
          name="settings-completion"
          value={settings.completion}
          onChange={(completion) => updateSettings({ completion })}
          options={[
            ['view', t('completionView'), t('completionViewHelp')],
            ['quiz', t('completionQuiz'), t('completionQuizHelp')],
          ]}
        />
      </Group>

      <Toggle
        checked={settings.scored}
        onChange={(scored) => updateSettings({ scored })}
        label={t('scoredLabel')}
        help={t('scoredHelp')}
      />

      {settings.scored && (
        <Group label={t('passingScore')} help={t('passingScoreHelp')}>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={settings.passingScore}
              aria-label={t('passingScore')}
              onChange={(e) => setScore(Number(e.target.value))}
              className="h-2 min-w-0 flex-1 cursor-pointer accent-brand"
            />
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={0}
                max={100}
                value={settings.passingScore}
                aria-label={t('passingScore')}
                onChange={(e) => setScore(Number(e.target.value))}
                className={`${inputClass} w-20 text-center tabular-nums`}
              />
              <span className="text-sm text-gray-500">%</span>
            </div>
          </div>
          {!hasQuiz && (
            <p className="mt-3 rounded-lg bg-amber-50 px-3.5 py-2.5 text-sm text-amber-700">
              {t('noQuizNote')}
            </p>
          )}
        </Group>
      )}
    </Panel>
  )
}

// ── Building blocks ─────────────────────────────────────────────────────────

// user-instructions.md: the author's notes for AI assistants (see
// lib/userInstructions). Written to the project a moment after typing stops.
function AiPanel() {
  const { t } = useT('settings')
  const [text, setText] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const pending = useRef<string | null>(null)

  useEffect(() => {
    void readUserInstructions().then(setText)
    // Closing the dialog right after typing still saves.
    return () => {
      clearTimeout(timer.current)
      if (pending.current !== null) void writeUserInstructions(pending.current)
    }
  }, [])

  function change(next: string) {
    setText(next)
    pending.current = next
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      pending.current = null
      void writeUserInstructions(next)
    }, 600)
  }

  return (
    <Panel intro={t('aiIntro')}>
      <Field label={t('aiLabel')} htmlFor="settings-ai" help={t('aiHelp')}>
        <textarea
          id="settings-ai"
          value={text ?? ''}
          disabled={text === null}
          onChange={(e) => change(e.target.value)}
          rows={18}
          spellCheck
          className={`${inputClass} resize-y font-mono text-[13px] leading-relaxed`}
        />
      </Field>
      <p className="text-sm text-gray-500">{t('aiComments')}</p>
    </Panel>
  )
}

function Panel({ intro, children }: { intro: string; children: ReactNode }) {
  return (
    <div className="space-y-7">
      <p className="text-sm text-gray-500">{intro}</p>
      {children}
    </div>
  )
}

function Help({ children }: { children: ReactNode }) {
  return <span className="mt-1.5 block text-sm text-gray-500">{children}</span>
}

// A single labelled control.
function Field({
  label,
  htmlFor,
  help,
  children,
}: {
  label: string
  htmlFor: string
  help?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-gray-900">
        {label}
      </label>
      {children}
      {help && <Help>{help}</Help>}
    </div>
  )
}

// A labelled group of controls (radiogroup when `radio`).
function Group({
  label,
  help,
  radio,
  children,
}: {
  label: string
  help?: string
  radio?: boolean
  children: ReactNode
}) {
  return (
    <fieldset role={radio ? 'radiogroup' : undefined} className="min-w-0">
      <legend className="mb-2 block text-sm font-medium text-gray-900">{label}</legend>
      {children}
      {help && <Help>{help}</Help>}
    </fieldset>
  )
}

function RadioDot({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
        checked ? 'border-brand' : 'border-gray-300'
      }`}
    >
      {checked && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}
    </span>
  )
}

function RadioCards<V extends string>({
  name,
  value,
  onChange,
  options,
}: {
  name: string
  value: V
  onChange: (v: V) => void
  options: [V, string, string][]
}) {
  return (
    <div className="grid gap-3">
      {options.map(([v, label, help]) => {
        const checked = value === v
        return (
          <label
            key={v}
            className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 px-4 py-3.5 transition focus-within:ring-2 focus-within:ring-brand/40 ${
              checked ? 'border-brand bg-brand/5' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={v}
              checked={checked}
              onChange={() => onChange(v)}
              className="sr-only"
            />
            <span className="mt-0.5">
              <RadioDot checked={checked} />
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] font-medium text-gray-900">{label}</span>
              <span className="mt-0.5 block text-sm text-gray-500">{help}</span>
            </span>
          </label>
        )
      })}
    </div>
  )
}

function Toggle({
  checked,
  onChange,
  label,
  help,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  help: string
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-gray-200 px-4 py-3.5 hover:bg-gray-50">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-gray-900">{label}</span>
        <span className="mt-0.5 block text-sm text-gray-500">{help}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 ${
          checked ? 'bg-brand' : 'bg-gray-300'
        }`}
      >
        <span
          className={`h-5 w-5 rounded-full bg-white shadow transition ${checked ? 'translate-x-5.5' : 'translate-x-0.5'}`}
        />
      </span>
    </label>
  )
}

function TabIcon({ id }: { id: TabId }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-5 w-5',
    'aria-hidden': true,
  }
  switch (id) {
    case 'ai':
      return (
        <svg {...common}>
          <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8Z" />
          <path d="M18.5 14.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8Z" />
          <path d="M5 16v4M3 18h4" />
        </svg>
      )
    case 'general':
      return (
        <svg {...common}>
          <path d="M4 5h16M4 10h16M4 15h10M4 20h6" />
        </svg>
      )
    case 'appearance':
      return (
        <svg {...common}>
          <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z" />
          <circle cx="7.5" cy="11" r="1" />
          <circle cx="10.5" cy="7" r="1" />
          <circle cx="15" cy="7.5" r="1" />
        </svg>
      )
    case 'learner':
      return (
        <svg {...common}>
          <path d="M2 9l10-5 10 5-10 5L2 9Z" />
          <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        </svg>
      )
    case 'completion':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 3 3 5-6" />
        </svg>
      )
  }
}
