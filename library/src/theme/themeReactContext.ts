import { createContext, useContext } from 'react'
import type { ThemeTokenOverrides } from './tokens'

export const ThemeReactContext = createContext<ThemeTokenOverrides>({})

export function useThemeTokens(): ThemeTokenOverrides {
  return useContext(ThemeReactContext)
}
