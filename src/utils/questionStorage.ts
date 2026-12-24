import type { Question } from '../types/quiz'
import { parseQuestion } from './parseQuiz'

const STORAGE_KEY = 'quiz-app:questions:v1'

/**
 * 保存済みの問題を返す。不正な問題や ID が重複する問題は除外する。
 * 未保存・壊れている・読めない場合は null（空の一覧 [] とは区別する）
 */
export function loadQuestions(): Question[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data: unknown = raw === null ? null : JSON.parse(raw)
    if (!Array.isArray(data)) return null

    const items: unknown[] = data
    const questions = new Map<string, Question>()
    for (const item of items) {
      const question = parseQuestion(item)
      if (question && !questions.has(question.id)) {
        questions.set(question.id, question)
      }
    }
    // 中身がすべて不正なら、ユーザーが空にした一覧ではなく破損とみなす
    if (items.length > 0 && questions.size === 0) return null
    return [...questions.values()]
  } catch {
    return null
  }
}

/** 保存できたら true を返す */
export function saveQuestions(questions: readonly Question[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions))
    return true
  } catch {
    return false
  }
}
