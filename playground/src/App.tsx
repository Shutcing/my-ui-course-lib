import { useState } from 'react'
import { Button, ThemeContext, ThemeProvider } from 'my-ui-course-library'
import type { ButtonSize, ButtonState, ButtonVariant, ThemeMode } from 'my-ui-course-library'
import './App.css'

const VARIANTS: ButtonVariant[] = ['fill', 'outline', 'text']

const SIZES: ButtonSize[] = ['s', 'm', 'l']

const STATES: { id: ButtonState; title: string }[] = [
  { id: 'default', title: 'default' },
  { id: 'hover', title: ':hover' },
  { id: 'active', title: ':active' },
  { id: 'disabled', title: 'disabled' },
]

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 6.5H14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 1V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10.5 1V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function App() {
  const [theme, setTheme] = useState<ThemeMode>('light')

  return (
    <ThemeProvider theme={theme}>
      <main className="page">
        <div className="themeSwitch">
          <Button
            size="s"
            variant={theme === 'light' ? 'fill' : 'outline'}
            onClick={() => setTheme('light')}
          >
            Light
          </Button>
          <Button
            size="s"
            variant={theme === 'dark' ? 'fill' : 'outline'}
            onClick={() => setTheme('dark')}
          >
            Dark
          </Button>
        </div>

        <div className="card">
          <table className="sheet">
            <colgroup>
              <col className="colVariant" />
              <col className="colSize" />
              <col className="colState" span={STATES.length} />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">variant</th>
                <th scope="col">size</th>
                {STATES.map(({ id, title }) => (
                  <th key={id} scope="col">
                    {title}
                  </th>
                ))}
              </tr>
            </thead>
            {VARIANTS.map((variant) => (
              <tbody key={variant}>
                {SIZES.map((size, index) => (
                  <tr key={size}>
                    {index === 0 && (
                      <th scope="rowgroup" rowSpan={SIZES.length}>
                        {variant}
                      </th>
                    )}
                    <td className="size">{size.toUpperCase()}</td>
                    {STATES.map(({ id }) => (
                      <td key={id}>
                        <Button variant={variant} size={size} state={id}>
                          Кнопка
                        </Button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        <div className="card">
          <div className="themeExamples">
            <div className="themeRow">
              <Button size="s">Обычная кнопка (S)</Button>

              <ThemeContext
                tokens={{
                  buttonSmallPaddingX: '32px',
                }}
              >
                <Button size="s">Увеличенный paddingX (S)</Button>
              </ThemeContext>
            </div>

            <div className="themeRow">
              <Button size="s" variant="outline" icon={<CalendarIcon />}>
                Сегодня
              </Button>

              <Button size="s" variant="outline">
                Сегодня
              </Button>
            </div>

            <ThemeContext
              tokens={{
                buttonBorderRadius: '999px',
                buttonFillBackground: '#2563eb',
                buttonFillBackgroundHover: '#1d4ed8',
                buttonFillBackgroundActive: '#1e40af',
                buttonOutlineColor: '#2563eb',
                buttonOutlineBackgroundHover: '#eff6ff',
                buttonOutlineBackgroundActive: '#dbeafe',
                buttonTextColor: '#2563eb',
                buttonTextBackgroundHover: '#eff6ff',
                buttonTextBackgroundActive: '#dbeafe',
              }}
            >
              <div className="themeRow">
                <Button variant="fill">Brand Fill</Button>
                <Button variant="outline">Brand Outline</Button>
                <Button variant="text">Brand Text</Button>
                <Button variant="fill" disabled>
                  Brand Disabled
                </Button>
              </div>
            </ThemeContext>
          </div>
        </div>
      </main>
    </ThemeProvider>
  )
}

export default App
