// cmi5 / xAPI runtime tests. Loads public/scorm-player/xapi.js in a Node VM
// with a mock fetch, drives the wrapper through a course session, and asserts
// the resulting xAPI statements and State-API calls conform to cmi5.

import { describe, test, expect, vi } from 'vitest'
import { loadXapi, defaultLaunch } from './lms-mock'

const CMI5_CAT = 'https://w3id.org/xapi/cmi5/context/categories/cmi5'
const MOVEON_CAT = 'https://w3id.org/xapi/cmi5/context/categories/moveon'
const PROGRESS_EXT = 'https://w3id.org/xapi/cmi5/result/extensions/progress'
const SESSION_EXT = 'https://w3id.org/xapi/cmi5/context/extensions/sessionid'
const MASTERY_EXT = 'https://w3id.org/xapi/cmi5/context/extensions/masteryscore'

const V = {
  initialized: 'http://adlnet.gov/expapi/verbs/initialized',
  terminated: 'http://adlnet.gov/expapi/verbs/terminated',
  completed: 'http://adlnet.gov/expapi/verbs/completed',
  passed: 'http://adlnet.gov/expapi/verbs/passed',
  failed: 'http://adlnet.gov/expapi/verbs/failed',
  progressed: 'http://adlnet.gov/expapi/verbs/progressed',
  answered: 'http://adlnet.gov/expapi/verbs/answered',
  abandoned: 'https://w3id.org/xapi/adl/verbs/abandoned',
  commented: 'http://adlnet.gov/expapi/verbs/commented',
}

function hasCategory(stmt: { context?: { contextActivities?: { category?: Array<{ id: string }> } } }, id: string) {
  const cats = stmt.context?.contextActivities?.category || []
  return cats.some((c) => c.id === id)
}

describe('xAPI: inactive without launch params', () => {
  test('init returns false and available() is false when no cmi5 params', () => {
    const { SCORM } = loadXapi() // no params → no launch
    expect(SCORM.init()).toBe(false)
    expect(SCORM.available()).toBe(false)
  })

  test('every method is a no-op when inactive (no throws, no fetch)', async () => {
    const { SCORM, calls, wait } = loadXapi()
    SCORM.init()
    SCORM.report(true, 'passed')
    SCORM.setScore(80, 0, 100)
    SCORM.setObjective(0, { id: 'Q', raw: 80, status: 'completed', success: 'passed' })
    SCORM.recordInteraction(0, { id: 'q', response: 'a', correct: true })
    SCORM.setProgressed(0.5)
    SCORM.reportAbandoned()
    SCORM.setSuspend('x')
    SCORM.setComment('hi')
    SCORM.finish()
    await wait()
    expect(calls.length).toBe(0)
  })
})

