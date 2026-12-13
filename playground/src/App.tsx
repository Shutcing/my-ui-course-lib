import { useState } from 'react'
import {
  Button,
  Calendar,
  CalendarIcon,
  LocaleContext,
  ThemeContext,
  ThemeProvider,
  arEG,
  enUS,
  ruRU,
} from 'my-ui-course-library'
import type {
  ButtonSize,
  ButtonState,
  ButtonVariant,
  Locale,
  ThemeMode,
} from 'my-ui-course-library'
import './App.css'

const VARIANTS: ButtonVariant[] = ['fill', 'outline', 'text']

const SIZES: ButtonSize[] = ['s', 'm', 'l']

const STATES: { id: ButtonState; title: string }[] = [
  { id: 'default', title: 'default' },
  { id: 'hover', title: ':hover' },
  { id: 'active', title: ':active' },
  { id: 'disabled', title: 'disabled' },
]

const LOCALES: { id: string; title: string; locale: Locale }[] = [
  { id: 'ru', title: 'ru-RU', locale: ruRU },
  { id: 'en', title: 'en-US', locale: enUS },
  { id: 'ar', title: 'ar-EG', locale: arEG },
]

function shiftDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

const NOW = new Date()
const DEMO_TODAY = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate())
const MIN_DATE = shiftDays(DEMO_TODAY, -5)
const MAX_DATE = shiftDays(DEMO_TODAY, 25)

function formatShortDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

function App() {
  const [theme, setTheme] = useState<ThemeMode>('light')
  const [localeId, setLocaleId] = useState('ru')
  const [constrained, setConstrained] = useState(false)
  const [date, setDate] = useState<Date | null>(null)

  const locale = LOCALES.find((item) => item.id === localeId)?.locale ?? ruRU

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
          <div className="calendarExample">
            <div className="themeRow">
              {LOCALES.map(({ id, title }) => (
                <Button
                  key={id}
                  size="s"
                  variant={localeId === id ? 'fill' : 'outline'}
                  onClick={() => setLocaleId(id)}
                >
                  {title}
                </Button>
              ))}

              <Button
                size="s"
                variant={constrained ? 'fill' : 'outline'}
                onClick={() => setConstrained((value) => !value)}
              >
                Constraints: {constrained ? 'on' : 'off'}
              </Button>
            </div>

            <LocaleContext value={locale}>
              <div dir={locale.dir}>
                <Calendar
                  value={date}
                  onValueChange={setDate}
                  minDate={constrained ? MIN_DATE : undefined}
                  maxDate={constrained ? MAX_DATE : undefined}
                  isDateDisabled={
                    constrained ? (day) => day.getDay() === 1 : undefined
                  }
                />
              </div>
            </LocaleContext>

            <p className="calendarHint">
              {constrained
                ? `${formatShortDate(MIN_DATE, locale.locale)} — ${formatShortDate(MAX_DATE, locale.locale)} · Mon — disabled`
                : 'No min/max · all days available'}
            </p>
          </div>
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
