// What the player calls a renamed course (src/lib/courseWording.ts).

import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { PLAYER_LANGUAGES, type Course } from '../src/types/course'
import { COURSE_WORDING, courseLabel, playerWording, wordingFor, wordingLanguage } from '../src/lib/courseWording'
import { playerCourse } from '../src/export/packageCommon'

function playerStrings(): Record<string, Record<string, string>> {
  const src = readFileSync('public/scorm-player/player.js', 'utf8')
  const m = src.match(/var T = (\{[\s\S]*?\n {2}\});\n/)
  if (!m) throw new Error('T table not found in player.js')
  return new Function(`return ${m[1]}`)()
}

const placeholders = (s: string) => (s.match(/\{[a-z]+\}/g) ?? []).filter((p) => p !== '{c}').sort()
const withLabel = (courseLabel?: string) => ({ settings: { courseLabel } }) as unknown as Course

describe('course wording', () => {
  const T = playerStrings()

  test('covers every player language', () => {
    expect(Object.keys(COURSE_WORDING).sort()).toEqual([...PLAYER_LANGUAGES].sort())
  })

  test.each(PLAYER_LANGUAGES)('%s: phrases replace player strings and keep their placeholders', (lang) => {
    const { phrases, suggestions, course } = COURSE_WORDING[lang]
    expect(course).toBeTruthy()
    expect(suggestions.length).toBeGreaterThan(0)
    // The settings show these three as the example.
    for (const key of ['startCourse', 'courseComplete', 'review'] as const) expect(phrases[key], key).toBeTruthy()
    for (const [key, phrase] of Object.entries(phrases)) {
      if (key === 'courseCompleteShort') continue
      expect(T[lang][key], `${lang}.${key} is a player string`).toBeTruthy()
      expect(placeholders(phrase), `${lang}.${key}`).toEqual(placeholders(T[lang][key]))
    }
    // Every language's default text for these names the course.
    for (const key of [
      'startCourse', 'continueCourse', 'exitCourse', 'courseComplete', 'courseCompleteText',
      'courseCompleteShort', 'courseIncomplete', 'courseIncompleteText', 'review', 'courseHome',
    ] as const) {
      expect(phrases[key], `${lang}.${key}`).toBeTruthy()
    }
  })

  test('the word goes in as typed, capitalised at the start', () => {
    const en = wordingFor('en', 'lesson')
    expect(en.startCourse).toBe('Start lesson')
    expect(en.courseComplete).toBe('Lesson complete')
    expect(en.review).toBe('Review the lesson')
    expect(wordingFor('uk', 'тему').courseComplete).toBe('Тему завершено')
    expect(wordingFor('fr', 'la leçon').startCourse).toBe('Commencer la leçon')
    expect(wordingFor('de', 'Lektion').startCourse).toBe('Lektion starten')
  })

  test('an empty or blank word means a course', () => {
    expect(courseLabel(withLabel('  '))).toBe('')
    expect(playerWording(withLabel())).toBeUndefined()
    expect(playerCourse(withLabel(''))).not.toHaveProperty('courseWording')
  })

  test('an export carries the phrases of every player language', () => {
    const out = playerCourse(withLabel(' module ')) as Course & { courseWording: Record<string, Record<string, string>> }
    expect(Object.keys(out.courseWording).sort()).toEqual([...PLAYER_LANGUAGES].sort())
    expect(out.courseWording.en.startCourse).toBe('Start module')
    expect(out.courseWording.en).not.toHaveProperty('courseCompleteShort')
  })

  test('the editor shows the fixed player language, else its own', () => {
    expect(wordingLanguage('it', 'uk')).toBe('it')
    expect(wordingLanguage('auto', 'uk')).toBe('uk')
    expect(wordingLanguage(undefined, 'de')).toBe('de')
  })
})
