import { style } from '@vanilla-extract/css'
import { themeVariables } from '../../theme/theme.css'

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: themeVariables.calendarGap,
  boxSizing: 'border-box',
  width: 'fit-content',
  padding: themeVariables.calendarPadding,
  border: `${themeVariables.calendarBorderWidth} solid ${themeVariables.calendarBorder}`,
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
      boxShadow: 'none',
    },
  },
})

export const monthTitle = style({
  margin: 0,
  fontSize: themeVariables.calendarMonthFontSize,
  fontWeight: 600,
  lineHeight: themeVariables.calendarMonthLineHeight,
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
  marginBlockEnd: `calc(${themeVariables.calendarGap} - ${themeVariables.calendarWeeksGap})`,
})

export const weekday = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: themeVariables.calendarWeekdayFontSize,
  fontWeight: 500,
  lineHeight: themeVariables.calendarWeekdayLineHeight,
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
      justifyContent: 'center',
      alignItems: 'center',
      gap: themeVariables.calendarTodayDotGap,
      width: themeVariables.calendarCellSize,
      height: themeVariables.calendarCellSize,
      padding: 0,
      boxShadow: 'none',
      fontSize: themeVariables.calendarDayFontSize,
      fontWeight: 400,
      lineHeight: themeVariables.calendarDayLineHeight,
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
    '&&[aria-current="date"]:not([data-selected="true"]):not([data-disabled="true"])': {
      color: themeVariables.calendarDayColor,
      fontWeight: 600,
    },
    '&&:focus-visible': {
      outline: `${themeVariables.calendarFocusRingWidth} solid ${themeVariables.calendarFocusRing}`,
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
  visibility: 'hidden',
  selectors: {
    '&[data-visible="true"]': {
      visibility: 'visible',
    },
    [`${dayButton}[data-selected="true"] &[data-visible="true"]`]: {
      background: themeVariables.calendarTodaySelectedDot,
    },
  },
})

export const divider = style({
  height: themeVariables.calendarBorderWidth,
  background: themeVariables.calendarBorder,
})

export const footer = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: themeVariables.calendarHeaderHeight,
})

export const footerDate = style({
  fontSize: themeVariables.calendarFooterFontSize,
  lineHeight: themeVariables.calendarFooterLineHeight,
  color: themeVariables.calendarFooterColor,
  whiteSpace: 'nowrap',
})
