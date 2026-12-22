import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useDialog } from '../../hooks/useDialog'
import { useCourseStore, INTRO_ID } from '../../store/courseStore'
import { useT } from '../../i18n/I18nProvider'
import { useCourseWording, useWordingT } from '../../preview/useCourseWording'
import BlockPreview from '../../preview/BlockPreview'
import IntroView from '../../preview/IntroView'
import A11yMenu from '../../preview/A11yMenu'
import { A11yContext, a11yClasses, useA11yPrefs } from '../../preview/a11y'
import { PreviewAuthorTools, PreviewDone, PreviewProgress } from '../../preview/progress'
import { BLOCK_REGISTRY } from '../../blocks/registry'
import { useBlockWrapper } from '../../blocks/useBlockWrapper'
import { courseTextSpacingClass } from '../../blocks/styleClasses'
import { usePageWidthVar } from '../../hooks/usePageWidthVar'
import { themeStyle } from '../../theme/customTheme'
import { CONTENT_WIDTH_PX, DEFAULT_CONTENT_WIDTH, lessonHeaderClass, lessonHeaderStyle, lessonNumberShown, isRequiredBlock, isScoredBlock, isTaskBlock, type BlockAnimation, type Block } from '../../types/course'
import { useReviewStore } from '../../store/reviewStore'
import ReviewPanel from '../review/ReviewPanel'
import { CommentIcon, useOpenComments } from '../review/reviewUi'
import { isPageBreak, pageOfBlock, splitPages } from '../../lib/lessonPages'
import { lessonKicker, lessonNumber } from '../../lib/units'
import GroupedLessons from '../../preview/GroupedLessons'
import { DeviceStage, DeviceSwitcher, usePreviewDevice } from './DeviceFrame'