describe('xAPI: launch handshake', () => {
  test('POSTs the one-time fetch URL and pulls LaunchData + suspendData', async () => {
    const { SCORM, calls, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.7, contextTemplate: {} },
      resumeBlob: '{"l":2}',
    })
    expect(SCORM.init()).toBe(true)
    await wait()
    // Fetch token POST.
    expect(calls.some((c) => c.url.endsWith('/fetch') && c.method === 'POST')).toBe(true)
    // LaunchData GET (state API).
    expect(calls.some((c) => c.url.indexOf('stateId=LMS.LaunchData') >= 0)).toBe(true)
    // suspendData GET (state API).
    expect(calls.some((c) => c.url.indexOf('stateId=suspendData') >= 0 && c.method === 'GET')).toBe(true)
    // Resume blob is surfaced through getSuspend().
    expect(SCORM.getSuspend()).toBe('{"l":2}')
    expect(SCORM.isResuming()).toBe(true)
  })

  test('whenReady fires only after the resume blob and LaunchData have loaded', async () => {
    const { SCORM, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Review' },
      resumeBlob: '{"l":2}',
      learnerPrefs: { languagePreference: 'uk' },
    })
    SCORM.init()
    // The player reads these synchronously at boot; before the handshake they're empty.
    expect(SCORM.getSuspend()).toBe('')
    let seen: { suspend: string; mode: string; lang: string } | null = null
    SCORM.whenReady(() => {
      seen = { suspend: SCORM.getSuspend(), mode: SCORM.getMode(), lang: SCORM.getPreferredLanguage() }
    })
    expect(seen).toBe(null)
    await wait()
    expect(seen).toEqual({ suspend: '{"l":2}', mode: 'review', lang: 'uk' })
  })

  test('whenReady calls back immediately when there is no cmi5 launch', () => {
    const { SCORM } = loadXapi()
    SCORM.init()
    let called = false
    SCORM.whenReady(() => { called = true })
    expect(called).toBe(true)
  })

  test('surfaces the LaunchData returnURL for the Exit course button', async () => {
    const { SCORM, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', returnURL: 'https://lms.example/return' },
    })
    SCORM.init()
    await wait()
    expect(SCORM.getReturnUrl()).toBe('https://lms.example/return')
    // No cmi5 launch → no returnURL.
    const bare = loadXapi()
    bare.SCORM.init()
    expect(bare.SCORM.getReturnUrl()).toBe('')
  })

  test('initialized statement is sent first, carries cmi5 category + session id', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    await wait()
    const stmts = statements()
    expect(stmts.length).toBeGreaterThan(0)
    expect(stmts[0].verb.id).toBe(V.initialized)
    expect(hasCategory(stmts[0], CMI5_CAT)).toBe(true)
    const sessionId = stmts[0].context?.extensions?.[SESSION_EXT]
    expect(sessionId).toBeTruthy()
    // The session id must be stable across statements in a session.
    expect(stmts.every((s) => s.context?.extensions?.[SESSION_EXT] === sessionId)).toBe(true)
  })
})

