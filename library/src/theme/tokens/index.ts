import { defaultButtonTokens } from './buttonTokens'

export const defaultThemeTokens = {
  ...defaultButtonTokens,
}

export type ThemeTokens = typeof defaultThemeTokens
export type ThemeTokenName = keyof ThemeTokens
export type ThemeTokenOverrides = Partial<ThemeTokens>
