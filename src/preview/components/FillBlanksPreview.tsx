import { useState } from 'react'
import type { PreviewProps } from '../types'
import { answerFeedback, feedbackShown } from '../../types/course'
import { blankAnswers, scoreBlanks } from '../../blocks/fillBlanks'
import ScoreResult, { useScoredDone } from './ScoreResult'
import BlanksText from './BlanksText'

export default function FillBlanksPreview({ block }: PreviewProps<'fillBlanks'>) {
  const { text, mode, passingScore, showAnswers = true, caseSensitive = false, requireCorrect } = block.data
  const [responses, setResponses] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const { gateNote, finish } = useScoredDone(block.id, requireCorrect)
  const [attempt, setAttempt] = useState(0)

  // Selected answers are always canonical; typed ones honour caseSensitive.
  const strict = mode === 'type' && caseSensitive
  const score = scoreBlanks(blankAnswers(text), responses, strict)

  function setResponse(i: number, value: string) {
    setResponses((prev) => {
      const next = prev.slice()
      next[i] = value
      return next
    })
  }

  function retry() {
    setResponses([])
    setSubmitted(false)
    setAttempt((a) => a + 1)
  }

  return (
    <div className="space-y-4">
      <BlanksText
        text={text}
        mode={mode}
        strict={strict}
        responses={responses}
        onChange={setResponse}
        submitted={submitted}
        reveal={submitted && showAnswers}
        attempt={attempt}
      />

      <ScoreResult
        submitted={submitted}
        score={score}
        passingScore={passingScore}
        onSubmit={() => {
          setSubmitted(true)
          finish(score)
        }}
        onRetry={retry}
        gateNote={gateNote}
        feedback={feedbackShown('fillBlanks', block.data) ? answerFeedback(block.data, score >= 100) : undefined}
      />
    </div>
  )
}
