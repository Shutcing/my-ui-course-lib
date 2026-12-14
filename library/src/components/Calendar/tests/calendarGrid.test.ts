import { describe, expect, it } from 'vitest'
import { buildMonthGrid } from '../calendarGrid'

function extractDayNumbers(weeks: (Date | null)[][]): (number | null)[][] {
  return weeks.map((week) => week.map((date) => (date ? date.getDate() : null)))
}

describe('buildMonthGrid', () => {
  it('builds a regular February with 28 days', () => {
    const weeks = buildMonthGrid(new Date(2025, 1, 1), 1)
    const dates = weeks.flat().filter((cell): cell is Date => cell !== null)

    expect(weeks).toHaveLength(5)
    expect(weeks.every((week) => week.length === 7)).toBe(true)
    expect(dates).toHaveLength(28)
    expect(dates[0]).toEqual(new Date(2025, 1, 1))
    expect(dates[dates.length - 1]).toEqual(new Date(2025, 1, 28))
    expect(extractDayNumbers(weeks)).toEqual([
      [null, null, null, null, null, 1, 2],
      [3, 4, 5, 6, 7, 8, 9],
      [10, 11, 12, 13, 14, 15, 16],
      [17, 18, 19, 20, 21, 22, 23],
      [24, 25, 26, 27, 28, null, null],
    ])
  })

  it('builds a leap February with 29 days', () => {
    const weeks = buildMonthGrid(new Date(2024, 1, 1), 1)
    const dates = weeks.flat().filter((cell): cell is Date => cell !== null)

    expect(weeks).toHaveLength(5)
    expect(dates).toHaveLength(29)
    expect(dates[0]).toEqual(new Date(2024, 1, 1))
    expect(dates[dates.length - 1]).toEqual(new Date(2024, 1, 29))
    expect(extractDayNumbers(weeks)).toEqual([
      [null, null, null, 1, 2, 3, 4],
      [5, 6, 7, 8, 9, 10, 11],
      [12, 13, 14, 15, 16, 17, 18],
      [19, 20, 21, 22, 23, 24, 25],
      [26, 27, 28, 29, null, null, null],
    ])
  })

  it('pads leading cells in the first row according to firstDayOfWeek', () => {
    const month = new Date(2025, 4, 1)

    expect(extractDayNumbers(buildMonthGrid(month, 1))[0]).toEqual([
      null,
      null,
      null,
      1,
      2,
      3,
      4,
    ])
    expect(extractDayNumbers(buildMonthGrid(month, 0))[0]).toEqual([
      null,
      null,
      null,
      null,
      1,
      2,
      3,
    ])
    expect(extractDayNumbers(buildMonthGrid(month, 6))[0]).toEqual([
      null,
      null,
      null,
      null,
      null,
      1,
      2,
    ])
  })

  it('builds a six-week grid when a 31-day month starts late in the week', () => {
    const weeks = buildMonthGrid(new Date(2025, 2, 1), 1)

    expect(weeks).toHaveLength(6)
    expect(extractDayNumbers(weeks)[0]).toEqual([null, null, null, null, null, 1, 2])
    expect(extractDayNumbers(weeks)[5]).toEqual([31, null, null, null, null, null, null])
  })
})