describe('xAPI: full session statement order', () => {
  test('emits initialized → progressed → passed[objective] → answered → passed[result] → completed → commented → terminated', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.7 },
    })
    SCORM.init()
    SCORM.setProgressed(0.1)
    SCORM.setProgressed(0.5)
    SCORM.setObjective(0, { id: 'Q_a1', raw: 80, status: 'completed', success: 'passed', name: 'Quiz 1' })
    SCORM.recordInteraction(0, {
      id: 'q1',
      type: 'choice',
      interactionType: 'choice',
      response: 'opt1',
      correct: true,
      description: 'pick',
      choices: [{ id: 'opt1', text: 'A' }, { id: 'opt2', text: 'B' }],
      correctResponses: ['opt1'],
      latencySec: 10,
    })
    SCORM.setScore(85, 0, 100)
    SCORM.report(true, 'passed')
    SCORM.setComment('Good!')
    SCORM.finish()
    await wait(50)

    const verbs = statements().map((s) => s.verb.id)
    expect(verbs[0]).toBe(V.initialized)
    expect(verbs.filter((v) => v === V.progressed).length).toBe(2)
    expect(verbs).toContain(V.answered)
    expect(verbs).toContain(V.completed)
    expect(verbs).toContain(V.passed) // either the objective statement, the result statement, or both
    expect(verbs).toContain(V.commented)
    expect(verbs[verbs.length - 1]).toBe(V.terminated)
  })

  test('progressed carries the cmi5 progress extension at 10% milestones', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    SCORM.setProgressed(0.1)
    SCORM.setProgressed(0.18) // same 10-bucket → must not re-emit
    SCORM.setProgressed(0.5)
    await wait()
    const progressed = statements().filter((s) => s.verb.id === V.progressed)
    expect(progressed.length).toBe(2)
    expect(progressed[0].result?.extensions?.[PROGRESS_EXT]).toBe(10)
    expect(progressed[1].result?.extensions?.[PROGRESS_EXT]).toBe(50)
    // progressed is only "cmi5 allowed" (not a cmi5-defined verb), so it must
    // not carry the cmi5 category, nor the moveOn one.
    expect(hasCategory(progressed[0], CMI5_CAT)).toBe(false)
    expect(hasCategory(progressed[0], MOVEON_CAT)).toBe(false)
  })

  test('passed / completed carry the moveOn + cmi5 category', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.7 },
    })
    SCORM.init()
    SCORM.setScore(80, 0, 100) // triggers passed
    SCORM.report(true, 'passed') // triggers completed (passed is deduped)
    await wait()
    const passed = statements().find((s) => s.verb.id === V.passed && s.object.id === 'https://scormly.app/course/x/au')
    const completed = statements().find((s) => s.verb.id === V.completed)
    expect(passed).toBeDefined()
    expect(completed).toBeDefined()
    if (passed) {
      expect(hasCategory(passed, CMI5_CAT)).toBe(true)
      expect(hasCategory(passed, MOVEON_CAT)).toBe(true)
      expect(passed.result?.score).toEqual({ scaled: 0.8, raw: 80, min: 0, max: 100 })
    }
    if (completed) {
      expect(hasCategory(completed, CMI5_CAT)).toBe(true)
      expect(hasCategory(completed, MOVEON_CAT)).toBe(true)
      expect(completed.result?.completion).toBe(true)
    }
  })

  test('setScore below masteryScore emits failed instead of passed', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.8 },
    })
    SCORM.init()
    SCORM.setScore(50, 0, 100) // scaled 0.5 < 0.8
    await wait()
    // A fail waits for the end of the session (a retake may still pass).
    const onAu = () => statements().filter((s) => (s.verb.id === V.failed || s.verb.id === V.passed) && s.object.id === 'https://scormly.app/course/x/au')
    expect(onAu()).toEqual([])
    await SCORM.finish()
    await wait()
    expect(onAu().map((s) => s.verb.id)).toEqual([V.failed])
    const verbs = statements().map((s) => s.verb.id)
    expect(verbs.indexOf(V.failed)).toBeLessThan(verbs.indexOf(V.terminated))
  })

  test('a session carries only one of passed / failed: a passing retake replaces the fail (cmi5 §9.3)', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.8 },
    })
    SCORM.init()
    SCORM.setScore(50, 0, 100)
    SCORM.setScore(90, 0, 100)
    await SCORM.finish()
    await wait()
    const results = statements()
      .filter((s) => s.object.id === 'https://scormly.app/course/x/au' && (s.verb.id === V.failed || s.verb.id === V.passed))
      .map((s) => s.verb.id)
    expect(results).toEqual([V.passed])
  })

  test('passed is emitted at most once per session (setScore + report are deduped)', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.5 },
    })
    SCORM.init()
    SCORM.setScore(90, 0, 100) // fires passed
    SCORM.report(true, 'passed') // fires completed; passed is already sent
    await wait()
    const passedOnAu = statements().filter(
      (s) => s.verb.id === V.passed && s.object.id === 'https://scormly.app/course/x/au',
    )
    expect(passedOnAu.length).toBe(1)
  })
})

describe('xAPI: answered (interaction) statements', () => {
  test('answered carries full definition (interactionType, choices, correctResponsesPattern)', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    SCORM.recordInteraction(0, {
      id: 'q1',
      type: 'choice',
      interactionType: 'choice',
      response: 'opt1',
      correct: true,
      description: 'pick one',
      choices: [{ id: 'opt1', text: 'A' }, { id: 'opt2', text: 'B' }],
      correctResponses: ['opt1'],
      latencySec: 8,
    })
    await wait()
    const ans = statements().find((s) => s.verb.id === V.answered)
    expect(ans).toBeDefined()
    if (!ans) return
    // Object must be the interaction sub-activity, not the AU.
    expect(ans.object.id).toMatch(/interactions\/q1$/)
    expect(ans.object.definition?.type).toBe('http://adlnet.gov/expapi/activities/cmi.interaction')
    expect(ans.object.definition?.interactionType).toBe('choice')
    expect(ans.object.definition?.choices).toHaveLength(2)
    expect(ans.object.definition?.correctResponsesPattern).toEqual(['opt1'])
    expect(ans.result?.success).toBe(true)
    expect(ans.result?.response).toBe('opt1')
    expect(ans.result?.duration).toBe('PT8S')
    // answered must NOT carry the cmi5 category: it isn't cmi5-defined.
    expect(hasCategory(ans, CMI5_CAT)).toBe(false)
  })

  test('matching interactions carry source and target arrays', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    SCORM.recordInteraction(0, {
      id: 'm1',
      type: 'matching',
      interactionType: 'matching',
      response: 'a.x,b.y',
      correct: true,
      source: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }],
      target: [{ id: 'x', text: 'X' }, { id: 'y', text: 'Y' }],
      correctResponses: ['a.x,b.y'],
    })
    await wait()
    const ans = statements().find((s) => s.verb.id === V.answered)
    expect(ans?.object.definition?.interactionType).toBe('matching')
    expect(ans?.object.definition?.source).toHaveLength(2)
    expect(ans?.object.definition?.target).toHaveLength(2)
  })
})

