import { useLayoutEffect, useState, useSyncExternalStore } from 'react'
import type { Theme } from '../types/theme'
import { loadTheme, saveTheme } from '../utils/themeStorage'

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')

function subscribe(onChange: () => void) {
  darkQuery.addEventListener('change', onChange)
  return () => darkQuery.removeEventListener('change', onChange)
}

export function useTheme() {
  const [selected, setSelected] = useState(loadTheme)
  const prefersDark = useSyncExternalStore(subscribe, () => darkQuery.matches)
  const theme: Theme = selected ?? (prefersDark ? 'dark' : 'light')

  // 未選択の間は属性を付けず、CSS 側で OS の設定に従わせる
  useLayoutEffect(() => {
    if (selected) document.documentElement.dataset.theme = selected
  }, [selected])

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setSelected(next)
    saveTheme(next)
  }

  return { theme, toggleTheme }
}
