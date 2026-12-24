import type { QuizResult } from '../types/quiz'
import { accuracyPercent } from '../utils/score'

type Props = {
  label: string
  /** 記録がなければ null */
  result: QuizResult | null
}

/** 見出しを左、結果を右端に表示する1行。<dl> の中で使う */
export function RecordRow({ label, result }: Props) {
  return (
    <div className="record-row">
      <dt>{label}</dt>
      <dd>
        {result ? (
          <>
            <strong>{accuracyPercent(result)}%</strong>
            <span>
              {result.total}問中{result.score}問正解
            </span>
          </>
        ) : (
          '未記録'
        )}
      </dd>
    </div>
  )
}
