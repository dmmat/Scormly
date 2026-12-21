import { useContext, useMemo, useState } from 'react'
import type { PreviewProps } from '../types'
import { answerFeedback, feedbackShown, type ChoiceOption, type Question } from '../../types/course'
import { useT } from '../../i18n/I18nProvider'
import { shuffledOrder } from '../../blocks/ordering'
import ScoreResult, { useScoredDone } from './ScoreResult'
import { PreviewAuthorTools } from '../progress'
import { isAnswerCorrect, simulatedAnswers, type QuizAnswer as Answer } from '../simulateQuiz'
import SequenceList, { currentOrder } from './SequenceList'
import BlanksText from './BlanksText'

// Fisher–Yates shuffle (pure; does not mutate the input array).
function shuffle<T>(arr: T[]): T[] {
  const out = arr.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export default function QuizPreview({ block }: PreviewProps<'quiz'>) {
  const { t } = useT('preview')
  const { t: ta } = useT('assessment')
  const { questions, passingScore, showAnswers = true, requireCorrect = false, shuffleOptions = true } = block.data
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [submitted, setSubmitted] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const authorTools = useContext(PreviewAuthorTools)
  const { gateNote, finish } = useScoredDone(block.id, requireCorrect)

  // Per attempt: the order of a choice question's options (shuffleOptions),
  // each matching question's right-column choices (one
  // per distinct answer, so several items can share a category) and each
  // sequence question's starting order. Stable across re-renders.
  const { matchingChoices, startOrders, optionOrders } = useMemo(() => {
    const matchingChoices: Record<string, string[]> = {}
    const startOrders: Record<string, string[]> = {}
    const optionOrders: Record<string, ChoiceOption[]> = {}
    for (const q of questions) {
      if ((q.type === 'single' || q.type === 'multiple') && shuffleOptions) optionOrders[q.id] = shuffle(q.options)
      if (q.type === 'matching') matchingChoices[q.id] = shuffle([...new Set(q.pairs.map((p) => p.right))])
      if (q.type === 'sequence') startOrders[q.id] = shuffledOrder(q.items.map((it) => it.id))
    }
    return { matchingChoices, startOrders, optionOrders }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, attempt, shuffleOptions])

  function setAnswer(qId: string, value: Answer) {
    setAnswers((prev) => ({ ...prev, [qId]: value }))
  }

  function sequenceOrder(q: Extract<Question, { type: 'sequence' }>, from = answers): string[] {
    const ids = q.items.map((it) => it.id)
    return currentOrder((from[q.id] as string[] | undefined) ?? startOrders[q.id] ?? ids, ids)
  }

  function isCorrect(q: Question, from = answers): boolean {
    return isAnswerCorrect(q, q.type === 'sequence' ? sequenceOrder(q, from) : from[q.id])
  }

  function scoreOf(from: Record<string, Answer>): number {
    if (!questions.length) return 0
    return Math.round((questions.filter((q) => isCorrect(q, from)).length / questions.length) * 100)
  }
  const score = scoreOf(answers)

  // `given`: the answers being submitted (the author shortcut sets them in
  // the same event, before state catches up).
  function submit(given = answers) {
    setSubmitted(true)
    finish(scoreOf(given))
  }

  // Author shortcut in the preview: answer so the quiz passes / fails, then submit.
  const simulated = useMemo(
    () =>
      authorTools
        ? { pass: simulatedAnswers(questions, passingScore, 'pass'), fail: simulatedAnswers(questions, passingScore, 'fail') }
        : null,
    [authorTools, questions, passingScore],
  )
  function simulate(outcome: 'pass' | 'fail') {
    const next = simulated?.[outcome]
    if (!next) return
    setAnswers(next)
    submit(next)
  }

  function reset() {
    setAnswers({})
    setSubmitted(false)
    setAttempt((n) => n + 1)
  }

  // Two independent switches: `reveal` marks what was right, `explain` shows
  // the author's feedback (which can be on while the answers stay hidden).
  const reveal = submitted && showAnswers
  const explain = submitted && feedbackShown('quiz', block.data)

  return (
    <div className="space-y-4">
      {questions.map((q, qi) => {
        const ok = reveal && isCorrect(q)
        const bad = reveal && !isCorrect(q)
        const right = isCorrect(q)
        const note = explain ? answerFeedback(q, right) : ''
        return (
          <div
            key={q.id}
            className={`rounded-lg border p-5 ${
              ok
                ? 'border-green-300 bg-green-50'
                : bad
                  ? 'border-red-300 bg-red-50'
                  : 'border-gray-200 bg-white'
            }`}
          >
            <p id={`${block.id}-${q.id}-prompt`} className="mb-3 font-medium text-gray-900">
              {qi + 1}. {q.prompt}
            </p>

            {(q.type === 'single' || q.type === 'multiple') && (
              <div
                role={q.type === 'single' ? 'radiogroup' : 'group'}
                aria-labelledby={`${block.id}-${q.id}-prompt`}
                className="space-y-2"
              >
                {(optionOrders[q.id] ?? q.options).map((o) => {
                  const selected =
                    q.type === 'single'
                      ? answers[q.id] === o.id
                      : Array.isArray(answers[q.id]) &&
                        (answers[q.id] as string[]).includes(o.id)
                  return (
                    <label
                      key={o.id}
                      className="flex items-center gap-3 rounded-md border border-gray-200 bg-white p-3"
                    >
                      <input
                        type={q.type === 'single' ? 'radio' : 'checkbox'}
                        name={q.id}
                        checked={selected}
                        disabled={submitted}
                        className="accent-brand"
                        onChange={() => {
                          if (q.type === 'single') setAnswer(q.id, o.id)
                          else {
                            const cur = new Set(
                              Array.isArray(answers[q.id])
                                ? (answers[q.id] as string[])
                                : [],
                            )
                            if (cur.has(o.id)) cur.delete(o.id)
                            else cur.add(o.id)
                            setAnswer(q.id, [...cur])
                          }
                        }}
                      />
                      <span className="text-gray-800">{o.text}</span>
                      {explain && typeof o.feedback === 'string' && o.feedback && selected && (
                        <span className="text-xs text-gray-500">: {o.feedback}</span>
                      )}
                    </label>
                  )
                })}
              </div>
            )}

            {q.type === 'matching' && (
              <div className="space-y-2">
                {q.pairs.map((p) => (
                  <div key={p.id} className="flex items-center gap-3">
                    <span className="flex-1 text-gray-800">{p.left}</span>
                    <select
                      aria-label={p.left}
                      disabled={submitted}
                      value={((answers[q.id] as Record<string, string>) ?? {})[p.id] ?? ''}
                      onChange={(e) => {
                        const map = {
                          ...((answers[q.id] as Record<string, string>) ?? {}),
                          [p.id]: e.target.value,
                        }
                        setAnswer(q.id, map)
                      }}
                      className="flex-1 rounded-md border border-gray-300 px-3 py-2"
                    >
                      <option value="">…</option>
                      {(matchingChoices[q.id] ?? q.pairs.map((x) => x.right)).map((right) => (
                        <option key={right} value={right}>
                          {right}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}

            {q.type === 'sequence' && !submitted && (
              <p className="mb-2 text-sm text-gray-500">{ta('sequenceHint')}</p>
            )}
            {q.type === 'sequence' && (
              <SequenceList
                items={q.items}
                order={sequenceOrder(q)}
                onChange={(order) => setAnswer(q.id, order)}
                submitted={submitted}
                reveal={reveal}
              />
            )}

            {q.type === 'fillBlanks' && (
              <BlanksText
                text={q.text}
                mode={q.mode}
                strict={q.mode === 'type' && !!q.caseSensitive}
                responses={(answers[q.id] as string[] | undefined) ?? []}
                onChange={(i, value) => {
                  const next = ((answers[q.id] as string[] | undefined) ?? []).slice()
                  next[i] = value
                  setAnswer(q.id, next)
                }}
                submitted={submitted}
                reveal={reveal}
                attempt={attempt}
              />
            )}

            {/* Feedback for a right / wrong answer says which it was, so it
                carries the verdict even when the answers are hidden. */}
            {(reveal || note) && (
              <p
                className={`mt-3 text-sm font-medium ${right ? 'text-green-700' : 'text-red-700'}`}
              >
                <span aria-hidden>{right ? '✓ ' : '✗ '}</span>
                {right ? t('correct') : t('incorrect')}
                {note ? `: ${note}` : ''}
              </p>
            )}
          </div>
        )
      })}

      <ScoreResult
        submitted={submitted}
        score={score}
        passingScore={passingScore}
        submitLabel={questions.length > 1 ? t('submitAll') : undefined}
        onSubmit={() => submit()}
        onRetry={reset}
        gateNote={gateNote}
        onSimulate={simulated ? simulate : undefined}
        canPass={!!simulated?.pass}
        canFail={!!simulated?.fail}
      />
    </div>
  )
}
