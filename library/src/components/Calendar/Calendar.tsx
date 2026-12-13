import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useLocale } from '../../locale'
import { CalendarFooter } from './CalendarFooter/CalendarFooter'
import { CalendarGrid } from './CalendarGrid/CalendarGrid'
import { CalendarHeader } from './CalendarHeader/CalendarHeader'
import { divider, root } from './Calendar.css'
import type { CalendarProps } from './Calendar.types'
import {
  addDays,
  addMonths,
  canNavigateToMonth,
  compareCalendarDays,
  endOfMonth,
  getToday,
  isDateOutOfBounds,
  isDateUnavailable,
  isSameDay,
  isSameMonth,
  normalizeDate,
  resolveFocusDate,
  startOfMonth,
  startOfWeek,
  toDateKey,
} from './calendarDate'

function clampToMonth(date: Date, reference: Date): Date {
  const monthStart = startOfMonth(reference)
  const monthEnd = endOfMonth(reference)

  if (compareCalendarDays(date, monthStart) < 0) {
    return monthStart
  }

  if (compareCalendarDays(date, monthEnd) > 0) {
    return monthEnd
  }

  return date
}

export function Calendar({
  value,
  onValueChange,
  month,
  onMonthChange,
  minDate,
  maxDate,
  isDateDisabled,
  autoFocus = false,
}: CalendarProps) {
  const locale = useLocale()
  const headingId = useId()
  const [today] = useState(getToday)
  const isMonthControlled = month !== undefined
  const [internalMonth, setInternalMonth] = useState(() =>
    startOfMonth(month ?? value ?? today),
  )
  const [focusedDate, setFocusedDate] = useState(() =>
    resolveFocusDate(startOfMonth(month ?? value ?? today), value, today, {
      minDate,
      maxDate,
      isDateDisabled,
    }),
  )
  const pendingFocusRef = useRef(autoFocus)
  const dayRefs = useRef(new Map<string, HTMLButtonElement>())

  const displayedMonth = startOfMonth(month ?? internalMonth)
  const displayedMonthKey = toDateKey(displayedMonth)
  const valueKey = value ? toDateKey(value) : null
  const constraints = { minDate, maxDate, isDateDisabled }
  const [lastValueKey, setLastValueKey] = useState(valueKey)

  if (lastValueKey !== valueKey) {
    setLastValueKey(valueKey)

    if (!isMonthControlled && value) {
      setInternalMonth(startOfMonth(value))
      setFocusedDate(normalizeDate(value))
    }
  }

  const activeDate = isSameMonth(focusedDate, displayedMonth)
    ? focusedDate
    : resolveFocusDate(displayedMonth, value, today, constraints)
  const activeKey = toDateKey(activeDate)
  const selectedKey = value ? toDateKey(value) : null
  const todayKey = toDateKey(today)
  const isRtl = locale.dir === 'rtl'

  const canGoPrev = canNavigateToMonth(addMonths(displayedMonth, -1), minDate, maxDate)
  const canGoNext = canNavigateToMonth(addMonths(displayedMonth, 1), minDate, maxDate)
  const canGoToday = canNavigateToMonth(startOfMonth(today), minDate, maxDate)

  useEffect(() => {
    if (!pendingFocusRef.current) {
      return
    }

    const element = dayRefs.current.get(activeKey)

    if (!element) {
      return
    }

    pendingFocusRef.current = false
    element.focus()
  }, [activeKey])

  function registerDay(key: string, element: HTMLButtonElement | null) {
    if (element) {
      dayRefs.current.set(key, element)
    } else {
      dayRefs.current.delete(key)
    }
  }

  function commitMonth(nextMonth: Date, nextFocus: Date) {
    const normalizedMonth = startOfMonth(nextMonth)

    if (!isMonthControlled) {
      setInternalMonth(normalizedMonth)
    }

    onMonthChange?.(normalizedMonth)
    setFocusedDate(nextFocus)
  }

  function handlePrevMonth() {
    if (!canGoPrev) {
      return
    }

    const target = addMonths(displayedMonth, -1)
    commitMonth(target, resolveFocusDate(target, value, today, constraints))
  }

  function handleNextMonth() {
    if (!canGoNext) {
      return
    }

    const target = addMonths(displayedMonth, 1)
    commitMonth(target, resolveFocusDate(target, value, today, constraints))
  }

  function handleToday() {
    if (!canGoToday) {
      return
    }

    const target = startOfMonth(today)
    commitMonth(target, today)

    if (todayKey !== activeKey) {
      pendingFocusRef.current = true
    }

    if (!isDateUnavailable(today, constraints)) {
      onValueChange(today)
    }
  }

  function handleSelect(date: Date) {
    if (isDateUnavailable(date, constraints)) {
      return
    }

    setFocusedDate(date)

    if (!value || compareCalendarDays(value, date) !== 0) {
      onValueChange(date)
    }
  }

  function handleDayFocus(date: Date) {
    if (!isSameDay(focusedDate, date)) {
      setFocusedDate(date)
    }
  }

  function handleGridKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let target: Date | null = null

    switch (event.key) {
      case 'ArrowLeft':
        target = addDays(activeDate, isRtl ? 1 : -1)
        break
      case 'ArrowRight':
        target = addDays(activeDate, isRtl ? -1 : 1)
        break
      case 'ArrowUp':
        target = addDays(activeDate, -7)
        break
      case 'ArrowDown':
        target = addDays(activeDate, 7)
        break
      case 'Home':
        target = clampToMonth(startOfWeek(activeDate, locale.firstDayOfWeek), activeDate)
        break
      case 'End':
        target = clampToMonth(
          addDays(startOfWeek(activeDate, locale.firstDayOfWeek), 6),
          activeDate,
        )
        break
      case 'PageUp':
        target = addMonths(activeDate, -1)
        break
      case 'PageDown':
        target = addMonths(activeDate, 1)
        break
      default:
        return
    }

    event.preventDefault()

    if (!target || isDateOutOfBounds(target, minDate, maxDate)) {
      return
    }

    const targetKey = toDateKey(target)

    if (targetKey === activeKey) {
      return
    }

    const targetMonth = startOfMonth(target)

    if (toDateKey(targetMonth) !== displayedMonthKey) {
      if (!isMonthControlled) {
        setInternalMonth(targetMonth)
      }

      onMonthChange?.(targetMonth)
    }

    setFocusedDate(target)
    pendingFocusRef.current = true
  }

  return (
    <div className={root} dir={locale.dir}>
      <CalendarHeader
        month={displayedMonth}
        locale={locale}
        headingId={headingId}
        canGoPrev={canGoPrev}
        canGoNext={canGoNext}
        onPrev={handlePrevMonth}
        onNext={handleNextMonth}
      />

      <CalendarGrid
        month={displayedMonth}
        locale={locale}
        constraints={constraints}
        selectedKey={selectedKey}
        todayKey={todayKey}
        activeKey={activeKey}
        labelledBy={headingId}
        onSelectDate={handleSelect}
        onFocusDate={handleDayFocus}
        registerDay={registerDay}
        onKeyDown={handleGridKeyDown}
      />

      <div className={divider} />

      <CalendarFooter
        value={value}
        locale={locale}
        canGoToday={canGoToday}
        onToday={handleToday}
      />
    </div>
  )
}
