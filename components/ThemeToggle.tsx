'use client'

import { useTheme } from './ThemeProvider'

export function ThemeToggle() {
  const ctx = useTheme()
  if (!ctx) return null
  const { theme, toggleTheme } = ctx
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      }
      className="group inline-flex h-8 w-14 items-center rounded-full border-2 border-black bg-stone-200 px-1 transition-colors hover:shadow-[3px_3px_0px_#000] dark:border-white dark:bg-stone-700 dark:hover:shadow-[3px_3px_0px_#fff]"
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full border border-black bg-white text-black transition-transform dark:border-white dark:bg-stone-800 dark:text-white ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 1 0 9.8 9.8z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M12 4.5a1 1 0 0 1 1 1V7a1 1 0 1 1-2 0V5.5a1 1 0 0 1 1-1zm0 12a1 1 0 0 1 1 1V19a1 1 0 1 1-2 0v-1.5a1 1 0 0 1 1-1zm7.5-5.5a1 1 0 0 1 0 2H18a1 1 0 1 1 0-2h1.5zm-12 0a1 1 0 1 1 0 2H6a1 1 0 1 1 0-2h1.5zm9.19-4.69a1 1 0 1 1 1.42 1.42l-1.06 1.06a1 1 0 0 1-1.42-1.42l1.06-1.06zm-9.38 9.38a1 1 0 0 1 1.42 1.42l-1.06 1.06a1 1 0 0 1-1.42-1.42l1.06-1.06zm10.44 1.06a1 1 0 0 1-1.42 1.42l-1.06-1.06a1 1 0 1 1 1.42-1.42l1.06 1.06zM8.37 8.37a1 1 0 1 1-1.42 1.42L5.89 8.73a1 1 0 0 1 1.42-1.42l1.06 1.06zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
          </svg>
        )}
      </span>
    </button>
  )
}
