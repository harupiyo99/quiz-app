import type { Answer, Question, QuizResult } from '../types/quiz'

/** 種類や問題が食い違う解答は不正解とする */
export function isCorrect(question: Question, answer: Answer): boolean {
  if (answer.questionId !== question.id) return false

  if (question.type === 'choice') {
    return (
      answer.type === 'choice' && answer.choiceId === question.correctChoiceId
    )
  }
  return (
    answer.type === 'numeric' &&
    question.min <= answer.value &&
    answer.value <= question.max
  )
}

export function calculateScore(
  questions: readonly Question[],
  answers: readonly Answer[],
): number {
  return questions.filter((question) =>
    answers.some((answer) => isCorrect(question, answer)),
  ).length
}

/** 表示用の正答率。四捨五入した整数（%）で返す */
export function accuracyPercent(result: QuizResult): number {
  return Math.round((result.score / result.total) * 100)
}

/** 正答率 → 問題数の順に比べ、高い方を返す。どちらも同じなら先の記録を残す */
export function pickBest(
  current: QuizResult | null,
  next: QuizResult,
): QuizResult {
  if (!current) return next

  // score / total の比較を、小数の誤差が出ない掛け算で行う
  const diff = next.score * current.total - current.score * next.total
  if (diff !== 0) return diff > 0 ? next : current
  return next.total > current.total ? next : current
}