describe('xAPI: array responses', () => {
  test('sequencing / matching arrays use the [,] and [.] delimiters', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    SCORM.recordInteraction(0, {
      id: 'ord1', type: 'sequencing', interactionType: 'sequencing',
      response: ['b', 'a'], correct: false, correctResponses: [['a', 'b']],
      choices: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }],
    })
    SCORM.recordInteraction(1, {
      id: 'ord2', type: 'matching', interactionType: 'matching',
      response: [['i1', 'x'], ['i2', 'y']], correct: true, correctResponses: [[['i1', 'x'], ['i2', 'y']]],
    })
    SCORM.recordInteraction(2, {
      id: 'fb_1', type: 'fill-in', interactionType: 'fill-in',
      response: 'oslo', correct: false, correctResponses: ['Oslo'], caseMatters: true,
    })
    await wait()
    const answered = statements().filter((s) => s.verb.id === V.answered)
    expect(answered).toHaveLength(3)
    expect(answered[0].result?.response).toBe('b[,]a')
    expect(answered[0].object.definition?.correctResponsesPattern).toEqual(['a[,]b'])
    expect(answered[0].object.definition?.choices).toHaveLength(2)
    expect(answered[1].result?.response).toBe('i1[.]x[,]i2[.]y')
    expect(answered[1].object.definition?.correctResponsesPattern).toEqual(['i1[.]x[,]i2[.]y'])
    expect(answered[2].object.definition?.correctResponsesPattern).toEqual(['{case_matters=true}Oslo'])
  })
})

describe('xAPI: objectives', () => {
  test('setObjective sends a statement scoped to the objective activity', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    SCORM.setObjective(0, {
      id: 'QUIZ_a1',
      raw: 80,
      status: 'completed',
      success: 'passed',
      name: 'Quiz 1',
    })
    await wait()
    // Look for a passed statement whose object is the objective, not the AU.
    const obj = statements().find((s) => s.verb.id === V.passed && s.object.id.indexOf('/objectives/') >= 0)
    expect(obj).toBeDefined()
    if (!obj) return
    expect(obj.object.id).toMatch(/objectives\/QUIZ_a1$/)
    expect(obj.object.definition?.type).toBe('http://adlnet.gov/expapi/activities/objective')
    expect(obj.result?.success).toBe(true)
    expect(obj.result?.score).toMatchObject({ raw: 80, scaled: 0.8, min: 0, max: 100 })
  })
})

