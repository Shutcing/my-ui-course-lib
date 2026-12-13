import { Button } from '../../Button/Button'
import type { Locale } from '../../../locale'
import { toDateKey } from '../calendarDate'
import { formatDayNumber, formatFullDate } from '../calendarIntl'
import { dayButton, dayCell, dayNumber, todayDot } from '../Calendar.css'

export interface CalendarDayProps {
  date: Date
  locale: Locale
  isSelected: boolean
  isToday: boolean
  isDisabled: boolean
  isWeekend: boolean
  isActive: boolean
  onSelect: (date: Date) => void
  onFocus: (date: Date) => void
  registerRef: (key: string, element: HTMLButtonElement | null) => void
}

export function CalendarDay({
  date,
  locale,
  isSelected,
  isToday,
  isDisabled,
  isWeekend,
  isActive,
  onSelect,
  onFocus,
  registerRef,
}: CalendarDayProps) {
  const dateKey = toDateKey(date)

  return (
    <div className={dayCell} role="gridcell" aria-selected={isSelected || undefined}>
      <Button
        ref={(element) => registerRef(dateKey, element)}
        className={dayButton}
        variant={isSelected ? 'fill' : 'text'}
        size="s"
        tabIndex={isActive ? 0 : -1}
        data-selected={isSelected}
        data-disabled={isDisabled}
        data-weekend={isWeekend}
        aria-current={isToday ? 'date' : undefined}
        aria-disabled={isDisabled || undefined}
        aria-label={formatFullDate(date, locale.locale)}
        onClick={() => onSelect(date)}
        onFocus={() => onFocus(date)}
      >
        <span className={dayNumber}>{formatDayNumber(date.getDate(), locale.locale)}</span>
        <span className={todayDot} data-visible={isToday && !isDisabled} />
      </Button>
    </div>
  )
}
