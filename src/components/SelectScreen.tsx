import { useEffect, useRef } from 'react'
import type { QuizMode } from '../types/quiz'
import { ModeSelector } from './ModeSelector'

type Props = {
  /** 登録されている問題数 */
  registered: number
  mode: QuizMode
  /** 今のモードで実際に出題される数 */
  questionCount: number
  onChangeMode: (mode: QuizMode) => void
  onStart: () => void
  onBack: () => void
}

export function SelectScreen({
  registered,
  mode,
  questionCount,
  onChangeMode,
  onStart,
  onBack,
}: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  // 画面が変わったことを、キーボードや読み上げの位置でも伝える
  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <main className="screen screen-center">
      <h1 ref={headingRef} tabIndex={-1} className="screen-title">
        問題数を選択
      </h1>
      <p>全{questionCount}問に挑戦しよう</p>
      <ModeSelector
        mode={mode}
        registered={registered}
        onChange={onChangeMode}
      />
      <div className="actions">
        <button type="button" className="button-primary" onClick={onStart}>
          開始
        </button>
        <button type="button" className="button-secondary" onClick={onBack}>
          戻る
        </button>
      </div>
    </main>
  )
}
