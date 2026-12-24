import type { QuizMode } from '../types/quiz'

/** 問題が足りなくても、1問以上あれば全件で遊べる標準モード */
export const STANDARD_MODE: QuizMode = 5

/** 小さい順に並べる */
export const QUIZ_MODES: readonly QuizMode[] = [STANDARD_MODE, 10, 15, 30]

export function isModeAvailable(mode: QuizMode, registered: number): boolean {
  return mode === STANDARD_MODE ? registered > 0 : registered >= mode
}

/** 選んだモードに問題数が足りなければ、それより小さい中で最大の選べるモードにする */
export function resolveMode(selected: QuizMode, registered: number): QuizMode {
  return (
    QUIZ_MODES.filter(
      (mode) => mode <= selected && isModeAvailable(mode, registered),
    ).at(-1) ?? STANDARD_MODE
  )
}

/** 実際の出題数 */
export function countQuestions(mode: QuizMode, registered: number): number {
  return Math.min(mode, registered)
}