// Full-screen, learner-facing preview of the course with lesson navigation.
// Mirrors the SCORM player: optional cover page, lesson menu with progress,
// block entrance animations, lesson transitions and a "next lesson" card.
// Comments can be left here too: the comments panel opens beside the course
// and every block gets a Comment button.
export default function PreviewOverlay() {
  const course = useCourseStore((s) => s.course)
  const activeLessonId = useCourseStore((s) => s.activeLessonId)
  const setPreviewOpen = useCourseStore((s) => s.setPreviewOpen)
  // The player's phrases, with the author's own words for the course and its
  // lessons where they are set.
  const t = useWordingT(course, useT('preview').t)
  const td = useWordingT(course, useT('design').t)
  const ta = useWordingT(course, useT('a11y').t)
  const { t: tr } = useT('review')
  const wording = useCourseWording(course)
  const commenting = useReviewStore((s) => s.panelOpen)
  const setCommenting = useReviewStore((s) => s.setPanelOpen)
  const openComments = useOpenComments()
  // The block last commented on or shown from the panel (outlined).
  const [commentBlock, setCommentBlock] = useState<string | null>(null)
  const { prefs, reduceMotion, update: updatePrefs } = useA11yPrefs()
  const settings = course.settings
  const contentLanguage = settings?.contentLanguage?.trim() || undefined
  const showProgress = settings?.showProgress !== false
  const finishMessage = settings?.finishMessage?.trim() ?? ''
  const contentWidth = CONTENT_WIDTH_PX[settings?.contentWidth ?? DEFAULT_CONTENT_WIDTH]
  const blockAnimation: BlockAnimation = reduceMotion ? 'none' : settings?.blockAnimation ?? 'fade'
  const transition = reduceMotion ? 'none' : settings?.lessonTransition ?? 'fade'
  const typography = settings?.typography ?? 'modern'
  const lessonHeader = lessonHeaderStyle(settings)
  const introEnabled = !!course.intro?.enabled

  const startIndex = Math.max(
    0,
    course.lessons.findIndex((l) => l.id === activeLessonId),
  )
  const [index, setIndex] = useState(startIndex)
  // Page within the lesson (Continue blocks set to start a new page).
  const [page, setPage] = useState(0)
  const [onIntro, setOnIntro] = useState(introEnabled && activeLessonId === INTRO_ID)
  const [finished, setFinished] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [visited, setVisited] = useState<Record<number, boolean>>({})
  // Linear navigation: lessons up to this one are open. The author may start
  // the preview at any lesson (or jump to one from a comment); the ones before
  // it count as passed, as they would be for a learner who got there.
  const [openUpTo, setOpenUpTo] = useState(startIndex)
  // Direction of the last lesson change, for the slide transition.
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  // Clicked `continue` gates: blockId → true. Kept for the whole preview, like
  // the player remembers them (content past a passed gate stays open).
  const [continued, setContinued] = useState<Record<string, boolean>>({})
  // Finished tasks (answered quizzes, reflections, watched required videos;
  // a quiz that requires the right answers once it is solved), for restricted
  // gates and leaving a lesson; kept like `continued`.
  const [done, setDone] = useState<Record<string, boolean>>({})
  const markDone = useCallback((id: string) => setDone((d) => (d[id] ? d : { ...d, [id]: true })), [])
  // First block a Continue just revealed, brought into view after render.
  const [revealed, setRevealed] = useState<string | null>(null)
  const lesson = course.lessons[index]
  const pages = splitPages(lesson?.blocks ?? [])
  // The lesson may have been edited since: stay within its pages.
  const pageIndex = Math.min(page, pages.length - 1)
  const lastPage = pageIndex >= pages.length - 1
  const rootRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement | null>(null)
  const mainRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)
  const [announcement, setAnnouncement] = useState('')
  // Desktop, or the learner view on a phone / tablet screen (DeviceStage).
  // The view remounts when it moves into or out of the device; the preview
  // state lives here, so it carries over.
  const [device, setDevice] = usePreviewDevice()
  const framed = device !== 'desktop'
  // The switcher moves between the learner header and the author bar.
  const refocusSwitcher = useRef(false)
  const pageWidthRef = usePageWidthVar()
  const setBody = useCallback(
    (el: HTMLDivElement | null) => {
      bodyRef.current = el
      pageWidthRef(el)
    },
    [pageWidthRef],
  )

  useEffect(() => {
    if (!onIntro && !finished) setVisited((v) => (v[index] ? v : { ...v, [index]: true }))
  }, [index, onIntro, finished])

  // Start each lesson (and the completion screen) at the top, like the player.
  // Revealing blocks past a passed gate keeps the scroll position. After the
  // first render, also move focus to the new <h1> and announce the lesson so
  // screen-reader and keyboard users land at the start of the new content.
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus({ preventScroll: true })
    const current = course.lessons[index]
    const lessonText = current
      ? ta('lessonAnnounce', { n: index + 1, total: course.lessons.length, title: current.title })
      : ''
    setAnnouncement(
      finished
        ? t('courseComplete')
        : onIntro
          ? course.title
          : pages.length > 1
            ? `${lessonText}. ${td('pageOf', { n: pageIndex + 1, total: pages.length })}`
            : lessonText,
    )
    // Only lesson and page changes should move focus, not edits to the course.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, finished, onIntro, pageIndex])

  // Esc closes the lesson menu first, then the comments, then the preview;
  // focus moves into it (so keys don't land in the editor field underneath)
  // and stays trapped.
  useDialog(
    rootRef,
    () => (menuOpen ? setMenuOpen(false) : commenting ? setCommenting(false) : setPreviewOpen(false)),
    { focusContainer: true },
  )
  const total = course.lessons.length
  const isLast = index >= total - 1 && lastPage
  const progress = total ? Math.round((Object.keys(visited).length / total) * 100) : 0

  // Only the current page's blocks. Hide blocks after a `continue` gate until
  // it is clicked, then drop the gate itself, mirroring the SCORM player. A
  // Continue at the very end is no gate: it leads on; one ending a page opens
  // the next page.
  const { visibleBlocks, gated } = (() => {
    const out: Block[] = []
    const all = lesson?.blocks ?? []
    const blocks = pages[pageIndex] ?? []
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i]
      const at = all.indexOf(b)
      if (isPageBreak(all, at)) {
        out.push(b)
        return { visibleBlocks: out, gated: true }
      }
      const isGate = b.type === 'continue' && at < all.length - 1
      if (isGate && continued[b.id]) continue
      // An unknown type (a hand-edited project.json) renders nothing: no wrapper either.
      if (!(b.type in BLOCK_REGISTRY)) continue
      out.push(b)
      if (isGate) return { visibleBlocks: out, gated: true }
    }
    return { visibleBlocks: out, gated: false }
  })()
  // A Continue button at the very end already leads on; the card would repeat it.
  const lastShown = visibleBlocks[visibleBlocks.length - 1]
  const endsWithContinue = lastShown?.type === 'continue' && !lastShown.data.nextCard

  function goTo(i: number) {
    setDirection(!onIntro && i < index ? 'prev' : 'next')
    setOnIntro(false)
    setFinished(false)
    setMenuOpen(false)
    setIndex(Math.min(total - 1, Math.max(0, i)))
    setPage(0)
  }

  function goPage(p: number) {
    setDirection(p < pageIndex ? 'prev' : 'next')
    setPage(p)
  }

  function goIntro() {
    setDirection('prev')
    setFinished(false)
    setMenuOpen(false)
    setOnIntro(true)
  }

  // Whether the learner may leave this lesson (Next / Finish, the next-lesson
  // card), as in the player: its restricted Continue gates passed and its
  // required blocks done (videos watched, quizzes solved); with linear
  // navigation and the quiz completion rule also every scored block answered.
  // `passed` = the clicked gates.
  function canLeaveLesson(passed: Record<string, boolean> = continued, i: number = index): boolean {
    const quizRule = settings?.navigation === 'linear' && settings?.completion === 'quiz'
    return (course.lessons[i]?.blocks ?? []).every((b) => {
      if (b.type === 'continue' && b.data.mode === 'restricted') return !!passed[b.id]
      if (isRequiredBlock(b)) return !!done[b.id]
      if (quizRule && isScoredBlock(b)) return !!done[b.id]
      return true
    })
  }

  // Linear navigation: a lesson opens from a list only once every lesson
  // before it has been visited and may be left. Mirrors the player's
  // canReachLesson.
  function canReachLesson(i: number): boolean {
    if (settings?.navigation !== 'linear') return true
    for (let k = openUpTo; k < i; k++) {
      if (!visited[k] || !canLeaveLesson(continued, k)) return false
    }
    return true
  }

  // Whether Next may be used here: on a page ending in a page break, that
  // break unlocked and the page's restricted gates passed; else leaving the
  // lesson. Mirrors the player's canAdvanceHere.
  function canAdvanceHere(): boolean {
    if (lastPage) return canLeaveLesson()
    const onPage = pages[pageIndex] ?? []
    const pageBreak = onPage[onPage.length - 1]
    return (
      !continueLocked(pageBreak) &&
      onPage.every((b) => b === pageBreak || b.type !== 'continue' || b.data.mode !== 'restricted' || !!continued[b.id])
    )
  }

  // Next page, else the next lesson (or the end), once the learner may go on.
  function goNext() {
    if (!canAdvanceHere()) return
    if (!lastPage) {
      const pageBreak = pages[pageIndex][pages[pageIndex].length - 1]
      setContinued((c) => ({ ...c, [pageBreak.id]: true }))
      return goPage(pageIndex + 1)
    }
    leaveLesson()
  }

  function leaveLesson() {
    setDirection('next')
    if (index >= total - 1) setFinished(true)
    else goTo(index + 1)
  }

  // Previous page, else the previous lesson's last page (or the cover).
  function goPrev() {
    if (pageIndex > 0) return goPage(pageIndex - 1)
    if (index === 0) {
      if (introEnabled) goIntro()
      return
    }
    setDirection('prev')
    const i = Math.max(0, index - 1)
    setIndex(i)
    setPage(lastReachedPage(i))
  }

  // The last page of lesson `i` the learner has opened (every page break up
  // to it passed): where Previous from the next lesson lands, as in the
  // player, never past a gate that was not passed.
  function lastReachedPage(i: number): number {
    const lessonPages = splitPages(course.lessons[i]?.blocks ?? [])
    let p = 0
    while (p < lessonPages.length - 1 && continued[lessonPages[p][lessonPages[p].length - 1].id]) p++
    return p
  }

  // A restricted Continue stays locked until every task above it on its page
  // is done; a page break also waits for the page's required blocks (like the
  // player).
  function continueLocked(block: Block): boolean {
    if (block.type !== 'continue' || !lesson) return false
    const restricted = block.data.mode === 'restricted'
    if (!restricted && !isPageBreak(lesson.blocks, lesson.blocks.indexOf(block))) return false
    const onPage = pages[pageIndex] ?? []
    const above = onPage.slice(0, onPage.indexOf(block))
    return above.some((b) =>
      (restricted ? isTaskBlock(b) : isRequiredBlock(b)) && !done[b.id],
    )
  }

  function handleContinue(blockId: string) {
    const blocks = lesson?.blocks ?? []
    const at = blocks.findIndex((b) => b.id === blockId)
    if (at < 0) return goNext()
    // At the very end it leads on, once the lesson may be left (the click
    // itself counts as passing it, like in the player).
    if (at === blocks.length - 1) {
      const passed = { ...continued, [blockId]: true }
      setContinued(passed)
      if (canLeaveLesson(passed)) leaveLesson()
      return
    }
    setContinued((c) => ({ ...c, [blockId]: true }))
    if (isPageBreak(blocks, at)) return goPage(pageIndex + 1)
    setRevealed(blocks[at + 1].id)
  }

  // Scroll to the content a Continue revealed and move focus there (the
  // clicked button is gone).
  useEffect(() => {
    if (!revealed) return
    setRevealed(null)
    const el = bodyRef.current?.querySelector<HTMLElement>(`[data-block="${revealed}"]`)
    if (!el) return
    el.tabIndex = -1
    el.focus({ preventScroll: true })
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }, [revealed, reduceMotion])

  // A block chip in the comments panel: go to that page and the block.
  function showBlock(blockId: string, pageId: string) {
    setCommentBlock(blockId)
    if (pageId === INTRO_ID) {
      if (!introEnabled) return
      if (!onIntro) goIntro()
    } else {
      const i = course.lessons.findIndex((l) => l.id === pageId)
      if (i < 0) return
      setOpenUpTo((n) => Math.max(n, i))
      if (onIntro || finished || i !== index) goTo(i)
      // The lesson page that holds the block.
      setPage(pageOfBlock(course.lessons[i].blocks, blockId))
    }
    // The panel covers the page on a phone: get out of the way.
    if (window.matchMedia('(max-width: 767px)').matches) setCommenting(false)
    setRevealed(blockId)
  }
  const comments = commenting ? { activeId: commentBlock, onPick: setCommentBlock } : undefined

  const transitionClass =
    transition === 'none'
      ? ''
      : transition === 'slide'
        ? `lesson-enter-slide-${direction}`
        : 'lesson-enter-fade'
  const screenKey = finished ? 'finished' : onIntro ? 'intro' : `lesson-${index}-${pageIndex}`
  // "Unit 2 · Lesson 1" with units, else "Lesson n of N"; "· Page 2 of 3" on paged lessons.
  const kicker = [
    lessonKicker(course, index, td) ?? t('progress', { n: index + 1, total }),
    pages.length > 1 ? td('pageOf', { n: pageIndex + 1, total: pages.length }) : '',
  ]
    .filter(Boolean)
    .join(' · ')

  const commentsButton = (
    <button
      type="button"
      onClick={() => setCommenting(!commenting)}
      aria-pressed={commenting}
      aria-label={openComments ? `${tr('button')} (${openComments})` : tr('button')}
      title={tr('previewButtonTitle')}
      className={`flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium hover:bg-gray-100 ${
        commenting ? 'bg-gray-100 text-gray-900' : 'text-gray-600'
      }`}
    >
      <CommentIcon className="h-5 w-5" />
      <span className="hidden lg:inline">{tr('button')}</span>
      {openComments > 0 && (
        <span className="rounded-full bg-amber-100 px-1.5 text-xs font-semibold tabular-nums text-amber-900">
          {openComments}
        </span>
      )}
    </button>
  )
  const closeButton = (
    <button
      type="button"
      onClick={() => setPreviewOpen(false)}
      aria-label={t('close')}
      className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
    >
      <span aria-hidden>✕</span>
    </button>
  )
  const switcher = (
    <DeviceSwitcher
      value={device}
      onChange={setDevice}
      refocus={refocusSwitcher}
      className={framed ? 'flex' : 'hidden md:flex'}
    />
  )
  // The preview's own controls, at the right end of the top bar in every
  // mode (same bar height and padding), so the device switch stays put.
  const previewTools = (
    <div className="flex shrink-0 items-center gap-2">
      {switcher}
      {commentsButton}
      {closeButton}
    </div>
  )

  // The learner header and body, in the preview window itself (desktop) or
  // on the device's screen, where the author's controls move to a bar above.
  const header = (
    <header className="relative z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-gray-200/70 bg-white px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={td('lessonsMenu')}
          title={td('lessonsMenu')}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
          </svg>
        </button>
        <span className="truncate font-semibold text-gray-900">{course.title}</span>
        {showProgress && !onIntro && !finished && (
          <>
            <span className="hidden shrink-0 text-sm text-gray-400 sm:inline">
              {t('progress', { n: index + 1, total })}
            </span>
            <span className="shrink-0 text-sm tabular-nums text-gray-400 sm:hidden">
              {index + 1}/{total}
            </span>
          </>
        )}
      </div>
      <div className="flex items-center gap-2">
        <A11yMenu prefs={prefs} reduceMotion={reduceMotion} onChange={updatePrefs} />
        {finished ? (
          <button type="button" onClick={() => setFinished(false)} className="btn-secondary text-sm">
            {t('review')}
          </button>
        ) : onIntro ? null : (
          <>
            {/* On a phone Previous / Next are arrows, so the header keeps
                room for the title and progress (Finish keeps its word). */}
            <button
              type="button"
              onClick={goPrev}
              disabled={index === 0 && pageIndex === 0 && !introEnabled}
              aria-label={t('prev')}
              className="btn-secondary text-sm disabled:opacity-30 max-sm:px-3"
            >
              <span aria-hidden className="sm:hidden">←</span>
              <span aria-hidden className="max-sm:hidden">{t('prev')}</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canAdvanceHere()}
              aria-label={isLast ? t('finish') : t('next')}
              className={`${isLast ? 'btn-primary' : 'btn-secondary max-sm:px-3'} text-sm disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {isLast ? (
                t('finish')
              ) : (
                <>
                  <span aria-hidden className="sm:hidden">→</span>
                  <span aria-hidden className="max-sm:hidden">{t('next')}</span>
                </>
              )}
            </button>
          </>
        )}
        {!framed && (
          <>
            <span aria-hidden className="mx-1 hidden h-6 w-px bg-gray-200 md:block" />
            {previewTools}
          </>
        )}
      </div>
      {showProgress && (
        <div
          className="absolute inset-x-0 bottom-0 h-0.5 bg-gray-100"
          role="progressbar"
          aria-label={td('progressPct', { n: progress })}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full bg-brand transition-[width] duration-500" style={{ width: `${progress}%` }} />
        </div>
      )}
    </header>
  )

  const body = (
    <>
      {menuOpen && (
        <LessonMenu
          course={course}
          index={onIntro || finished ? -1 : index}
          onIntro={onIntro}
          visited={visited}
          progress={progress}
          onClose={() => setMenuOpen(false)}
          onPick={goTo}
          canOpen={canReachLesson}
          onPickIntro={introEnabled ? goIntro : undefined}
        />
      )}
      <div
        ref={setBody}
        className="flex-1 overflow-y-auto overflow-x-hidden bg-[#fafafb]"
        style={{ '--col-w': `${contentWidth}px` } as React.CSSProperties}
      >
        <main
          ref={mainRef}
          id="scormly-preview-content"
          tabIndex={-1}
          lang={contentLanguage}
          className={`a11y-content typo-${typography} ${courseTextSpacingClass(settings)} mx-auto px-4 py-8 outline-none sm:px-6 sm:py-14`}
          style={{ maxWidth: contentWidth + 48 }}
        >
          <A11yContext.Provider value={{ captions: prefs.captions }}>
          <PreviewProgress.Provider value={markDone}>
          <PreviewDone.Provider value={onIntro ? null : done}>
          <PreviewAuthorTools.Provider value>
            <div key={screenKey} className={transitionClass}>
              {finished ? (
                <div className="py-10 text-center">
                  <div
                    aria-hidden
                    className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-dark text-4xl text-white shadow-lg shadow-brand/30"
                  >
                    ✓
                  </div>
                  <h1
                    ref={headingRef}
                    tabIndex={-1}
                    className="text-3xl font-bold tracking-tight text-gray-900 outline-none"
                  >
                    {t('courseComplete')}
                  </h1>
                  <p className="mx-auto mt-3 max-w-md whitespace-pre-line text-gray-500">
                    {finishMessage || wording('courseCompleteShort') || t('courseCompleteText')}
                  </p>
                </div>
              ) : onIntro ? (
                <IntroView
                  course={course}
                  headingRef={headingRef}
                  onStart={() => goTo(0)}
                  onOpenLesson={goTo}
                  canOpenLesson={canReachLesson}
                >
                  {course.intro?.blocks?.length
                    ? course.intro.blocks.map((block) => (
                        <Reveal key={block.id} block={block} animation={blockAnimation} comments={comments}>
                          <BlockPreview block={block} currentLessonId={INTRO_ID} onNavigate={goTo} canOpenLesson={canReachLesson} />
                        </Reveal>
                      ))
                    : null}
                </IntroView>
              ) : lesson ? (
                <>
                  <header
                    // A page-wide background starts at the top of the page (over main's padding).
                    className={`${lessonHeaderClass(settings)} mb-10 ${
                      lessonHeader === 'band' || lessonHeader === 'tint' ? '-mt-8 sm:-mt-14' : ''
                    }`}
                  >
                    {lessonNumberShown(settings) && (
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark">
                        {kicker}
                      </p>
                    )}
                    <h1
                      ref={headingRef}
                      tabIndex={-1}
                      className="text-4xl font-bold tracking-tight text-gray-900 outline-none"
                    >
                      {lesson.title}
                    </h1>
                  </header>
                  {lesson.blocks.length === 0 ? (
                    <p className="text-gray-400">{t('empty')}</p>
                  ) : (
                    <div className="space-y-7">
                      {visibleBlocks.map((block) => (
                        <Reveal key={block.id} block={block} animation={blockAnimation} comments={comments}>
                          <BlockPreview
                            block={block}
                            currentLessonId={lesson.id}
                            onNavigate={goTo}
                            canOpenLesson={canReachLesson}
                            onContinue={handleContinue}
                            continueLocked={continueLocked(block)}
                          />
                        </Reveal>
                      ))}
                    </div>
                  )}
                  {!gated && !endsWithContinue && (
                    <NextCard
                      label={isLast ? t('finish') : td('nextLesson')}
                      title={isLast ? '' : course.lessons[index + 1]?.title ?? ''}
                      disabled={!canLeaveLesson()}
                      onClick={goNext}
                    />
                  )}
                </>
              ) : null}
            </div>
          </PreviewAuthorTools.Provider>
          </PreviewDone.Provider>
          </PreviewProgress.Provider>
          </A11yContext.Provider>
        </main>
      </div>
    </>
  )

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={course.title}
      tabIndex={-1}
      data-theme={course.theme}
      style={themeStyle(course)}
      className={`fixed inset-0 z-50 flex flex-col bg-white outline-none ${a11yClasses(prefs, reduceMotion)}`}
    >
      <a
        href="#scormly-preview-content"
        onClick={(e) => {
          // Hash links would change the app route; move focus directly.
          e.preventDefault()
          mainRef.current?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-30 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-gray-900 focus:shadow-lg"
      >
        {ta('skip')}
      </a>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
      {framed ? (
        <div className="relative z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-3 sm:px-4">
          <span className="min-w-0 truncate text-sm text-gray-500">{course.title}</span>
          {previewTools}
        </div>
      ) : (
        header
      )}
      {/* The comments panel keeps its place (and its draft) across devices. */}
      <div className="relative flex min-h-0 flex-1">
        {framed ? (
          <DeviceStage device={device} title={course.title}>
            {/* Theme and a11y rules need an ancestor in the frame's document. */}
            <div
              data-theme={course.theme}
              style={themeStyle(course)}
              className={`flex h-full flex-col bg-white ${a11yClasses(prefs, reduceMotion)}`}
            >
              {header}
              <div className="relative flex min-h-0 flex-1">{body}</div>
            </div>
          </DeviceStage>
        ) : (
          body
        )}
        <ReviewPanel
          preview={{ pageId: onIntro ? INTRO_ID : (lesson?.id ?? null), blockId: commentBlock, showBlock }}
        />
      </div>
    </div>
  )
}

// Block wrapper: panel styling + entrance animation when scrolled into view.
// Blocks entering together are staggered slightly.
let lastReveal = 0
let revealStep = 0

// Neighbours with one of these backgrounds read as one panel (blocks.css);
// such a panel comes in as a whole, with its first block, so no seam opens
// between its parts while they move (the player does the same).
const PANEL_BGS = new Set(['muted', 'soft', 'accent', 'gradient', 'dark'])
function joinsPrev(el: Element): boolean {
  const bg = el.getAttribute('data-bg')
  const prev = el.previousElementSibling
  return !!bg && PANEL_BGS.has(bg) && !!prev && prev.classList.contains('blk') && prev.getAttribute('data-bg') === bg
}
// The first block of el's panel still waiting to come in: one shown already
// (before a passed Continue, say) doesn't hold the rest back.
function panelHead(el: Element): Element {
  let head = el
  while (joinsPrev(head)) {
    const prev = head.previousElementSibling!
    if (!/\banim-/.test(prev.className) || prev.classList.contains('is-in')) break
    head = prev
  }
  return head
}
interface RevealComments {
  /** The block outlined as the one being commented on. */
  activeId: string | null
  onPick: (blockId: string) => void
}

function Reveal({
  block,
  animation,
  comments,
  children,
}: {
  block: Block
  animation: BlockAnimation
  /** Set while commenting: the block gets its comments and a Comment button. */
  comments?: RevealComments
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(animation === 'none')

  useEffect(() => {
    const el = ref.current
    // The block's own window: on a device screen it is the frame's.
    const IO = el?.ownerDocument.defaultView?.IntersectionObserver
    if (!el || shown || !IO) {
      setShown(true)
      return
    }
    // The rest of a panel waits for its first block and takes its delay (its
    // observer fires first: it was made first).
    const head = panelHead(el)
    const io = new IO(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        if (head === el) {
          const now = performance.now()
          revealStep = now - lastReveal < 120 ? revealStep + 1 : 0
          lastReveal = now
        }
        el.style.animationDelay = `${Math.min(revealStep, 5) * 80}ms`
        setShown(true)
        io.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(head)
    return () => io.disconnect()
  }, [shown])

  const wrapper = useBlockWrapper(block.settings)
  const anim = animation === 'none' ? '' : ` anim-${animation}${shown ? ' is-in' : ''}`
  const commentable = comments ? ` pv-commentable${comments.activeId === block.id ? ' pv-comment-active' : ''}` : ''
  return (
    <div ref={ref} {...wrapper} data-block={block.id} className={`${wrapper.className}${anim}${commentable} outline-none`}>
      {children}
      {comments && <BlockComments blockId={block.id} onPick={comments.onPick} />}
    </div>
  )
}

// A block's open comments and its Comment button (shown on hover / focus, see
// .pv-comment-add), on the block's top edge so they don't cover its content.
// Slate, not gray, text: blocks on dark backgrounds turn gray text white.
function BlockComments({ blockId, onPick }: { blockId: string; onPick: (blockId: string) => void }) {
  const { t } = useT('review')
  const n = useReviewStore((s) => s.threads.filter((th) => th.blockId === blockId && !th.resolved).length)
  const { startComment, showBlockThreads } = useReviewStore.getState()
  return (
    <div className="absolute -top-3.5 right-3 z-10 flex items-center gap-1.5">
      {n > 0 && (
        <button
          type="button"
          onClick={() => {
            onPick(blockId)
            showBlockThreads(blockId)
          }}
          title={t('badge', { n })}
          aria-label={t('badge', { n })}
          className="flex h-7 items-center gap-1 rounded-full bg-amber-100 px-2 text-xs font-semibold tabular-nums text-amber-900 shadow-sm ring-1 ring-amber-300 hover:bg-amber-200"
        >
          <CommentIcon className="h-3.5 w-3.5" />
          {n}
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          onPick(blockId)
          startComment(blockId)
        }}
        className="pv-comment-add flex h-7 items-center gap-1 rounded-full bg-white px-2.5 text-xs font-semibold text-slate-700 shadow-md ring-1 ring-slate-200 hover:text-slate-900 hover:ring-brand/50"
      >
        <CommentIcon className="h-3.5 w-3.5" />
        {t('addComment')}
      </button>
    </div>
  )
}

function NextCard({
  label,
  title,
  disabled,
  onClick,
}: {
  label: string
  title: string
  /** The lesson can't be left yet (gates, required videos, quiz rule). */
  disabled?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group mt-16 flex w-full items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-6 py-5 text-left shadow-sm transition enabled:hover:-translate-y-0.5 enabled:hover:border-brand/40 enabled:hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark">{label}</span>
        {title && <span className="mt-1 block truncate text-lg font-semibold text-gray-900">{title}</span>}
      </span>
      <span
        aria-hidden
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white transition group-enabled:group-hover:translate-x-1"
      >
        →
      </span>
    </button>
  )
}

function LessonMenu({
  course,
  index,
  onIntro,
  visited,
  progress,
  onClose,
  onPick,
  canOpen,
  onPickIntro,
}: {
  course: ReturnType<typeof useCourseStore.getState>['course']
  index: number
  onIntro: boolean
  visited: Record<number, boolean>
  progress: number
  onClose: () => void
  onPick: (i: number) => void
  /** Linear navigation: lessons not reached yet are listed but locked. */
  canOpen: (i: number) => boolean
  onPickIntro?: () => void
}) {
  const t = useWordingT(course, useT('design').t)
  return (
    <>
      {/* No backdrop blur: it is redrawn on every frame of the drawer (and of a
          playing video under it), which made the menu stutter. */}
      <div className="absolute inset-0 z-10 bg-gray-900/35" onClick={onClose} aria-hidden />
      <nav
        aria-label={t('lessonsMenu')}
        className="drawer-in absolute inset-y-0 left-0 z-10 flex w-80 max-w-[85vw] flex-col border-r border-gray-200 bg-white shadow-2xl"
      >
        <div className="border-b border-gray-100 px-5 py-4">
          <p className="truncate font-semibold text-gray-900">{course.title}</p>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
              <div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-xs font-medium tabular-nums text-gray-500">{t('progressPct', { n: progress })}</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {onPickIntro && (
            <MenuRow active={onIntro} done={false} num="•" title={t('courseHome')} onClick={onPickIntro} />
          )}
          <GroupedLessons course={course} headClassName="px-3 pb-1.5 pt-4">
            {({ lesson: l, index: i }) => (
              <li key={l.id}>
                <MenuRow
                  active={i === index}
                  done={!!visited[i] && i !== index}
                  num={lessonNumber(course, i)}
                  title={l.title}
                  locked={!canOpen(i)}
                  onClick={() => onPick(i)}
                />
              </li>
            )}
          </GroupedLessons>
        </div>
      </nav>
    </>
  )
}

function MenuRow({
  active,
  done,
  num,
  title,
  locked,
  onClick,
}: {
  active: boolean
  done: boolean
  num: string
  title: string
  locked?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      disabled={locked}
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition disabled:cursor-not-allowed disabled:opacity-45 ${
        active ? 'bg-brand/10 font-semibold text-brand-dark' : 'text-gray-700 enabled:hover:bg-gray-50'
      }`}
    >
      <span
        aria-hidden
        className={`flex h-6 min-w-6 px-1 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
          done ? 'bg-emerald-500 text-white' : active ? 'bg-brand text-white' : 'bg-gray-100 text-gray-500'
        }`}
      >
        {done ? '✓' : num}
      </span>
      <span className="min-w-0 flex-1 truncate">{title}</span>
    </button>
  )
}
