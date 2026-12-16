import { answerFeedback, type AnswerFeedback } from '../../types/course'
import { useT } from '../../i18n/I18nProvider'

// Optional explanations shown after answering: one for a correct answer, one
// for a wrong one. Shared by quiz questions and the scored exercise blocks.
// An older single `feedback` shows in both until its own text is typed.
export default function AnswerFeedbackFields({
  source,
  onChange,
}: {
  source: AnswerFeedback
  onChange: (change: Pick<AnswerFeedback, 'feedbackCorrect' | 'feedbackIncorrect'>, which: 'ok' | 'wrong') => void
}) {
  const { t } = useT('quiz')
  const field = (ok: boolean) => (
    <label className="block text-sm">
      <span className={`mb-1 block text-xs font-medium ${ok ? 'text-green-700' : 'text-red-700'}`}>
        <span aria-hidden>{ok ? '✓ ' : '✗ '}</span>
        {t(ok ? 'feedbackCorrect' : 'feedbackIncorrect')}
      </span>
      <textarea
        value={answerFeedback(source, ok, false)}
        placeholder={t('questionFeedbackPlaceholder')}
        rows={2}
        onChange={(e) =>
          onChange(ok ? { feedbackCorrect: e.target.value } : { feedbackIncorrect: e.target.value }, ok ? 'ok' : 'wrong')
        }
        className="w-full resize-y rounded-md border border-gray-300 px-3 py-2 text-gray-800 outline-none placeholder-gray-300 focus:border-brand"
      />
    </label>
  )
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {field(true)}
      {field(false)}
    </div>
  )
}
