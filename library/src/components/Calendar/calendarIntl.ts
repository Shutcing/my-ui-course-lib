const monthFormatters = new Map<string, Intl.DateTimeFormat>()
const footerFormatters = new Map<string, Intl.DateTimeFormat>()
const fullDateFormatters = new Map<string, Intl.DateTimeFormat>()
const weekdayFormatters = new Map<string, Intl.DateTimeFormat>()
const dayNumberFormatters = new Map<string, Intl.NumberFormat>()

function getMonthFormatter(locale: string): Intl.DateTimeFormat {
  let formatter = monthFormatters.get(locale)

  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      month: 'long',
      year: 'numeric',
    })
    monthFormatters.set(locale, formatter)
  }

  return formatter
}

function getFooterFormatter(locale: string): Intl.DateTimeFormat {
  let formatter = footerFormatters.get(locale)

  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: locale.toLowerCase().startsWith('en') ? 'short' : 'long',
      year: 'numeric',
    })
    footerFormatters.set(locale, formatter)
  }

  return formatter
}

function getFullDateFormatter(locale: string): Intl.DateTimeFormat {
  let formatter = fullDateFormatters.get(locale)

  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'full' })
    fullDateFormatters.set(locale, formatter)
  }

  return formatter
}

function getWeekdayFormatter(
  locale: string,
  width: 'short' | 'narrow' | 'long',
): Intl.DateTimeFormat {
  const key = `${locale}:${width}`
  let formatter = weekdayFormatters.get(key)

  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, { weekday: width })
    weekdayFormatters.set(key, formatter)
  }

  return formatter
}

function getDayNumberFormatter(locale: string): Intl.NumberFormat {
  let formatter = dayNumberFormatters.get(locale)

  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, { useGrouping: false })
    dayNumberFormatters.set(locale, formatter)
  }

  return formatter
}

export function formatMonthHeading(date: Date, locale: string): string {
  const parts = getMonthFormatter(locale).formatToParts(date)
  const month = parts.find((part) => part.type === 'month')?.value ?? ''
  const year = parts.find((part) => part.type === 'year')?.value ?? ''
  const capitalizedMonth = month.charAt(0).toLocaleUpperCase(locale) + month.slice(1)

  return `${capitalizedMonth} ${year}`.trim()
}

export function formatDayNumber(day: number, locale: string): string {
  return getDayNumberFormatter(locale).format(day)
}

export function formatFooterDate(date: Date, locale: string): string {
  return getFooterFormatter(locale)
    .formatToParts(date)
    .filter((part) => part.type !== 'literal' || !/\p{L}/u.test(part.value))
    .map((part) => part.value)
    .join('')
    .trim()
}

export function formatFullDate(date: Date, locale: string): string {
  return getFullDateFormatter(locale).format(date)
}

export function formatWeekday(
  dayIndex: number,
  locale: string,
  width: 'short' | 'narrow' | 'long',
): string {
  const reference = new Date(2023, 0, 1 + dayIndex)

  return getWeekdayFormatter(locale, width).format(reference)
}
