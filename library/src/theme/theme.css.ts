import { createGlobalTheme, createTheme, style } from '@vanilla-extract/css'
import { darkThemeTokens, defaultThemeTokens } from './tokens'

export const [defaultThemeClass, themeVariables] = createTheme(defaultThemeTokens)

createGlobalTheme(':root', themeVariables, defaultThemeTokens)

createGlobalTheme('[data-theme="dark"]', themeVariables, darkThemeTokens)

export const themeScope = style({
  display: 'contents',
})
