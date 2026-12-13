import type { ReactNode } from 'react'
import type { ThemeMode } from './themeMode'

export interface ThemeProviderProps {
  theme: ThemeMode
  className?: string
  children: ReactNode
}
