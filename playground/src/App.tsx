import { Button, ThemeContext } from 'my-ui-course-library'
import type { ButtonSize, ButtonState, ButtonVariant } from 'my-ui-course-library'
import './App.css'

const VARIANTS: ButtonVariant[] = ['fill', 'outline', 'text']

const SIZES: ButtonSize[] = ['s', 'm', 'l']

const STATES: { id: ButtonState; title: string }[] = [
  { id: 'default', title: 'default' },
  { id: 'hover', title: ':hover' },
  { id: 'active', title: ':active' },
  { id: 'disabled', title: 'disabled' },
]

function App() {
  return (
    <main className="page">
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
  )
}

export default App
