'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

type ThemeContextType = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

const STORAGE_KEY = 'microblog-theme'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const stored = localStorage.getItem(STORAGE_KEY) as Theme | null
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ theme: Theme; mounted: boolean }>({
    theme: 'light',
    mounted: false,
  })

  useEffect(() => {
    const theme = getInitialTheme()
    document.documentElement.classList.toggle('dark', theme === 'dark')
    queueMicrotask(() => setState({ theme, mounted: true }))
  }, [])

  const setTheme = (newTheme: Theme) => {
    setState((s) => ({ ...s, theme: newTheme }))
    localStorage.setItem(STORAGE_KEY, newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  const toggleTheme = () => {
    const next = state.theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
  }

  if (!state.mounted) return <>{children}</>

  return (
    <ThemeContext.Provider
      value={{ theme: state.theme, setTheme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextType | undefined {
  return useContext(ThemeContext)
}
