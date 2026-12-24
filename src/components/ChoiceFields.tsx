import { useRef, useState } from 'react'
import type { Choice } from '../types/quiz'
import { createId } from '../utils/createId'
import { MAX_CHOICES, MIN_CHOICES } from '../utils/validateQuestion'

type Props = {
  choices: Choice[]
  correctChoiceId: string | null
  onChange: (choices: Choice[], correctChoiceId: string | null) => void
}

export function ChoiceFields({ choices, correctChoiceId, onChange }: Props) {
  const [addedId, setAddedId] = useState<string | null>(null)
  const fieldsetRef = useRef<HTMLFieldSetElement>(null)

  const add = () => {
    const id = createId('c')
    setAddedId(id)
    onChange([...choices, { id, text: '' }], correctChoiceId)
  }

  const remove = (id: string) => {
    onChange(
      choices.filter((choice) => choice.id !== id),
      // 正解を消したときは、別の選択肢へ移さず選び直してもらう
      id === correctChoiceId ? null : correctChoiceId,
    )
    fieldsetRef.current?.focus()
  }

  const changeText = (id: string, text: string) =>
    onChange(
      choices.map((choice) => (choice.id === id ? { id, text } : choice)),
      correctChoiceId,
    )

  return (
    <fieldset ref={fieldsetRef} tabIndex={-1}>
      <legend>選択肢（左の丸で正解を選ぶ）</legend>
      {choices.map((choice, index) => (
        <div key={choice.id} className="choice-field">
          <input
            type="radio"
            name="correct"
            aria-label={`選択肢${index + 1}を正解にする`}
            checked={choice.id === correctChoiceId}
            onChange={() => onChange(choices, choice.id)}
          />
          <input
            type="text"
            aria-label={`選択肢${index + 1}`}
            autoFocus={choice.id === addedId}
            value={choice.text}
            onChange={(event) => changeText(choice.id, event.target.value)}
          />
          <button
            type="button"
            className="button-secondary"
            aria-label={`選択肢${index + 1}を削除`}
            disabled={choices.length <= MIN_CHOICES}
            onClick={() => remove(choice.id)}
          >
            削除
          </button>
        </div>
      ))}
      <button
        type="button"
        className="button-secondary"
        disabled={choices.length >= MAX_CHOICES}
        onClick={add}
      >
        選択肢を追加（{choices.length} / {MAX_CHOICES}）
      </button>
    </fieldset>
  )
}
