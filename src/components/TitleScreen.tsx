import type { QuizRecord } from '../types/quiz'
import { RecordPanel } from './RecordPanel'

type Props = {
  hasQuestions: boolean
  record: QuizRecord
  canResume: boolean
  onStart: () => void
  onResume: () => void
  onEdit: () => void
  /** 削除できなければ false を返す */
  onResetRecord: () => boolean
}

export function TitleScreen({
  hasQuestions,
  record,
  canResume,
  onStart,
  onResume,
  onEdit,
  onResetRecord,
}: Props) {
  return (
    <main className="screen screen-center">
      <h1>クイズ</h1>
      {!hasQuestions && <p>問題がありません。追加してください</p>}
      <RecordPanel record={record} onReset={onResetRecord} />
      <button
        type="button"
        className="button-primary"
        disabled={!hasQuestions}
        onClick={onStart}
      >
        スタート
      </button>
      <button
        type="button"
        className="button-secondary"
        disabled={!canResume}
        onClick={onResume}
      >
        続きから
      </button>
      <button type="button" className="button-secondary" onClick={onEdit}>
        問題を編集
      </button>
    </main>
  )
}
