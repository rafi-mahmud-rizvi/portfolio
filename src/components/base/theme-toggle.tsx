import { useEffect, useState } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'

export type TTheme = 'system' | 'light' | 'dark'

export const THEME_STORAGE_KEY = 'portfolio-theme'

export const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system';
    var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`

function isValidTheme(value: string | null): value is TTheme {
  return value === 'system' || value === 'light' || value === 'dark'
}

function applyTheme(theme: TTheme) {
  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)

  const root = document.documentElement
  root.classList.toggle('dark', isDark)
  root.style.colorScheme = isDark ? 'dark' : 'light'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<TTheme>('system')

  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    const initialTheme: TTheme = isValidTheme(saved) ? saved : 'system'
    setTheme(initialTheme)
    applyTheme(initialTheme)
  }, [])

  useEffect(() => {
    if (theme !== 'system') return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemChange = () => applyTheme('system')

    mediaQuery.addEventListener('change', handleSystemChange)
    return () => mediaQuery.removeEventListener('change', handleSystemChange)
  }, [theme])

  function handleThemeChange(value: string) {
    if (!isValidTheme(value)) return
    setTheme(value)
    window.localStorage.setItem(THEME_STORAGE_KEY, value)
    applyTheme(value)
  }

  return (
    <Select value={theme} onValueChange={handleThemeChange}>
      <SelectTrigger
        size="sm"
        aria-label="Select theme"
        className="w-[110px] text-xs font-light text-muted-foreground cursor-pointer"
      >
        <SelectValue placeholder="Theme" />
      </SelectTrigger>
      <SelectContent align="end">
        <SelectItem value="system">
          <Monitor className="size-3.5" />
          System
        </SelectItem>
        <SelectItem value="light">
          <Sun className="size-3.5" />
          Light
        </SelectItem>
        <SelectItem value="dark">
          <Moon className="size-3.5" />
          Dark
        </SelectItem>
      </SelectContent>
    </Select>
  )
}
