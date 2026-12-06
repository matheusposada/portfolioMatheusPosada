import { useCallback, useEffect, useState } from 'react'
import type { Theme } from '../constants/theme'
import { applyThemeToDocument, getOppositeTheme, readStoredTheme, storeTheme } from '../utils/theme'

interface ThemeState {
  theme: Theme
  toggleTheme: () => void
}

export function useTheme(): ThemeState {
  const [theme, setTheme] = useState<Theme>(readStoredTheme)

  useEffect(() => {
    applyThemeToDocument(theme)
    storeTheme(theme)
  }, [theme])

  const toggleTheme = useCallback((): void => setTheme(getOppositeTheme), [])

  return { theme, toggleTheme }
}
