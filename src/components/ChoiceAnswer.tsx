import type { ChoiceQuestion } from '../types/quiz'

type Props = {
  question: ChoiceQuestion
  /** 選んだ選択肢の ID。未解答なら null */
  selectedId: string | null
  onSelect: (choiceId: string) => void
}

export function ChoiceAnswer({ question, selectedId, onSelect }: Props) {
  const answered = selectedId !== null

  const choiceClass = (choiceId: string) => {
    if (!answered) return 'choice'
    if (choiceId === question.correctChoiceId) return 'choice choice-correct'
    if (choiceId === selectedId) return 'choice choice-wrong'
    return 'choice'
  }

  return (
    <div className="choices">
      {question.choices.map((choice) => (
        <button
          key={choice.id}
          type="button"
          className={choiceClass(choice.id)}
          disabled={answered}
          onClick={() => onSelect(choice.id)}
        >
          {choice.text}
        </button>
      ))}
    </div>
  )
}
