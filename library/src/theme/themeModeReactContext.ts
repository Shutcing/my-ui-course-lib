import { createContext, useContext } from 'react'
import type { ThemeMode } from './themeMode'

export const ThemeModeReactContext = createContext<ThemeMode>('light')

export function useThemeMode(): ThemeMode {
  return useContext(ThemeModeReactContext)
}
