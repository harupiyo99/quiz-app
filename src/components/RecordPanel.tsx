import { useEffect, useRef, useState } from 'react'
import type { QuizRecord } from '../types/quiz'
import { ConfirmDialog } from './ConfirmDialog'
import { RecordRow } from './RecordRow'

type Props = {
  record: QuizRecord
  /** 削除できなければ false を返す */
  onReset: () => boolean
}

export function RecordPanel({ record, onReset }: Props) {
  const { best, last } = record
  const [isConfirming, setIsConfirming] = useState(false)
  const [resetResult, setResetResult] = useState<'done' | 'failed' | null>(null)
  const panelRef = useRef<HTMLElement>(null)

  // リセット後はボタンが無効になるので、キーボードの位置を枠へ移す
  useEffect(() => {
    if (resetResult === 'done') panelRef.current?.focus()
  }, [resetResult])

  const lastLabel = last
    ? `前回（${new Date(last.playedAt).toLocaleDateString('ja-JP')}）`
    : '前回'

  return (
    <section
      ref={panelRef}
      tabIndex={-1}
      className="record-panel"
      aria-label="結果の記録"
    >
      <dl>
        <RecordRow label="最高結果" result={best} />
        <RecordRow label={lastLabel} result={last} />
      </dl>
      <button
        type="button"
        className="button-secondary"
        disabled={!best && !last}
        onClick={() => setIsConfirming(true)}
      >
        結果をリセット
      </button>
      {resetResult === 'done' && <p role="status">結果をリセットしました</p>}
      {resetResult === 'failed' && (
        <p role="alert" className="text-wrong">
          結果を削除できませんでした
        </p>
      )}
      {isConfirming && (
        <ConfirmDialog
          message="最高結果と前回の結果を削除しますか？問題と中断データは残ります"
          onConfirm={() => {
            setIsConfirming(false)
            setResetResult(onReset() ? 'done' : 'failed')
          }}
          onCancel={() => setIsConfirming(false)}
        />
      )}
    </section>
  )
}
