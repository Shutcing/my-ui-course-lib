export interface DateConstraints {
  minDate?: Date
  maxDate?: Date
  isDateDisabled?: (date: Date) => boolean
}

export function normalizeDate(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function getToday(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

function dayOrder(date: Date): number {
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
}

export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function compareCalendarDays(a: Date, b: Date): -1 | 0 | 1 {
  const left = dayOrder(a)
  const right = dayOrder(b)

  if (left < right) {
    return -1
  }

  if (left > right) {
    return 1
  }

  return 0
}

export function isSameDay(
  a: Date | null | undefined,
  b: Date | null | undefined,
): boolean {
  if (!a || !b) {
    return false
  }

  return compareCalendarDays(a, b) === 0
}

export function isSameMonth(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

export function addMonths(date: Date, months: number): Date {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1)
  const daysInTargetMonth = endOfMonth(target).getDate()
  target.setDate(Math.min(date.getDate(), daysInTargetMonth))
  return target
}

export function startOfWeek(date: Date, firstDayOfWeek: number): Date {
  const offset = (date.getDay() - firstDayOfWeek + 7) % 7
  return addDays(date, -offset)
}

export function isDateOutOfBounds(
  date: Date,
  minDate?: Date,
  maxDate?: Date,
): boolean {
  if (minDate && compareCalendarDays(date, minDate) < 0) {
    return true
  }

  if (maxDate && compareCalendarDays(date, maxDate) > 0) {
    return true
  }

  return false
}

export function isDateUnavailable(
  date: Date,
  { minDate, maxDate, isDateDisabled }: DateConstraints,
): boolean {
  const normalized = normalizeDate(date)

  if (isDateOutOfBounds(normalized, minDate, maxDate)) {
    return true
  }

  return isDateDisabled ? isDateDisabled(normalized) : false
}

export function canNavigateToMonth(
  targetMonth: Date,
  minDate?: Date,
  maxDate?: Date,
): boolean {
  const monthStart = startOfMonth(targetMonth)
  const monthEnd = endOfMonth(targetMonth)

  if (minDate && compareCalendarDays(monthEnd, minDate) < 0) {
    return false
  }

  if (maxDate && compareCalendarDays(monthStart, maxDate) > 0) {
    return false
  }

  return true
}

export function firstAvailableDay(
  month: Date,
  constraints: DateConstraints,
): Date | null {
  const daysInMonth = endOfMonth(month).getDate()

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(month.getFullYear(), month.getMonth(), day)

    if (!isDateUnavailable(date, constraints)) {
      return date
    }
  }

  return null
}

export function resolveFocusDate(
  month: Date,
  value: Date | null,
  today: Date,
  constraints: DateConstraints,
): Date {
  const monthStart = startOfMonth(month)

  if (value && isSameMonth(value, monthStart) && !isDateUnavailable(value, constraints)) {
    return normalizeDate(value)
  }

  if (isSameMonth(today, monthStart) && !isDateUnavailable(today, constraints)) {
    return normalizeDate(today)
  }

  const firstAvailable = firstAvailableDay(monthStart, constraints)

  if (firstAvailable) {
    return firstAvailable
  }

  if (value && isSameMonth(value, monthStart)) {
    return normalizeDate(value)
  }

  return monthStart
}