describe('xAPI: State API for resume', () => {
  test('setSuspend PUTs to stateId=suspendData', async () => {
    const { SCORM, stateCalls, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    await wait() // wait for setup to finish so auth is available
    SCORM.setSuspend('{"l":4}')
    await wait()
    const puts = stateCalls().filter((c) => c.method === 'PUT' && c.stateId === 'suspendData')
    expect(puts.length).toBeGreaterThanOrEqual(1)
    expect(puts[puts.length - 1].body).toBe('{"l":4}')
  })

  test('rapid setSuspend calls coalesce: only the latest blob is needed', async () => {
    const { SCORM, stateCalls, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    await wait()
    SCORM.setSuspend('{"v":1}')
    SCORM.setSuspend('{"v":2}')
    SCORM.setSuspend('{"v":3}')
    await wait()
    const puts = stateCalls().filter((c) => c.method === 'PUT' && c.stateId === 'suspendData')
    // The final blob is what matters; the wrapper must not lose the latest.
    expect(puts[puts.length - 1].body).toBe('{"v":3}')
  })
})

describe('xAPI: launchMode Browse/Review locks out tracking', () => {
  test('Review mode: no statements after initialized except terminated', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Review' },
    })
    SCORM.init()
    await wait()
    SCORM.setScore(80, 0, 100)
    SCORM.setObjective(0, { id: 'Q', raw: 80, status: 'completed', success: 'passed' })
    SCORM.recordInteraction(0, { id: 'q', response: 'a', correct: true })
    SCORM.setProgressed(0.5)
    SCORM.report(true, 'passed')
    SCORM.setComment('hi')
    SCORM.setSuspend('x')
    SCORM.finish()
    await wait()
    const verbs = statements().map((s) => s.verb.id)
    // initialized is fired before LaunchData lands, so it slips through, but
    // every tracking-bearing statement must be suppressed. `terminated` and
    // `abandoned` also no-op in non-Normal mode.
    expect(verbs).not.toContain(V.completed)
    expect(verbs).not.toContain(V.passed)
    expect(verbs).not.toContain(V.failed)
    expect(verbs).not.toContain(V.answered)
    expect(verbs).not.toContain(V.progressed)
    expect(verbs).not.toContain(V.commented)
    expect(SCORM.getMode()).toBe('review')
  })

  test('Browse mode: also suppresses tracking statements', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Browse' },
    })
    SCORM.init()
    await wait()
    SCORM.setScore(80, 0, 100)
    SCORM.recordInteraction(0, { id: 'q', response: 'a', correct: true })
    await wait()
    const verbs = statements().map((s) => s.verb.id)
    expect(verbs).not.toContain(V.passed)
    expect(verbs).not.toContain(V.answered)
    expect(SCORM.getMode()).toBe('browse')
  })
})

describe('xAPI: abandon', () => {
  // abandoned is LMS-issued only (cmi5 §9.3.9); the AU never sends it.
  test('reportAbandoned never emits abandoned from the AU', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    SCORM.reportAbandoned()
    SCORM.reportAbandoned() // dedupe
    await wait()
    const abandoned = statements().filter((s) => s.verb.id === V.abandoned)
    expect(abandoned.length).toBe(0)
  })

  test('abandon after a successful terminate is also suppressed', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    SCORM.finish() // sends terminated
    SCORM.reportAbandoned()
    await wait()
    const abandoned = statements().filter((s) => s.verb.id === V.abandoned)
    expect(abandoned.length).toBe(0)
  })
})

describe('xAPI: LMS context readers', () => {
  test('getLearner returns id/name from the cmi5 actor', () => {
    const { SCORM } = loadXapi({
      params: defaultLaunch({
        actor: { name: 'Анна', account: { homePage: 'https://lms', name: 'u-42' } },
      }),
    })
    SCORM.init()
    expect(SCORM.getLearner()).toEqual({ id: 'u-42', name: 'Анна' })
  })

  test('getLmsMastery converts the cmi5 0..1 masteryScore to 0..100', async () => {
    const { SCORM, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.7 },
    })
    SCORM.init()
    await wait()
    expect(SCORM.getLmsMastery()).toBe(70)
  })

  test('getPreferredLanguage reads languagePreference from LaunchData', async () => {
    const { SCORM, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', languagePreference: 'uk' },
    })
    SCORM.init()
    await wait()
    expect(SCORM.getPreferredLanguage()).toBe('uk')
  })

  test('getPreferredLanguage prefers the cmi5LearnerPreferences agent profile', async () => {
    const { SCORM, calls, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
      learnerPrefs: { languagePreference: 'uk-UA,en-US', audioPreference: 'on' },
    })
    SCORM.init()
    await wait()
    expect(calls.some((c) => c.url.indexOf('agents/profile?profileId=cmi5LearnerPreferences') >= 0)).toBe(true)
    expect(SCORM.getPreferredLanguage()).toBe('uk-UA')
  })
})

