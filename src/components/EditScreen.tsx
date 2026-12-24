import { useEffect, useRef, useState } from 'react'
import type { Question } from '../types/quiz'
import { correctText } from '../utils/answerText'
import { QuestionForm } from './QuestionForm'

type Props = {
  questions: Question[]
  saveFailed: boolean
  onSave: (question: Question) => void
  onDelete: (id: string) => void
  onLoadSamples: () => void
  onBackToTitle: () => void
}

type FormTarget = { question: Question | null }

export function EditScreen({
  questions,
  saveFailed,
  onSave,
  onDelete,
  onLoadSamples,
  onBackToTitle,
}: Props) {
  // null の間は一覧、それ以外はフォームを表示する
  const [formTarget, setFormTarget] = useState<FormTarget | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const isListVisible = formTarget === null

  // 一覧に戻ったときや削除後に、キーボードの位置を見失わないようにする
  useEffect(() => {
    if (isListVisible) headingRef.current?.focus({ preventScroll: true })
  }, [isListVisible, questions.length])

  const confirmDelete = (question: Question) => {
    if (window.confirm(`「${question.text}」を削除しますか？`)) {
      onDelete(question.id)
    }
  }

  return (
    <main className="screen">
      <h1 ref={headingRef} tabIndex={-1} className="edit-title">
        問題の編集
      </h1>
      {saveFailed && (
        <p role="alert" className="text-wrong">
          保存できませんでした。ページを閉じると変更が失われます
        </p>
      )}
      {formTarget ? (
        <QuestionForm
          question={formTarget.question}
          onSave={(question) => {
            onSave(question)
            setFormTarget(null)
          }}
          onCancel={() => setFormTarget(null)}
        />
      ) : (
        <>
          <div className="actions">
            <button
              type="button"
              className="button-primary"
              onClick={() => setFormTarget({ question: null })}
            >
              問題を追加
            </button>
            <button
              type="button"
              className="button-secondary"
              onClick={onBackToTitle}
            >
              タイトルへ戻る
            </button>
          </div>
          {questions.length === 0 ? (
            <>
              <p>問題がありません</p>
              <button
                type="button"
                className="button-secondary"
                onClick={onLoadSamples}
              >
                サンプル問題を読み込む
              </button>
            </>
          ) : (
            <>
              <p>登録数: {questions.length}問</p>
              <ul className="result-list">
                {questions.map((question) => (
                  <li key={question.id}>
                    <p className="result-question">{question.text}</p>
                    <p>正解: {correctText(question)}</p>
                    <div className="item-actions">
                      <button
                        type="button"
                        className="button-secondary"
                        aria-label={`「${question.text}」を編集`}
                        onClick={() => setFormTarget({ question })}
                      >
                        編集
                      </button>
                      <button
                        type="button"
                        className="button-secondary"
                        aria-label={`「${question.text}」を削除`}
                        onClick={() => confirmDelete(question)}
                      >
                        削除
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </main>
  )
}
