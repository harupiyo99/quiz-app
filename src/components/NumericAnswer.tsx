import { useState } from 'react'
import { formatNumber, parseNumber } from '../utils/number'

type Props = {
  /** 解答済みの値。未解答なら null */
  answeredValue: number | null
  correct: boolean
  onAnswer: (value: number) => void
}

export function NumericAnswer({ answeredValue, correct, onAnswer }: Props) {
  const [text, setText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const answered = answeredValue !== null

  const submit = () => {
    const parsed = parseNumber(text)
    // 無効な入力は不正解にせず、入力し直してもらう
    setError(parsed.ok ? null : parsed.error)
    if (parsed.ok) onAnswer(parsed.value)
  }

  const resultClass = correct ? 'choice-correct' : 'choice-wrong'

  return (
    <form
      className="numeric-answer"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      {/* type="number" は空欄と無効な入力を区別できず、inputMode="decimal" は
          マイナスを打てない端末があるため、通常のテキスト欄にする */}
      <input
        type="text"
        autoComplete="off"
        aria-label="解答（数値）"
        aria-invalid={error !== null}
        placeholder="数値を入力"
        className={answered ? `choice ${resultClass}` : 'choice'}
        disabled={answered}
        value={answered ? formatNumber(answeredValue) : text}
        onChange={(event) => setText(event.target.value)}
      />
      {!answered && (
        <button type="submit" className="button-primary">
          解答する
        </button>
      )}
      <p role="alert" className="text-wrong">
        {error}
      </p>
    </form>
  )
}
