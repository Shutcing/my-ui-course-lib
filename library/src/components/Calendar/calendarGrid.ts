export type CalendarWeek = (Date | null)[]

export function getWeekdayOrder(firstDayOfWeek: number): number[] {
  return Array.from({ length: 7 }, (_, index) => (firstDayOfWeek + index) % 7)
}

export function buildMonthGrid(
  month: Date,
  firstDayOfWeek: number,
): CalendarWeek[] {
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const firstWeekday = new Date(year, monthIndex, 1).getDay()
  const leadingEmptyCells = (firstWeekday - firstDayOfWeek + 7) % 7

  const cells: (Date | null)[] = []

  for (let index = 0; index < leadingEmptyCells; index += 1) {
    cells.push(null)
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, monthIndex, day))
  }

  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  const weeks: CalendarWeek[] = []

  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7))
  }

  return weeks
}
