import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { useLocale } from '../../locale'
import { Calendar } from './Calendar'
import type { CalendarProps } from './Calendar.types'
import { addDays, getToday } from './calendarDate'
import { formatFullDate } from './calendarIntl'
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

  useEffect(() => {
    setSelectedDate(normalizeControlDate(value))
  }, [value])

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

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  args: {
    value: null,
    onValueChange: fn(),
    onMonthChange: fn(),
  },
  argTypes: {
    value: {
      control: 'date',
    },
    minDate: {
      control: 'date',
    },
    maxDate: {
      control: 'date',
    },
    month: {
      control: false,
    },
    isDateDisabled: {
      control: false,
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
