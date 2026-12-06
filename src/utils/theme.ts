import { DEFAULT_THEME, THEME_STORAGE_KEY, type Theme } from '../constants/theme'

function isTheme(value: string | null): value is Theme {
  return value === 'night' || value === 'day'
}

export function readStoredTheme(): Theme {
  try {
    const storedValue = localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(storedValue) ? storedValue : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME
  }
}

export function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Sem armazenamento (ex.: modo privado restrito), o tema só não é lembrado
  }
}

export function applyThemeToDocument(theme: Theme): void {
  document.documentElement.dataset.theme = theme
}

export function getOppositeTheme(theme: Theme): Theme {
  return theme === 'night' ? 'day' : 'night'
}
