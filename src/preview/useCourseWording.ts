import { useMemo } from 'react'
import { useLang, type TFunction } from '../i18n/I18nProvider'
import type { Course } from '../types/course'
import { wordingFor, wordingLanguage, wordingWords, type WordingKey } from '../lib/courseWording'

/**
 * The phrases of a course whose author renamed it or its lessons ("Start
 * lesson", "Part 2 of 5"), as the player will show them; undefined for a key
 * means the usual text.
 */
export function useCourseWording(course: Pick<Course, 'settings'>): (key: WordingKey) => string | undefined {
  const { lang } = useLang()
  const { course: c, lesson, lessons } = wordingWords(course)
  const language = wordingLanguage(course.settings?.playerLanguage, lang)
  return useMemo(() => {
    const phrases = wordingFor(language, { course: c, lesson, lessons })
    return (key: WordingKey) => phrases[key]
  }, [c, lesson, lessons, language])
}

/** `t` that prefers the renamed phrases (same keys as the player's strings). */
export function useWordingT(course: Pick<Course, 'settings'>, t: TFunction): TFunction {
  const wording = useCourseWording(course)
  return useMemo(
    () => (key, vars) => {
      let s = wording(key as WordingKey)
      if (s === undefined) return t(key, vars)
      for (const [k, v] of Object.entries(vars ?? {})) s = s.split(`{${k}}`).join(String(v))
      return s
    },
    [wording, t],
  )
}
