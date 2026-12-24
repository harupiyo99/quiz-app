import type { QuizMode } from '../types/quiz'
import {
  countQuestions,
  isModeAvailable,
  QUIZ_MODES,
  STANDARD_MODE,
} from '../utils/quizMode'

type Props = {
  mode: QuizMode
  /** 登録されている問題数 */
  registered: number
  onChange: (mode: QuizMode) => void
}

function modeLabel(mode: QuizMode, registered: number): string {
  if (mode === STANDARD_MODE) {
    return registered > 0 && registered < mode
      ? `標準（全${countQuestions(mode, registered)}問）`
      : `標準（${mode}問）`
  }
  return isModeAvailable(mode, registered)
    ? `${mode}問`
    : `${mode}問（あと${mode - registered}問必要）`
}

export function ModeSelector({ mode, registered, onChange }: Props) {
  return (
    <fieldset className="mode-selector">
      <legend>出題数</legend>
      {QUIZ_MODES.map((option) => (
        <label key={option}>
          <input
            type="radio"
            name="mode"
            checked={option === mode}
            disabled={!isModeAvailable(option, registered)}
            onChange={() => onChange(option)}
          />
          {modeLabel(option, registered)}
        </label>
      ))}
    </fieldset>
  )
}
