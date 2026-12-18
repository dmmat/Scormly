// Guards for the course-wide lesson header settings and the explanations for
// right / wrong answers: the AI guide and the player must name the same values
// as the types, and junk from a hand-edited project.json must stay harmless.

import { describe, test, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { buildAgentGuide } from '../src/lib/agentGuide'
import { repairCourse } from '../src/lib/repairCourse'
import { noteTitleClass } from '../src/preview/components/NoteView'
import {
  LESSON_HEADER_STYLES, NOTE_TITLE_STYLES, answerFeedback, feedbackShown, lessonHeaderClass, lessonHeaderStyle, lessonNumberShown, type Course,
} from '../src/types/course'

const course = { id: 'c', title: 't', description: '', theme: 'rose', settings: { completion: 'view', scored: false, passingScore: 80, navigation: 'free' }, lessons: [] } as unknown as Course
const md = buildAgentGuide(course)

describe('AGENTS.md and the player agree with the types', () => {
  test('lessonHeader lists exactly LESSON_HEADER_STYLES', () => {
    const line = md.split('\n').find((l) => l.trim().startsWith('lessonHeader?:'))!
    const documented = [...line.split('//')[0].matchAll(/'([a-z]+)'/g)].map((m) => m[1])
    expect(documented).toEqual(LESSON_HEADER_STYLES)
  })
  test('align / size / number documented', () => {
    expect(md).toContain("lessonHeaderAlign?: 'left' | 'center'")
    expect(md).toContain("lessonHeaderSize?: 'small' | 'normal' | 'large'")
    expect(md).toContain('lessonHeaderNumber?: boolean')
  })
  test('feedbackCorrect / feedbackIncorrect on every question type and both exercise blocks', () => {
    for (const t of ["'single' | 'multiple'", "'matching'", "'sequence'", "'fillBlanks', prompt"]) {
      const line = md.split('\n').find((l) => l.includes(`type: ${t}`))!
      expect(line, t).toContain('feedbackCorrect?: string, feedbackIncorrect?: string')
    }
    expect(md.match(/feedbackCorrect\?: string, feedbackIncorrect\?: string {2}\/\/ optional explanation shown with the result/g)?.length).toBe(2)
  })
  test('note titleStyle: the preview, the player, the CSS and the guide name the same styles', () => {
    expect(noteTitleClass('junk')).toBe('sc-note-title')
    expect(noteTitleClass('toString')).toBe('sc-note-title')
    expect(noteTitleClass()).toBe('sc-note-title')
    expect(noteTitleClass('label')).toBe('sc-note-title')
    const player = readFileSync('public/scorm-player/player.js', 'utf8')
    const inPlayer = player.match(/\[('[a-z]+'(?:, '[a-z]+')*)\]\.indexOf\(b\.data\.titleStyle\)/)![1]
    expect(['label', ...[...inPlayer.matchAll(/'([a-z]+)'/g)].map((m) => m[1])]).toEqual([...NOTE_TITLE_STYLES])
    const css = readFileSync('src/styles/blocks.css', 'utf8')
    for (const st of NOTE_TITLE_STYLES.slice(1)) {
      expect(noteTitleClass(st)).toBe(`sc-note-title sc-note-title-${st}`)
      expect(css).toContain(`.sc-note-title.sc-note-title-${st}`)
    }
    expect(md).toContain(`titleStyle?: ${NOTE_TITLE_STYLES.map((st) => `'${st}'`).join(' | ')}`)
  })
  test('shuffleOptions: on unless false, in the player, the guide and a repaired older quiz', () => {
    const player = readFileSync('public/scorm-player/player.js', 'utf8')
    expect(player).toContain("data.shuffleOptions !== false ? shuffleArray(q.options || []) : (q.options || [])")
    expect(md).toContain('shuffleOptions?: boolean')
    const quiz = (data: object) =>
      repairCourse({ id: 'c', title: 't', lessons: [{ id: 'l', title: 'L', status: 'draft', blocks: [{ id: 'b', type: 'quiz', settings: {}, data: { passingScore: 80, questions: [], ...data } }] }] })
        .course.lessons[0].blocks[0].data as { shuffleOptions?: boolean }
    expect(quiz({}).shuffleOptions).toBe(true)
    expect(quiz({ shuffleOptions: false }).shuffleOptions).toBe(false)
  })
  test('player mirrors the TS lesson header rules', () => {
    const player = readFileSync('public/scorm-player/player.js', 'utf8')
    const arr = player.match(/lessonHeader: \[([^\]]+)\]\.indexOf/)![1]
    expect(['plain', ...[...arr.matchAll(/'([a-z]+)'/g)].map((m) => m[1])]).toEqual(LESSON_HEADER_STYLES)
  })
})

