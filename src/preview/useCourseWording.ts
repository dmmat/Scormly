import { useMemo } from 'react'
import { useLang } from '../i18n/I18nProvider'
import type { Course } from '../types/course'
import { courseLabel, wordingFor, wordingLanguage, type WordingKey } from '../lib/courseWording'

/**
 * The phrases of a course the author calls something else ("Start lesson"),
 * as the player will show them; undefined for a key means the usual text.
 */
export function useCourseWording(course: Pick<Course, 'settings'>): (key: WordingKey) => string | undefined {
  const { lang } = useLang()
  const word = courseLabel(course)
  const language = wordingLanguage(course.settings?.playerLanguage, lang)
  return useMemo(() => {
    const phrases = word ? wordingFor(language, word) : {}
    return (key: WordingKey) => phrases[key]
  }, [word, language])
}