describe('xAPI: cmi5 conformance guards', () => {
  test('never sends passed below the LaunchData masteryScore, even if the player says passed', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.9 },
      course: { settings: { passingScore: 80 } },
    })
    SCORM.init()
    await wait()
    SCORM.setScore(85, 0, 100)
    // The player judged 85 ≥ its own 80 as passed; the LMS mastery is 90.
    SCORM.report(true, 'passed')
    await SCORM.finish()
    await wait()
    const verbs = statements().map((s) => s.verb.id)
    expect(verbs).not.toContain(V.passed)
    expect(verbs).toContain(V.failed)
  })

  test('unload posts everything still waiting together with terminated, as one batch', async () => {
    const { SCORM, calls, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.5 },
    })
    SCORM.init()
    await wait()
    SCORM.recordInteraction(0, { id: 'q1', type: 'choice', interactionType: 'choice', response: 'a', correct: true })
    SCORM.setScore(90, 0, 100)
    SCORM.report(true, 'passed')
    SCORM.finish(true) // the page is going away before the queue ran
    await wait()
    const batches = calls.filter((c) => c.url.indexOf('/statements') >= 0 && Array.isArray(JSON.parse(String(c.body))))
    expect(batches.length).toBe(1)
    const batch = JSON.parse(String(batches[0].body)) as Array<{ verb: { id: string } }>
    expect(batch.map((s) => s.verb.id)).toEqual([V.answered, V.passed, V.completed, V.terminated])
    // Nothing goes out twice.
    expect(statements().filter((s) => s.verb.id === V.completed).length).toBe(1)
  })

  test('after "Exit course", the unload still flushes what the exit left waiting', async () => {
    const { SCORM, statements, wait } = loadXapi({ params: defaultLaunch(), launchData: { launchMode: 'Normal' } })
    SCORM.init()
    await wait()
    SCORM.report(true, null)
    SCORM.finish() // Exit course: queued behind the completed statement
    SCORM.finish(true) // the 3 s exit timeout ran out and the page unloads
    await wait()
    const verbs = statements().map((s) => s.verb.id)
    expect(verbs.filter((v) => v === V.terminated).length).toBe(1)
    expect(verbs.indexOf(V.completed)).toBeGreaterThan(-1)
    expect(verbs.indexOf(V.completed)).toBeLessThan(verbs.indexOf(V.terminated))
  })

  test('completed is recorded for the registration only once the LRS stores it', async () => {
    const { SCORM, statements, stateCalls, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
      statementResponse: '{"success":false,"message":"xAPI disabled"}',
    })
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    SCORM.init()
    await wait()
    SCORM.setSuspend('{}')
    SCORM.report(true, null)
    await wait()
    expect(stateCalls().some((c) => c.method === 'PUT' && String(c.body).includes('x5'))).toBe(false)
    SCORM.report(true, null) // dropped by the LMS, so it may be sent again
    await wait()
    expect(statements().filter((s) => s.verb.id === V.completed).length).toBe(2)
    warn.mockRestore()
  })

  test('slow LRS: the player starts fresh, then merges the late saved state before anything is written', async () => {
    const { SCORM, stateCalls, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
      resumeBlob: '{"l":2,"v":[0,1,2]}',
      suspendDelayMs: 150,
      readyTimeoutMs: 30,
    })
    SCORM.init()
    const events: string[] = []
    SCORM.whenReady(
      () => events.push('fresh:' + SCORM.getSuspend()),
      () => {
        events.push('late:' + SCORM.getSuspend())
        SCORM.setSuspend('{"l":2,"v":[0,1,2],"q":{"a":100}}') // the merged state
      },
    )
    await new Promise((r) => setTimeout(r, 60))
    SCORM.setSuspend('{"l":0,"v":[0],"q":{"a":100}}') // fresh start, before the saved state arrived
    await new Promise((r) => setTimeout(r, 200))
    await wait()
    expect(events).toEqual(['fresh:', 'late:{"l":2,"v":[0,1,2]}'])
    const puts = stateCalls().filter((c) => c.stateId === 'suspendData' && c.method === 'PUT')
    expect(puts.map((c) => c.body)).toEqual(['{"l":2,"v":[0,1,2],"q":{"a":100}}'])
  })

  test('no resume write before the saved state has been read', async () => {
    const { SCORM, stateCalls, wait } = loadXapi({ params: defaultLaunch(), launchData: { launchMode: 'Normal' }, resumeBlob: '{"l":2}' })
    SCORM.init()
    SCORM.setSuspend('{"l":0}') // the player gave up waiting and started fresh
    await wait()
    const calls = stateCalls().filter((c) => c.stateId === 'suspendData')
    const firstPut = calls.findIndex((c) => c.method === 'PUT')
    const read = calls.findIndex((c) => c.method !== 'PUT')
    expect(read).toBeGreaterThan(-1)
    expect(firstPut).toBeGreaterThan(read)
  })

  test('sends no statements after terminated', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    await wait()
    SCORM.finish()
    await wait()
    SCORM.recordInteraction(0, { id: 'q1', type: 'choice', response: 'a', correct: true })
    SCORM.setScore(100, 0, 100)
    SCORM.report(true, 'passed')
    await wait()
    const stmts = statements()
    expect(stmts[stmts.length - 1].verb.id).toBe(V.terminated)
  })

  test('finish() queues terminated after pending statements and resolves once sent', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
    })
    SCORM.init()
    await wait()
    SCORM.report(true, null)
    const done = SCORM.finish()
    expect(done && typeof (done as Promise<void>).then).toBe('function')
    await done
    const verbs = statements().map((s) => s.verb.id)
    expect(verbs.indexOf(V.completed)).toBeGreaterThan(-1)
    expect(verbs.indexOf(V.terminated)).toBeGreaterThan(verbs.indexOf(V.completed))
    await wait()
  })
})

