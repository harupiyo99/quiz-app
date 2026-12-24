import type { QuizMode } from '../types/quiz'
import { QUIZ_MODES, STANDARD_MODE } from './quizMode'

const STORAGE_KEY = 'quiz-app:mode'

/** 未選択・不正な値・読めない場合は標準モード */
export function loadMode(): QuizMode {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return QUIZ_MODES.find((mode) => String(mode) === raw) ?? STANDARD_MODE
  } catch {
    return STANDARD_MODE
  }
}

export function saveMode(mode: QuizMode): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(mode))
  } catch {
    // 保存できなくても、表示中の選択は有効にする
  }
}