describe('junk values from a hand-edited project.json', () => {
  const junk: unknown[] = [123, ['band'], { a: 1 }, null, true, '', 'centered', 'card', '<script>x</script>']
  test('repairCourse keeps the junk and reports nothing', () => {
    for (const v of junk) {
      const { course: c, fixes } = repairCourse({
        id: 'c', title: 't', settings: { lessonHeader: v, lessonHeaderAlign: v, lessonHeaderSize: v, lessonHeaderNumber: v },
        lessons: [{ id: 'l', title: 'L', status: 'draft', blocks: [
          { id: 'b', type: 'fillBlanks', settings: {}, data: { text: '[a]', mode: 'type', passingScore: 80, feedbackCorrect: v, feedbackIncorrect: v, feedback: v } },
        ] }],
      })
      expect(fixes).toEqual([])
      expect(c.settings!.lessonHeader).toEqual(v)
      expect((c.lessons[0].blocks[0].data as unknown as Record<string, unknown>).feedbackCorrect).toEqual(v)
    }
  })
  test('helpers render junk safely', () => {
    for (const v of junk) {
      const s = { lessonHeader: v, lessonHeaderAlign: v, lessonHeaderSize: v, lessonHeaderNumber: v } as never
      expect(LESSON_HEADER_STYLES).toContain(lessonHeaderStyle(s))
      expect(lessonHeaderClass(s)).toMatch(/^sc-lhead sc-lhead-[a-z]+( sc-lhead-center)?( sc-lhead-(sm|lg))?$/)
      expect(typeof lessonNumberShown(s)).toBe('boolean')
      expect(typeof answerFeedback({ feedbackCorrect: v, feedbackIncorrect: v, feedback: v } as never, true)).toBe('string')
    }
    expect(lessonHeaderStyle({ lessonHeader: 'centered' as never })).toBe('plain')
    expect(lessonHeaderStyle({ lessonHeader: 'card' as never })).toBe('plain')
    expect(lessonHeaderStyle({ lessonHeader: 'toString' as never })).toBe('plain')
  })
  test('fallback rule', () => {
    expect(answerFeedback({ feedback: ' old ' }, true)).toBe('old')
    expect(answerFeedback({ feedback: 'old', feedbackCorrect: 'new' }, true)).toBe('new')
    expect(answerFeedback({ feedback: 'old', feedbackCorrect: 'new' }, false)).toBe('old')
    // an empty own text hides the older one (the editor writes '' when a field is cleared)
    expect(answerFeedback({ feedback: 'old', feedbackCorrect: '' }, true)).toBe('')
  })
  test('showFeedback is independent of showAnswers', () => {
    for (const type of ['quiz', 'ordering', 'fillBlanks'] as const) {
      expect(feedbackShown(type, { showAnswers: false, showFeedback: true })).toBe(true)
      expect(feedbackShown(type, { showAnswers: true, showFeedback: false })).toBe(false)
      expect(feedbackShown(type, {})).toBe(true)
      for (const v of junk) expect(feedbackShown(type, { showFeedback: v } as never)).toBe(v === true ? true : feedbackShown(type, {}))
    }
    // Without the field: an older quiz hid its feedback with the answers,
    // the exercise blocks always showed theirs.
    expect(feedbackShown('quiz', { showAnswers: false })).toBe(false)
    expect(feedbackShown('ordering', { showAnswers: false })).toBe(true)
    expect(feedbackShown('fillBlanks', { showAnswers: false })).toBe(true)
  })
  test('repairCourse keeps an older quiz following showAnswers', () => {
    const load = (type: string, data: object) =>
      repairCourse({ id: 'c', title: 't', lessons: [{ id: 'l', title: 'L', status: 'draft', blocks: [{ id: 'b', type, settings: {}, data }] }] })
        .course.lessons[0].blocks[0].data as { showFeedback?: boolean }
    const q = { passingScore: 80, questions: [] }
    expect(load('quiz', { ...q, showAnswers: false }).showFeedback).toBe(false)
    expect(load('quiz', { ...q, showAnswers: true }).showFeedback).toBe(true)
    expect(load('quiz', q).showFeedback).toBe(true)
    expect(load('quiz', { ...q, showAnswers: false, showFeedback: true }).showFeedback).toBe(true)
    expect(load('quiz', { ...q, showAnswers: true, showFeedback: false }).showFeedback).toBe(false)
    expect(load('fillBlanks', { text: '[a]', mode: 'type', passingScore: 80, showAnswers: false }).showFeedback).toBe(true)
  })
  test('the player uses the same showFeedback rule and AGENTS.md documents it', () => {
    const player = readFileSync('public/scorm-player/player.js', 'utf8')
    expect(player).toContain("if (typeof b.data.showFeedback === 'boolean') return b.data.showFeedback;")
    expect(player).toContain("return b.type === 'quiz' ? b.data.showAnswers !== false : true;")
    expect(md.match(/showFeedback\?: boolean/g)?.length).toBe(3)
  })
})
