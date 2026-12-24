import type { QuizRecord, QuizResult } from '../types/quiz'

const STORAGE_KEY = 'quiz-app:v1'

function isQuizResult(value: unknown): value is QuizResult {
  return (
    typeof value === 'object' &&
    value !== null &&
    'score' in value &&
    'total' in value &&
    'playedAt' in value &&
    typeof value.score === 'number' &&
    typeof value.total === 'number' &&
    Number.isInteger(value.score) &&
    Number.isInteger(value.total) &&
    value.total > 0 &&
    value.score >= 0 &&
    value.score <= value.total &&
    typeof value.playedAt === 'string' &&
    !Number.isNaN(Date.parse(value.playedAt))
  )
}

/** 保存データがない・壊れている・読めない場合は「記録なし」を返す */
export function loadRecord(): QuizRecord {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data: unknown = raw === null ? null : JSON.parse(raw)
    if (typeof data === 'object' && data !== null) {
      // 片方だけ壊れている場合は、無事な方を残す
      return {
        best: 'best' in data && isQuizResult(data.best) ? data.best : null,
        last: 'last' in data && isQuizResult(data.last) ? data.last : null,
      }
    }
  } catch {
    // JSON が不正、または localStorage が使えない
  }
  return { best: null, last: null }
}

export function saveRecord(record: QuizRecord): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record))
  } catch {
    // 容量超過やブラウザ設定で保存できなくても、クイズは続行する
  }
}

/** 結果の記録だけを削除する。問題・中断データ・設定は別のキーなので残る。削除できたら true を返す */
export function clearRecord(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch {
    return false
  }
}
