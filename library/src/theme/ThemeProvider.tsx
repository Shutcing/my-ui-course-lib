import { themeScope } from './theme.css'
import type { ThemeProviderProps } from './ThemeProviderProps'
import { ThemeModeReactContext } from './themeModeReactContext'

export function ThemeProvider({ theme, className, children }: ThemeProviderProps) {
  return (
    <ThemeModeReactContext value={theme}>
      <div
        data-theme={theme}
        className={[themeScope, className].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </ThemeModeReactContext>
  )
}
