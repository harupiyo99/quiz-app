import type { Theme } from '../types/theme'

type Props = {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: Props) {
  const isDark = theme === 'dark'
  const label = isDark ? 'ライトモードに切り替え' : 'ダークモードに切り替え'

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={onToggle}
    >
      {/* \uFE0E は絵文字ではなく記号として表示させる指定 */}
      <span aria-hidden="true">{isDark ? '☀\uFE0E' : '☾\uFE0E'}</span>
    </button>
  )
}
