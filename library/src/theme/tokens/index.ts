import { darkButtonTokens, defaultButtonTokens } from './buttonTokens'
import { darkCalendarTokens, defaultCalendarTokens } from './calendarTokens'

export const defaultThemeTokens = {
  ...defaultButtonTokens,
  ...defaultCalendarTokens,
}

export type ThemeTokens = typeof defaultThemeTokens
export type ThemeTokenName = keyof ThemeTokens
export type ThemeTokenOverrides = Partial<ThemeTokens>

export const darkThemeTokens = {
  ...darkButtonTokens,
  ...darkCalendarTokens,
} satisfies ThemeTokens
