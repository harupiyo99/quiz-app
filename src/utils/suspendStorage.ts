import type { Answer, Question, QuizProgress } from '../types/quiz'
import { isRecord, parseAll, parseAnswer, parseQuestion } from './parseQuiz'

const STORAGE_KEY = 'quiz-app:suspended:v1'

function isAnswerFor(question: Question, answer: Answer): boolean {
  if (answer.questionId !== question.id) return false
  if (question.type === 'numeric') return answer.type === 'numeric'

  return (
    answer.type === 'choice' &&
    question.choices.some((choice) => choice.id === answer.choiceId)
  )
}

/** 古いデータは pendingAnswer の代わりに、選択肢の ID か null を selectedId に持つ */
function rawPendingAnswer(
  value: Record<string, unknown>,
  questionId: string,
): unknown {
  if (value.pendingAnswer !== undefined) return value.pendingAnswer
  return typeof value.selectedId === 'string'
    ? { questionId, choiceId: value.selectedId }
    : value.selectedId
}

/** 形式だけでなく、現在位置・解答・問題のつじつまが合うことも確認する */
function parseProgress(value: unknown): QuizProgress | null {
  if (!isRecord(value)) return null

  const questions = parseAll(value.questions, parseQuestion)
  const answers = parseAll(value.answers, parseAnswer)
  if (!questions || !answers) return null
  if (new Set(questions.map((question) => question.id)).size < questions.length)
    return null

  // 解答は出題順に1問ずつ増えるので、解答数と現在位置は必ず一致する
  const index = answers.length
  if (value.index !== index || index >= questions.length) return null
  if (!answers.every((answer, i) => isAnswerFor(questions[i], answer)))
    return null

  const rawPending = rawPendingAnswer(value, questions[index].id)
  if (rawPending === null) {
    return { questions, index, answers, pendingAnswer: null }
  }

  const pendingAnswer = parseAnswer(rawPending)
  if (!pendingAnswer || !isAnswerFor(questions[index], pendingAnswer))
    return null
  return { questions, index, answers, pendingAnswer }
}

/** 中断データがない・不正・読めない場合は null */
export function loadSuspended(): QuizProgress | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data: unknown = raw === null ? null : JSON.parse(raw)
    return parseProgress(data)
  } catch {
    return null
  }
}

/** 保存できたら true を返す */
export function saveSuspended(progress: QuizProgress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}

export function clearSuspended(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // localStorage が使えない環境では、消すデータもない
  }
}