describe('xAPI: contextTemplate is never overwritten (cmi5 §9.6.3.1, §10)', () => {
  test('uses the LMS-issued session ID from the contextTemplate in every statement', async () => {
    const { SCORM, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: {
        launchMode: 'Normal',
        contextTemplate: {
          contextActivities: { grouping: [{ id: 'https://lms.example/course/1' }] },
          extensions: { [SESSION_EXT]: 'lms-session-42' },
        },
      },
    })
    SCORM.init()
    await wait()
    SCORM.setScore(100, 0, 100)
    SCORM.report(true, 'passed')
    SCORM.finish()
    await wait()
    const stmts = statements()
    expect(stmts.length).toBeGreaterThanOrEqual(4)
    expect(stmts.every((s) => s.context?.extensions?.[SESSION_EXT] === 'lms-session-42')).toBe(true)
    expect(stmts.every((s) => (s.context?.contextActivities as { grouping?: Array<{ id: string }> })?.grouping?.[0]?.id === 'https://lms.example/course/1')).toBe(true)
  })
})

describe('xAPI: learner preferences', () => {
  test('surfaces audioPreference off (to be applied at startup, cmi5 §11.2)', async () => {
    const { SCORM, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
      learnerPrefs: { languagePreference: 'en-US', audioPreference: 'off' },
    })
    SCORM.init()
    await wait()
    expect((SCORM.getLearnerPreferences() as { audio: string }).audio).toBe('off')
  })
})

describe('xAPI: LMS that drops statements with a 200', () => {
  test('warns when the LMS answers {"success":false} (TalentLMS with xAPI disabled)', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { SCORM, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
      statementResponse: '{"success":false,"message":"tincan logging is not enabled"}',
    })
    SCORM.init()
    await wait()
    expect(warn.mock.calls.some((c) => String(c[0]).includes('statement not stored by the LMS: tincan logging is not enabled'))).toBe(true)
    warn.mockRestore()
  })

  test('stays quiet on a normal xAPI response (array of ids)', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { SCORM, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal' },
      statementResponse: '["24fb405c-17a2-4390-b745-285d7201f67b"]',
    })
    SCORM.init()
    await wait()
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })
})

