import type { KeyboardEvent } from 'react'
import type { Locale } from '../../../locale'
import { ThemeContext, themeVariables } from '../../../theme'
import { CalendarDay } from '../CalendarDay/CalendarDay'
import { isDateUnavailable, toDateKey } from '../calendarDate'
import type { DateConstraints } from '../calendarDate'
import { buildMonthGrid, getWeekdayOrder } from '../calendarGrid'
import { formatWeekday } from '../calendarIntl'
import { dayCell, grid, week, weekday, weekdayWeekend, weekdays } from '../Calendar.css'

export interface CalendarGridProps {
  month: Date
  locale: Locale
  constraints: DateConstraints
  selectedKey: string | null
  todayKey: string
  activeKey: string
  labelledBy: string
  onSelectDate: (date: Date) => void
  onFocusDate: (date: Date) => void
  registerDay: (key: string, element: HTMLButtonElement | null) => void
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void
}

const dayButtonTokens = {
  buttonBorderRadius: themeVariables.calendarCellRadius,
  buttonTextColor: themeVariables.calendarDayColor,
  buttonTextBackground: 'transparent',
  buttonTextBackgroundHover: themeVariables.calendarDayHoverBg,
  buttonTextBackgroundActive: themeVariables.calendarDayActiveBg,
  buttonFillColor: themeVariables.calendarDaySelectedColor,
  buttonFillBackground: themeVariables.calendarDaySelectedBg,
  buttonFillBackgroundHover: themeVariables.calendarDaySelectedBg,
  buttonFillBackgroundActive: themeVariables.calendarDaySelectedBg,
}

export function CalendarGrid({
  month,
  locale,
  constraints,
  selectedKey,
  todayKey,
  activeKey,
  labelledBy,
  onSelectDate,
  onFocusDate,
  registerDay,
  onKeyDown,
}: CalendarGridProps) {
  const weekdayOrder = getWeekdayOrder(locale.firstDayOfWeek)
  const weeks = buildMonthGrid(month, locale.firstDayOfWeek)
  const weekdayWidth = locale.locale.startsWith('ar') ? 'narrow' : 'short'

  return (
    <ThemeContext tokens={dayButtonTokens}>
      <div className={grid} role="grid" aria-labelledby={labelledBy} onKeyDown={onKeyDown}>
        <div className={weekdays} role="row">
          {weekdayOrder.map((dayIndex) => {
            const isWeekend = locale.weekend.includes(dayIndex)

            return (
              <div
                key={dayIndex}
                role="columnheader"
                className={[weekday, isWeekend ? weekdayWeekend : ''].filter(Boolean).join(' ')}
                aria-label={formatWeekday(dayIndex, locale.locale, 'long')}
              >
                {formatWeekday(dayIndex, locale.locale, weekdayWidth)}
              </div>
            )
          })}
        </div>

        {weeks.map((weekDays, weekIndex) => (
          <div className={week} role="row" key={`week-${weekIndex}`}>
            {weekDays.map((date, dayIndex) => {
              if (!date) {
                return (
                  <div
                    key={`empty-${weekIndex}-${dayIndex}`}
                    role="gridcell"
                    className={dayCell}
                  />
                )
              }

              const dateKey = toDateKey(date)

              return (
                <CalendarDay
                  key={dateKey}
                  date={date}
                  locale={locale}
                  isSelected={dateKey === selectedKey}
                  isToday={dateKey === todayKey}
                  isDisabled={isDateUnavailable(date, constraints)}
                  isWeekend={locale.weekend.includes(date.getDay())}
                  isActive={dateKey === activeKey}
                  onSelect={onSelectDate}
                  onFocus={onFocusDate}
                  registerRef={registerDay}
                />
              )
            })}
          </div>
        ))}
      </div>
    </ThemeContext>
  )
}
