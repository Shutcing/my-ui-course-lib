import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { CalendarIcon } from '../../icons'
import { ThemeContext } from '../../theme'
import { Button } from './Button'
import type { ButtonSize, ButtonState, ButtonVariant } from './ButtonProps'
import './Button.stories.css'

const VARIANTS: ButtonVariant[] = ['fill', 'outline', 'text']
const SIZES: ButtonSize[] = ['s', 'm', 'l']
const STATES: { identifier: ButtonState; title: string }[] = [
  { identifier: 'default', title: 'default' },
  { identifier: 'hover', title: ':hover' },
  { identifier: 'active', title: ':active' },
  { identifier: 'disabled', title: 'disabled' },
]

const meta = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Кнопка',
    variant: 'fill',
    size: 'm',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: VARIANTS,
    },
    size: {
      control: 'inline-radio',
      options: SIZES,
    },
    disabled: {
      control: 'boolean',
    },
    state: {
      control: 'select',
      options: [undefined, 'default', 'hover', 'active', 'disabled'],
    },
    icon: {
      control: false,
    },
    ref: {
      table: { disable: true },
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const VariantsMatrix: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: (args) => (
    <div className="buttonStoryCard">
      <table className="buttonStorySheet">
        <colgroup>
          <col className="buttonStoryColumnVariant" />
          <col className="buttonStoryColumnSize" />
          <col className="buttonStoryColumnState" span={STATES.length} />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">variant</th>
            <th scope="col">size</th>
            {STATES.map(({ identifier, title }) => (
              <th key={identifier} scope="col">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        {VARIANTS.map((variant) => (
          <tbody key={variant}>
            {SIZES.map((size, index) => (
              <tr key={size}>
                {index === 0 ? (
                  <th scope="rowgroup" rowSpan={SIZES.length}>
                    {variant}
                  </th>
                ) : null}
                <td className="buttonStorySizeCell">{size.toUpperCase()}</td>
                {STATES.map(({ identifier }) => (
                  <td key={identifier}>
                    <Button
                      variant={variant}
                      size={size}
                      state={identifier}
                      onClick={args.onClick}
                    >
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
  ),
}

export const WithIcon: Story = {
  render: (args) => (
    <div className="buttonStoryRow">
      <Button {...args} variant="outline" size="s" icon={<CalendarIcon />}>
        Сегодня
      </Button>
      <Button {...args} variant="outline" size="s">
        Сегодня
      </Button>
    </div>
  ),
}

export const CustomThemeTokens: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: (args) => (
    <div className="buttonStoryCard">
      <div className="buttonStoryStack">
        <div className="buttonStoryRow">
          <Button size="s" onClick={args.onClick}>
            Обычная кнопка (S)
          </Button>
          <ThemeContext
            tokens={{
              buttonSmallPaddingX: '32px',
            }}
          >
            <Button size="s" onClick={args.onClick}>
              Увеличенный paddingX (S)
            </Button>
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
          <div className="buttonStoryRow">
            <Button variant="fill" onClick={args.onClick}>
              Brand Fill
            </Button>
            <Button variant="outline" onClick={args.onClick}>
              Brand Outline
            </Button>
            <Button variant="text" onClick={args.onClick}>
              Brand Text
            </Button>
            <Button variant="fill" disabled onClick={args.onClick}>
              Brand Disabled
            </Button>
          </div>
        </ThemeContext>
      </div>
    </div>
  ),
}