describe('xAPI: masteryScore context extension (cmi5 §9.6.3.2)', () => {
  test('passed / failed carry the LaunchData masteryScore, completed does not', async () => {
    const run = async (raw: number) => {
      const { SCORM, statements, wait } = loadXapi({
        params: defaultLaunch(),
        launchData: { launchMode: 'Normal', masteryScore: 0.8 },
      })
      SCORM.init()
      await wait()
      SCORM.setScore(raw, 0, 100)
      SCORM.report(true, raw >= 80 ? 'passed' : 'failed')
      SCORM.finish()
      await wait()
      return statements()
    }
    const passedRun = await run(90)
    expect(passedRun.find((s) => s.verb.id === V.passed)?.context?.extensions?.[MASTERY_EXT]).toBe(0.8)
    const completed = passedRun.find((s) => s.verb.id === V.completed)
    expect(completed?.context?.extensions && MASTERY_EXT in completed.context.extensions).toBe(false)
    const failedRun = await run(50)
    expect(failedRun.find((s) => s.verb.id === V.failed)?.context?.extensions?.[MASTERY_EXT]).toBe(0.8)
  })

  test('is left out when the LMS sent no masteryScore', async () => {
    const { SCORM, statements, wait } = loadXapi({ params: defaultLaunch(), launchData: { launchMode: 'Normal' } })
    SCORM.init()
    await wait()
    SCORM.setScore(90, 0, 100)
    await wait()
    const passed = statements().find((s) => s.verb.id === V.passed)
    expect(passed).toBeTruthy()
    expect(passed?.context?.extensions && MASTERY_EXT in passed.context.extensions).toBe(false)
  })
})

describe('xAPI: result statements posted while the page unloads', () => {
  test('are saved as unconfirmed, not as sent', async () => {
    const { SCORM, statements, stateCalls, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.5 },
    })
    SCORM.init()
    await wait()
    SCORM.setSuspend('{"l":1}')
    SCORM.setScore(90, 0, 100)
    SCORM.finish(true)
    await wait()
    const passed = statements().find((s) => s.verb.id === V.passed) as unknown as { id: string }
    const puts = stateCalls().filter((c) => c.method === 'PUT')
    const saved = JSON.parse(String(puts[puts.length - 1].body)) as { x5: { p: number; u: Record<string, string> } }
    expect(saved.x5.p).toBe(0)
    expect(saved.x5.u.passed).toBe(passed.id)
  })

  const resumeBlob = JSON.stringify({ l: 1, x5: { c: 0, p: 0, f: 0, u: { passed: 'abc-123' } } })

  test('next launch: found in the LRS, so not sent again', async () => {
    const { SCORM, calls, statements, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.5 },
      resumeBlob,
    })
    SCORM.init()
    await wait()
    expect(calls.some((c) => c.method === 'GET' && c.url.indexOf('statements?statementId=abc-123') >= 0)).toBe(true)
    expect(SCORM.getSuspend()).toBe('{"l":1}')
    SCORM.setScore(90, 0, 100)
    await wait()
    expect(statements().some((s) => s.verb.id === V.passed)).toBe(false)
  })

  test('next launch: not in the LRS, so sent again', async () => {
    const { SCORM, statements, stateCalls, wait } = loadXapi({
      params: defaultLaunch(),
      launchData: { launchMode: 'Normal', masteryScore: 0.5 },
      resumeBlob,
      statementLookupOk: false,
    })
    SCORM.init()
    await wait()
    SCORM.setSuspend('{"l":1}')
    SCORM.setScore(90, 0, 100)
    await wait()
    expect(statements().filter((s) => s.verb.id === V.passed).length).toBe(1)
    const puts = stateCalls().filter((c) => c.method === 'PUT')
    expect(JSON.parse(String(puts[puts.length - 1].body)).x5).toEqual({ c: 0, p: 1, f: 0 })
  })
})
