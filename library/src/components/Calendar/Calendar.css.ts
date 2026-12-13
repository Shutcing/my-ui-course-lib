import { style } from '@vanilla-extract/css'
import { themeVariables } from '../../theme/theme.css'

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: themeVariables.calendarGap,
  boxSizing: 'border-box',
  width: 'fit-content',
  padding: themeVariables.calendarPadding,
  border: `1px solid ${themeVariables.calendarBorder}`,
  borderRadius: themeVariables.calendarRadius,
  background: themeVariables.calendarBg,
  color: themeVariables.calendarDayColor,
  fontFamily: 'inherit',
})

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: themeVariables.calendarHeaderHeight,
})

export const headerButton = style({
  selectors: {
    '&&': {
      width: themeVariables.calendarCellSize,
      height: themeVariables.calendarCellSize,
    },
  },
})

export const monthTitle = style({
  margin: 0,
  fontSize: themeVariables.calendarMonthFontSize,
  fontWeight: 600,
  lineHeight: '18px',
  color: themeVariables.calendarMonthColor,
})

export const navChevron = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
})

export const navChevronRtl = style({
  transform: 'scaleX(-1)',
})

export const grid = style({
  display: 'flex',
  flexDirection: 'column',
  gap: themeVariables.calendarWeeksGap,
})

export const weekdays = style({
  display: 'grid',
  gridTemplateColumns: `repeat(7, ${themeVariables.calendarCellSize})`,
  height: themeVariables.calendarWeekdayHeight,
  marginBottom: `calc(${themeVariables.calendarGap} - ${themeVariables.calendarWeeksGap})`,
})

export const weekday = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: themeVariables.calendarWeekdayFontSize,
  fontWeight: 500,
  lineHeight: '13px',
  color: themeVariables.calendarWeekdayColor,
})

export const weekdayWeekend = style({
  color: themeVariables.calendarWeekendColor,
})

export const week = style({
  display: 'grid',
  gridTemplateColumns: `repeat(7, ${themeVariables.calendarCellSize})`,
})

export const dayCell = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

export const dayButton = style({
  selectors: {
    '&&': {
      flexDirection: 'column',
      gap: themeVariables.calendarTodayDotGap,
      width: themeVariables.calendarCellSize,
      height: themeVariables.calendarCellSize,
      padding: 0,
      boxShadow: 'none',
      fontSize: themeVariables.calendarDayFontSize,
      fontWeight: 400,
      lineHeight: '17px',
    },
    '&&[data-weekend="true"]:not([data-selected="true"])': {
      color: themeVariables.calendarWeekendColor,
    },
    '&&[data-disabled="true"]:not([data-selected="true"])': {
      color: themeVariables.calendarDayDisabledColor,
    },
    '&&[data-disabled="true"]': {
      cursor: 'not-allowed',
    },
    '&&&[data-disabled="true"]:hover': {
      background: 'transparent',
    },
    '&&&[data-disabled="true"]:active': {
      background: 'transparent',
    },
    '&&[data-selected="true"]': {
      fontWeight: 600,
    },
    '&&:focus-visible': {
      outline: `2px solid ${themeVariables.calendarFocusRing}`,
      outlineOffset: 0,
    },
  },
})

export const dayNumber = style({
  display: 'block',
})

export const todayDot = style({
  width: themeVariables.calendarTodayDotSize,
  height: themeVariables.calendarTodayDotSize,
  borderRadius: '50%',
  background: themeVariables.calendarTodayDot,
  selectors: {
    [`${dayButton}[data-selected="true"] &`]: {
      background: themeVariables.calendarTodaySelectedDot,
    },
  },
})

export const divider = style({
  height: '1px',
  background: themeVariables.calendarBorder,
})

export const footer = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: themeVariables.calendarGap,
  height: themeVariables.calendarHeaderHeight,
})

export const footerDate = style({
  fontSize: themeVariables.calendarFooterFontSize,
  lineHeight: '16px',
  color: themeVariables.calendarFooterColor,
  whiteSpace: 'nowrap',
})
