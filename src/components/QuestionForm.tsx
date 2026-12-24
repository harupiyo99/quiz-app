import { useState } from 'react'
import type { Question, QuestionDraft } from '../types/quiz'
import { createId } from '../utils/createId'
import {
  createEmptyDraft,
  draftToQuestion,
  questionToDraft,
  validateDraft,
} from '../utils/validateQuestion'
import { ChoiceFields } from './ChoiceFields'
import { NumericFields } from './NumericFields'

type Props = {
  /** 編集する問題。null なら新規追加 */
  question: Question | null
  onSave: (question: Question) => void
  onCancel: () => void
}

export function QuestionForm({ question, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState(() =>
    question ? questionToDraft(question) : createEmptyDraft(),
  )
  const [errors, setErrors] = useState<string[]>([])

  const changeType = (type: QuestionDraft['type']) => {
    setDraft({ ...draft, type })
    setErrors([])
  }

  const submit = () => {
    const found = validateDraft(draft)
    setErrors(found)
    if (found.length > 0) return

    const saved = draftToQuestion(draft, question?.id ?? createId('q'))
    if (saved) onSave(saved)
  }

  return (
    <form
      className="question-form"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <h2>{question ? '問題を編集' : '問題を追加'}</h2>
      <label className="field">
        問題文
        <textarea
          rows={2}
          autoFocus
          value={draft.text}
          onChange={(event) => setDraft({ ...draft, text: event.target.value })}
        />
      </label>
      <fieldset className="type-field">
        <legend>問題の種類</legend>
        <label>
          <input
            type="radio"
            name="type"
            checked={draft.type === 'choice'}
            onChange={() => changeType('choice')}
          />
          選択式
        </label>
        <label>
          <input
            type="radio"
            name="type"
            checked={draft.type === 'numeric'}
            onChange={() => changeType('numeric')}
          />
          数値入力
        </label>
      </fieldset>
      {draft.type === 'choice' ? (
        <ChoiceFields
          choices={draft.choices}
          correctChoiceId={draft.correctChoiceId}
          onChange={(choices, correctChoiceId) =>
            setDraft({ ...draft, choices, correctChoiceId })
          }
        />
      ) : (
        <NumericFields
          min={draft.min}
          max={draft.max}
          onChange={(min, max) => setDraft({ ...draft, min, max })}
        />
      )}
      <label className="field">
        解説（任意）
        <textarea
          rows={2}
          value={draft.explanation}
          onChange={(event) =>
            setDraft({ ...draft, explanation: event.target.value })
          }
        />
      </label>
      <div role="alert" className="text-wrong">
        {errors.map((error) => (
          <p key={error}>{error}</p>
        ))}
      </div>
      <div className="actions">
        <button type="submit" className="button-primary">
          保存
        </button>
        <button type="button" className="button-secondary" onClick={onCancel}>
          キャンセル
        </button>
      </div>
    </form>
  )
}
