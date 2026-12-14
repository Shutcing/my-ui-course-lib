import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LocaleContext, ruRU } from '../../../locale'
import { Calendar } from '../Calendar'
import { formatFullDate } from '../calendarIntl'

describe('Calendar', () => {
  it('navigates from November to December and selects the 15th', async () => {
    const user = userEvent.setup()
    const handleValueChange = vi.fn()
    const initialDate = new Date(2025, 10, 10)
    const expectedDate = new Date(2025, 11, 15)

    render(
      <LocaleContext value={ruRU}>
        <Calendar value={initialDate} onValueChange={handleValueChange} />
      </LocaleContext>,
    )

    await user.click(
      screen.getByRole('button', { name: ruRU.messages.calendar.nextMonth }),
    )

    await user.click(
      screen.getByRole('button', {
        name: formatFullDate(expectedDate, ruRU.locale),
      }),
    )

    expect(handleValueChange).toHaveBeenCalledTimes(1)
    expect(handleValueChange).toHaveBeenCalledWith(expectedDate)
  })
})
