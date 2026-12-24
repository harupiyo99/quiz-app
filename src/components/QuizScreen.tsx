import { useEffect, useRef, useState } from 'react'
import type { Answer, Question } from '../types/quiz'
import { correctText } from '../utils/answerText'
import { isCorrect } from '../utils/score'
import { ChoiceAnswer } from './ChoiceAnswer'
import { ConfirmDialog } from './ConfirmDialog'
import { NumericAnswer } from './NumericAnswer'

type Props = {
  question: Question
  questionNumber: number
  total: number
  /** この問題への解答。未解答なら null */
  pendingAnswer: Answer | null
  onAnswer: (answer: Answer) => void
  onNext: () => void
  /** 保存できなければ false を返す */
  onSuspend: () => boolean
  onQuit: () => void
}

export function QuizScreen({
  question,
  questionNumber,
  total,
  pendingAnswer,
  onAnswer,
  onNext,
  onSuspend,
  onQuit,
}: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [isConfirmingQuit, setIsConfirmingQuit] = useState(false)
  const [suspendFailed, setSuspendFailed] = useState(false)
  const answered = pendingAnswer !== null
  const correct = answered && isCorrect(question, pendingAnswer)

  // 問題が変わったら、キーボードや読み上げの位置を問題文に戻す
  useEffect(() => {
    headingRef.current?.focus()
  }, [question.id])

  return (
    <main className="screen">
      <p>
        第{questionNumber}問 / 全{total}問
      </p>
      <progress
        className="quiz-progress"
        aria-label="進捗"
        value={questionNumber}
        max={total}
      />
      <h2 ref={headingRef} tabIndex={-1} className="question-text">
        {question.text}
      </h2>
      {question.type === 'choice' ? (
        <ChoiceAnswer
          question={question}
          selectedId={
            pendingAnswer?.type === 'choice' ? pendingAnswer.choiceId : null
          }
          onSelect={(choiceId) =>
            onAnswer({ type: 'choice', questionId: question.id, choiceId })
          }
        />
      ) : (
        <NumericAnswer
          key={question.id}
          answeredValue={
            pendingAnswer?.type === 'numeric' ? pendingAnswer.value : null
          }
          correct={correct}
          onAnswer={(value) =>
            onAnswer({ type: 'numeric', questionId: question.id, value })
          }
        />
      )}
      <div className="feedback" role="status">
        {answered && (
          <>
            <p className={correct ? 'text-correct' : 'text-wrong'}>
              {correct
                ? '正解！'
                : `不正解… 正解は「${correctText(question)}」`}
            </p>
            {question.explanation && <p>{question.explanation}</p>}
          </>
        )}
      </div>
      {answered && (
        <button
          type="button"
          className="button-primary"
          autoFocus
          onClick={onNext}
        >
          {questionNumber < total ? '次へ' : '結果を見る'}
        </button>
      )}
      {suspendFailed && (
        <p role="alert" className="text-wrong">
          進行状況を保存できなかったため、中断できませんでした
        </p>
      )}
      <div className="actions quiz-menu">
        <button
          type="button"
          className="button-secondary"
          onClick={() => setSuspendFailed(!onSuspend())}
        >
          中断する
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={() => setIsConfirmingQuit(true)}
        >
          タイトルに戻る
        </button>
      </div>
      {isConfirmingQuit && (
        <ConfirmDialog
          message="本当に辞めますか"
          onConfirm={onQuit}
          onCancel={() => setIsConfirmingQuit(false)}
        />
      )}
    </main>
  )
}
