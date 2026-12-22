import type { ReactNode } from 'react'
import type { Course } from '../types/course'
import { DEFAULT_INTRO } from '../types/course'
import { useAssetUrl } from '../hooks/useAssetUrl'
import { useT } from '../i18n/I18nProvider'
import { useWordingT } from './useCourseWording'
import GroupedLessons from './GroupedLessons'
import { coverNumber } from '../lib/units'

// Learner-facing course cover page (Course.intro). Mirrors renderIntro() in the
// SCORM player; the editor's IntroEditor uses the same sc-intro-* markup.
// `children` renders the intro's blocks under the title section.
export default function IntroView({
  course,
  onStart,
  onOpenLesson,
  canOpenLesson,
  headingRef,
  children,
}: {
  course: Course
  onStart: () => void
  onOpenLesson: (index: number) => void
  /** Linear navigation: whether a lesson is open yet (default: all are). */
  canOpenLesson?: (index: number) => boolean
  headingRef?: React.Ref<HTMLHeadingElement>
  children?: ReactNode
}) {
  const t = useWordingT(course, useT('design').t)
  const intro = { ...DEFAULT_INTRO, ...course.intro }
  const image = intro.layout === 'minimal' ? '' : course.coverImage ?? ''
  const url = useAssetUrl(image)
  const lessons = course.lessons
  const atEnd = intro.startPosition === 'bottom'
  const startLabel = intro.buttonLabel?.trim() || t('startCourse')
  // Goes with the lesson list: turned off, the count is not shown either.
  const count = intro.showOutline !== false ? t('lessonsCount', { n: lessons.length }) : ''

  return (
    <div className="sc-intro-wrap">
      <section className={`sc-intro sc-intro-${intro.layout}${image ? '' : ' no-image'}`}>
        {image && (
          <div className="sc-intro-media">
            <img src={url || undefined} alt="" />
          </div>
        )}
        <div className="sc-intro-content">
          {intro.eyebrow && <p className="sc-intro-eyebrow">{intro.eyebrow}</p>}
          <h1 ref={headingRef} tabIndex={-1} className="sc-intro-title outline-none">
            {course.title}
          </h1>
          {course.description && <p className="sc-intro-text">{course.description}</p>}
          {!atEnd && (
            <div className="sc-intro-actions">
              <button type="button" className="btn-primary sc-intro-start" onClick={onStart}>
                {startLabel}
                <span aria-hidden> →</span>
              </button>
              {count && <span className="sc-intro-meta">{count}</span>}
            </div>
          )}
        </div>
      </section>
      {children && <div className="sc-intro-blocks space-y-7">{children}</div>}
      {atEnd && (
        <button type="button" className="btn-primary sc-intro-start sc-intro-bar" onClick={onStart}>
          <span className="sc-intro-bar-text">
            <span className="sc-intro-bar-title">{startLabel}</span>
            {count && <span className="sc-intro-bar-meta"> {count}</span>}
          </span>
          <span className="sc-intro-bar-arrow" aria-hidden>→</span>
        </button>
      )}
      {intro.showOutline !== false && lessons.length > 0 && (
        <nav className="sc-intro-outline" aria-label={t('lessons')}>
          <GroupedLessons course={course}>
            {({ lesson: l, index: i }) => (
              <li key={l.id}>
                <button type="button" disabled={canOpenLesson && !canOpenLesson(i)} onClick={() => onOpenLesson(i)}>
                  <span className="sc-intro-num">{coverNumber(course, i)}</span>
                  <span className="sc-intro-ltitle">{l.title}</span>
                  <span className="sc-intro-arrow" aria-hidden>→</span>
                </button>
              </li>
            )}
          </GroupedLessons>
        </nav>
      )}
    </div>
  )
}
