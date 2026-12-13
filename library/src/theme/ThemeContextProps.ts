import type { ReactNode } from 'react'
import type { ThemeTokenOverrides } from './tokens'

export interface ThemeContextProps {
  tokens?: ThemeTokenOverrides
  className?: string
  children: ReactNode
}
