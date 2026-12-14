import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { useLocale } from '../../../locale'
import { Calendar } from '../Calendar'
import type { CalendarProps } from '../Calendar.types'
import { addDays, getToday } from '../calendarDate'
import { formatFullDate } from '../calendarIntl'
import './Calendar.stories.css'

const TODAY = getToday()
const MINIMUM_DATE = addDays(TODAY, -5)
const MAXIMUM_DATE = addDays(TODAY, 25)

function normalizeControlDate(rawValue: Date | number | null | undefined): Date | null {
  if (rawValue instanceof Date) {
    return rawValue
  }

  if (typeof rawValue === 'number') {
    return new Date(rawValue)
  }

  return null
}

function formatRangeDate(date: Date, localeName: string): string {
  return new Intl.DateTimeFormat(localeName, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

interface InteractiveCalendarPreviewProps extends Omit<CalendarProps, 'value' | 'minDate' | 'maxDate'> {
  value: Date | number | null
  minDate?: Date | number
  maxDate?: Date | number
  hint?: string
}

function InteractiveCalendarPreview({
  value,
  minDate,
  maxDate,
  onValueChange,
  onMonthChange,
  hint,
  ...restProps
}: InteractiveCalendarPreviewProps) {
  const locale = useLocale()
  const normalizedInitialValue = normalizeControlDate(value)
  const normalizedMinimumDate = normalizeControlDate(minDate) ?? undefined
  const normalizedMaximumDate = normalizeControlDate(maxDate) ?? undefined
  const [selectedDate, setSelectedDate] = useState<Date | null>(normalizedInitialValue)
  const initialValueKey = normalizedInitialValue ? normalizedInitialValue.getTime() : null
  const [lastValueKey, setLastValueKey] = useState(initialValueKey)

  if (lastValueKey !== initialValueKey) {
    setLastValueKey(initialValueKey)
    setSelectedDate(normalizedInitialValue)
  }

  function handleDateChange(nextDate: Date) {
    setSelectedDate(nextDate)
    onValueChange(nextDate)
  }

  const constraintDescription =
    hint ??
    (normalizedMinimumDate && normalizedMaximumDate
      ? `${formatRangeDate(normalizedMinimumDate, locale.locale)} — ${formatRangeDate(normalizedMaximumDate, locale.locale)}`
      : undefined)

  return (
    <div className="calendarStoryLayout">
      <Calendar
        {...restProps}
        value={selectedDate}
        minDate={normalizedMinimumDate}
        maxDate={normalizedMaximumDate}
        onValueChange={handleDateChange}
        onMonthChange={onMonthChange}
      />

      <aside className="calendarStorySummary" aria-live="polite">
        <p className="calendarStoryLabel">Выбранная дата</p>
        <p className="calendarStoryValue">
          {selectedDate ? formatFullDate(selectedDate, locale.locale) : '—'}
        </p>
        {constraintDescription ? (
          <p className="calendarStoryHint">{constraintDescription}</p>
        ) : null}
      </aside>
    </div>
  )
}

const CALENDAR_DOCS_DESCRIPTION = [
  'Календарь дизайн-системы: выбор одной даты, листание месяцев, кнопка «Сегодня», ограничения minDate, maxDate и isDateDisabled, локали ru-RU, en-US, ar-EG и светлая/тёмная темы.',
  '',
  'Тема и локаль подключаются провайдерами снаружи. Выбранная дата хранится в состоянии приложения и приходит в onValueChange.',
  '',
  '```tsx',
  "import { useState } from 'react'",
  "import { Calendar, LocaleContext, ThemeProvider, ruRU } from 'my-ui-course-library'",
  '',
  'export function App() {',
  '  const [date, setDate] = useState<Date | null>(null)',
  '',
  '  return (',
  '    <ThemeProvider theme="light">',
  '      <LocaleContext value={ruRU}>',
  '        <div dir={ruRU.dir}>',
  '          <Calendar value={date} onValueChange={setDate} />',
  '        </div>',
  '      </LocaleContext>',
  '    </ThemeProvider>',
  '  )',
  '}',
  '```',
].join('\n')

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: CALENDAR_DOCS_DESCRIPTION,
      },
    },
  },
  args: {
    value: null,
    onValueChange: fn(),
    onMonthChange: fn(),
  },
  argTypes: {
    value: {
      control: 'date',
      description: 'Выбранная дата; null — ничего не выбрано',
    },
    onValueChange: {
      description: 'Колбэк выбора даты; аргумент виден во вкладке Actions',
    },
    minDate: {
      control: 'date',
      description: 'Минимальная доступная дата',
    },
    maxDate: {
      control: 'date',
      description: 'Максимальная доступная дата',
    },
    month: {
      control: false,
      description: 'Отображаемый месяц в контролируемом режиме',
    },
    onMonthChange: {
      description: 'Колбэк смены отображаемого месяца',
    },
    isDateDisabled: {
      control: false,
      description: 'Функция блокировки отдельной даты',
    },
    autoFocus: {
      description: 'Передаёт фокус календарю при монтировании',
    },
  },
  render: (args) => <InteractiveCalendarPreview {...args} />,
} satisfies Meta<typeof Calendar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithInitialValue: Story = {
  args: {
    value: TODAY,
  },
}

export const WithConstraints: Story = {
  args: {
    minDate: MINIMUM_DATE,
    maxDate: MAXIMUM_DATE,
    isDateDisabled: (date) => date.getDay() === 1,
  },
  render: (args) => (
    <InteractiveCalendarPreview
      {...args}
      hint={`${formatRangeDate(MINIMUM_DATE, 'ru-RU')} — ${formatRangeDate(MAXIMUM_DATE, 'ru-RU')} · Пн недоступен`}
    />
  ),
}
