import type { Answer, Question, QuizResult } from '../types/quiz'
import { answerText, correctText } from '../utils/answerText'
import { calculateScore, isCorrect } from '../utils/score'
import { RecordRow } from './RecordRow'

type Props = {
  questions: Question[]
  answers: Answer[]
  best: QuizResult | null
  onRetry: () => void
  onBackToTitle: () => void
}

export function ResultScreen({
  questions,
  answers,
  best,
  onRetry,
  onBackToTitle,
}: Props) {
  const score = calculateScore(questions, answers)

  return (
    <main className="screen">
      <h1>結果</h1>
      <p className="score">
        {questions.length}問中 <strong>{score}</strong>問正解
      </p>
      <dl className="record-panel">
        <RecordRow label="最高結果" result={best} />
      </dl>
      <ol className="result-list">
        {questions.map((question) => {
          const answer = answers.find((item) => item.questionId === question.id)
          const correct = answer !== undefined && isCorrect(question, answer)

          return (
            <li key={question.id}>
              <p className="result-question">{question.text}</p>
              <p className={correct ? 'text-correct' : 'text-wrong'}>
                {correct ? '○ 正解' : '× 不正解'}（あなたの回答:{' '}
                {answer && answerText(question, answer)}）
              </p>
              {!correct && <p>正解: {correctText(question)}</p>}
            </li>
          )
        })}
      </ol>
      <div className="actions">
        <button type="button" className="button-primary" onClick={onRetry}>
          もう一度挑戦
        </button>
        <button type="button" className="button-secondary" onClick={onBackToTitle}>
          タイトルへ戻る
        </button>
      </div>
    </main>
  )
}
