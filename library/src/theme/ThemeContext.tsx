import { assignInlineVars } from '@vanilla-extract/dynamic'
import { useContext, useMemo } from 'react'
import type { CSSProperties } from 'react'
import { themeScope, themeVariables } from './theme.css'
import type { ThemeContextProps } from './ThemeContextProps'
import { ThemeReactContext } from './themeReactContext'
import type { ThemeTokenName, ThemeTokenOverrides } from './tokens'

function buildThemeInlineStyle(tokens?: ThemeTokenOverrides): CSSProperties | undefined {
  if (!tokens) {
    return undefined
  }

  const variableAssignments: Record<string, string> = {}

  for (const [tokenName, tokenValue] of Object.entries(tokens)) {
    if (tokenValue === undefined) {
      continue
    }

    const cssVariable = themeVariables[tokenName as ThemeTokenName]
    if (cssVariable) {
      variableAssignments[cssVariable] = tokenValue
    }
  }

  if (Object.keys(variableAssignments).length === 0) {
    return undefined
  }

  return assignInlineVars(variableAssignments) as CSSProperties
}

export function ThemeContext({ tokens, className, children }: ThemeContextProps) {
  const parentTokens = useContext(ThemeReactContext)

  const resolvedTokens = useMemo(
    () => (tokens ? { ...parentTokens, ...tokens } : parentTokens),
    [parentTokens, tokens],
  )

  const inlineStyle = useMemo(() => buildThemeInlineStyle(tokens), [tokens])

  return (
    <ThemeReactContext value={resolvedTokens}>
      <div
        className={[themeScope, className].filter(Boolean).join(' ')}
        style={inlineStyle}
      >
        {children}
      </div>
    </ThemeReactContext>
  )
}
