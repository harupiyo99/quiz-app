import type { Theme } from '../types/theme'

// index.html の初期化スクリプトも同じキーを参照している
const STORAGE_KEY = 'quiz-app:theme'

/** 未選択・不正な値・読めない場合は null（OS の設定に従う） */
export function loadTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // 保存できなくても、表示中の切り替えは有効にする
  }
}
