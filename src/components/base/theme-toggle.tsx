import { useEffect, useState } from 'react'
import { cn } from 'cn'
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
const THEME_CHANGE_EVENT = 'portfolio-theme-change'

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

/**
 * Reads, updates, and synchronizes the persisted theme preference across UI controls.
 */
export function useThemePreference() {
  const [theme, setTheme] = useState<TTheme>('system')

  useEffect(() => {
    const syncFromStorage = () => {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      const nextTheme: TTheme = isValidTheme(saved) ? saved : 'system'
      setTheme(nextTheme)
      applyTheme(nextTheme)
    }

    syncFromStorage()
    window.addEventListener(THEME_CHANGE_EVENT, syncFromStorage)
    window.addEventListener('storage', syncFromStorage)
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, syncFromStorage)
      window.removeEventListener('storage', syncFromStorage)
    }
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
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
  }

  return { theme, setTheme: handleThemeChange }
}

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useThemePreference()

  return (
    <Select value={theme} onValueChange={setTheme}>
      <SelectTrigger
        size="sm"
        aria-label="Select theme"
        className={cn(
          'w-[110px] text-xs font-light text-muted-foreground cursor-pointer',
          className,
        )}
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
