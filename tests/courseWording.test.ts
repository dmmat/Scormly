// What the player calls a renamed course (src/lib/courseWording.ts).

import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { PLAYER_LANGUAGES, type Course } from '../src/types/course'
import { COURSE_WORDING, playerWording, wordingFor, wordingLanguage, wordingWords } from '../src/lib/courseWording'
import { playerCourse } from '../src/export/packageCommon'

function playerStrings(): Record<string, Record<string, string>> {
  const src = readFileSync('public/scorm-player/player.js', 'utf8')
  const m = src.match(/var T = (\{[\s\S]*?\n {2}\});\n/)
  if (!m) throw new Error('T table not found in player.js')
  return new Function(`return ${m[1]}`)()
}

const placeholders = (s: string) => (s.match(/\{[a-z]+\}/g) ?? []).filter((p) => !['{c}', '{l}', '{ls}'].includes(p)).sort()
const withLabel = (courseLabel?: string, more = {}) => ({ settings: { courseLabel, ...more } }) as unknown as Course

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
    const en = wordingFor('en', { course: 'lesson' })
    expect(en.startCourse).toBe('Start lesson')
    expect(en.courseComplete).toBe('Lesson complete')
    expect(en.review).toBe('Review the lesson')
    expect(wordingFor('uk', { course: 'тему' }).courseComplete).toBe('Тему завершено')
    expect(wordingFor('fr', { course: 'la leçon' }).startCourse).toBe('Commencer la leçon')
    expect(wordingFor('de', { course: 'Lektion' }).startCourse).toBe('Lektion starten')
  })

  test.each(PLAYER_LANGUAGES)('%s: lesson phrases replace player strings and keep their placeholders', (lang) => {
    const { one, many, suggestions, onePhrases, manyPhrases } = COURSE_WORDING[lang].lesson
    expect(one && many).toBeTruthy()
    expect(suggestions.length).toBeGreaterThan(0)
    for (const [key, phrase] of Object.entries({ ...onePhrases, ...manyPhrases })) {
      expect(T[lang][key], `${lang}.${key} is a player string`).toBeTruthy()
      expect(placeholders(phrase), `${lang}.${key}`).toEqual(placeholders(T[lang][key]))
    }
    // One word never needs the other.
    for (const phrase of Object.values(onePhrases)) expect(phrase).not.toMatch(/\{ls\}/i)
    for (const phrase of Object.values(manyPhrases)) expect(phrase).not.toMatch(/\{l\}/i)
  })

  test('lessons are renamed on their own: one word, several, or both', () => {
    expect(wordingFor('en', { lesson: 'part' })).toMatchObject({ progress: 'Part {n} of {total}', nextLesson: 'Next part' })
    expect(wordingFor('en', { lesson: 'part' })).not.toHaveProperty('lessonsMenu')
    expect(wordingFor('en', { lesson: 'part' })).not.toHaveProperty('startCourse')
    expect(wordingFor('uk', { lessons: 'частини' })).toMatchObject({ lessonsMenu: 'Частини', lessonsCount: 'Частини: {n}' })
    const out = playerCourse(withLabel('', { lessonLabel: 'part', lessonsLabel: 'parts' })) as Course & {
      courseWording: Record<string, Record<string, string>>
    }
    expect(out.courseWording.en.lessonsCount).toBe('{n} parts')
    expect(out.courseWording.fr.unitLesson).toBe('{unit} {u} · Part {n}')
  })

  test('an empty or blank word means a course', () => {
    expect(wordingWords(withLabel('  ')).course).toBe('')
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
