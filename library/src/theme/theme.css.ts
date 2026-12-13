import { createGlobalTheme, createTheme, style } from '@vanilla-extract/css'
import { defaultThemeTokens } from './tokens'

export const [defaultThemeClass, themeVariables] = createTheme(defaultThemeTokens)

createGlobalTheme(':root', themeVariables, defaultThemeTokens)

export const themeScope = style({
  display: 'contents',
})
