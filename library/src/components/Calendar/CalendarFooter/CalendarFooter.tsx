import { Button } from '../../Button/Button'
import { CalendarIcon } from '../../../icons'
import type { Locale } from '../../../locale'
import { formatFooterDate } from '../calendarIntl'
import { footer, footerDate } from '../Calendar.css'

const EMPTY_FOOTER_DATE = '\u00a0'

export interface CalendarFooterProps {
  value: Date | null
  locale: Locale
  canGoToday: boolean
  onToday: () => void
}

export function CalendarFooter({ value, locale, canGoToday, onToday }: CalendarFooterProps) {
  return (
    <div className={footer}>
      <span className={footerDate} aria-live="polite">
        {value ? formatFooterDate(value, locale.locale) : EMPTY_FOOTER_DATE}
      </span>

      <Button
        variant="outline"
        size="s"
        icon={<CalendarIcon />}
        onClick={onToday}
        disabled={!canGoToday}
      >
        {locale.messages.calendar.today}
      </Button>
    </div>
  )
}
