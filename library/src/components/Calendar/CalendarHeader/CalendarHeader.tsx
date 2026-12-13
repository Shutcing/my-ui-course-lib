import { Button } from '../../Button/Button'
import { ChevronIcon } from '../../../icons'
import type { Locale } from '../../../locale'
import { ThemeContext, themeVariables } from '../../../theme'
import { formatMonthHeading } from '../calendarIntl'
import { header, headerButton, monthTitle, navChevron, navChevronRtl } from '../Calendar.css'

export interface CalendarHeaderProps {
  month: Date
  locale: Locale
  headingId: string
  canGoPrev: boolean
  canGoNext: boolean
  onPrev: () => void
  onNext: () => void
}

const headerButtonTokens = {
  buttonBorderRadius: themeVariables.calendarCellRadius,
  buttonOutlineColor: themeVariables.calendarControlBorder,
  buttonOutlineBackground: themeVariables.calendarControlBg,
  buttonIconPaddingStart: '0px',
  buttonIconPaddingEnd: '0px',
}

export function CalendarHeader({
  month,
  locale,
  headingId,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: CalendarHeaderProps) {
  const isRtl = locale.dir === 'rtl'
  const chevronClassName = [navChevron, isRtl ? navChevronRtl : ''].filter(Boolean).join(' ')

  return (
    <ThemeContext tokens={headerButtonTokens}>
      <div className={header}>
        <Button
          className={headerButton}
          variant="outline"
          size="s"
          icon={
            <span className={chevronClassName}>
              <ChevronIcon direction="left" />
            </span>
          }
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label={locale.messages.calendar.prevMonth}
        />

        <h2 className={monthTitle} id={headingId} aria-live="polite">
          {formatMonthHeading(month, locale.locale)}
        </h2>

        <Button
          className={headerButton}
          variant="outline"
          size="s"
          icon={
            <span className={chevronClassName}>
              <ChevronIcon direction="right" />
            </span>
          }
          onClick={onNext}
          disabled={!canGoNext}
          aria-label={locale.messages.calendar.nextMonth}
        />
      </div>
    </ThemeContext>
  )
}
