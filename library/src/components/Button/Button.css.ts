import { createVar, style, styleVariants } from '@vanilla-extract/css'
import type { StyleRule } from '@vanilla-extract/css'
import { themeVariables } from '../../theme/theme.css'
import type { ButtonSize, ButtonVariant } from './ButtonProps'

const surfaceVariable = createVar()
const foregroundVariable = createVar()
const borderVariable = createVar()
const shadowVariable = createVar()

const elevationShadow = '0 1px 2px #00000014'

interface InteractiveVariantOptions {
  background: string
  backgroundHover: string
  backgroundActive: string
  color: string
  borderColor?: string
  shadow?: string
  shadowHover?: string
}

function createInteractiveVariant({
  background,
  backgroundHover,
  backgroundActive,
  color,
  borderColor = 'transparent',
  shadow = 'none',
  shadowHover = shadow,
}: InteractiveVariantOptions): StyleRule {
  return {
    vars: {
      [surfaceVariable]: background,
      [foregroundVariable]: color,
      [borderVariable]: borderColor,
      [shadowVariable]: shadow,
    },
    selectors: {
      '&:not([data-state]):hover:not(:disabled)': {
        vars: {
          [surfaceVariable]: backgroundHover,
          [shadowVariable]: shadowHover,
        },
      },
      '&[data-state="hover"]': {
        vars: {
          [surfaceVariable]: backgroundHover,
          [shadowVariable]: shadowHover,
        },
      },
      '&:not([data-state]):active:not(:disabled)': {
        vars: {
          [surfaceVariable]: backgroundActive,
          [shadowVariable]: 'none',
        },
      },
      '&[data-state="active"]': {
        vars: {
          [surfaceVariable]: backgroundActive,
          [shadowVariable]: 'none',
        },
      },
    },
  }
}

export const buttonBase = style({
  vars: {
    [surfaceVariable]: 'transparent',
    [foregroundVariable]: themeVariables.buttonTextColor,
    [borderVariable]: 'transparent',
    [shadowVariable]: 'none',
  },
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  appearance: 'none',
  boxSizing: 'border-box',
  paddingBlock: 0,
  border: `1px solid ${borderVariable}`,
  borderRadius: themeVariables.buttonBorderRadius,
  backgroundColor: surfaceVariable,
  color: foregroundVariable,
  boxShadow: shadowVariable,
  fontFamily: 'inherit',
  fontSize: 'inherit',
  fontWeight: 600,
  lineHeight: '20px',
  letterSpacing: '-0.1px',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: 'background-color 120ms ease',
  WebkitTapHighlightColor: 'transparent',
  selectors: {
    '&:disabled': {
      opacity: 0.4,
      cursor: 'not-allowed',
    },
    '&[data-state="disabled"]': {
      opacity: 0.4,
      cursor: 'not-allowed',
    },
    '&[data-icon]': {
      paddingInlineStart: themeVariables.buttonIconPaddingStart,
      paddingInlineEnd: themeVariables.buttonIconPaddingEnd,
    },
  },
})

export const buttonIcon = style({
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
})

export const buttonVariants = styleVariants({
  fill: createInteractiveVariant({
    background: themeVariables.buttonFillBackground,
    backgroundHover: themeVariables.buttonFillBackgroundHover,
    backgroundActive: themeVariables.buttonFillBackgroundActive,
    color: themeVariables.buttonFillColor,
    shadow: elevationShadow,
  }),
  outline: createInteractiveVariant({
    background: themeVariables.buttonOutlineBackground,
    backgroundHover: themeVariables.buttonOutlineBackgroundHover,
    backgroundActive: themeVariables.buttonOutlineBackgroundActive,
    color: themeVariables.buttonOutlineColor,
    borderColor: themeVariables.buttonOutlineColor,
    shadow: elevationShadow,
  }),
  text: createInteractiveVariant({
    background: themeVariables.buttonTextBackground,
    backgroundHover: themeVariables.buttonTextBackgroundHover,
    backgroundActive: themeVariables.buttonTextBackgroundActive,
    color: themeVariables.buttonTextColor,
    shadowHover: elevationShadow,
  }),
} satisfies Record<ButtonVariant, StyleRule>)

export const buttonSizes = styleVariants({
  s: {
    height: '36px',
    paddingInline: themeVariables.buttonSmallPaddingX,
    fontSize: '14px',
  },
  m: {
    height: '44px',
    paddingInline: themeVariables.buttonMediumPaddingX,
    fontSize: '15px',
  },
  l: {
    height: '52px',
    paddingInline: themeVariables.buttonLargePaddingX,
    fontSize: '16px',
  },
} satisfies Record<ButtonSize, StyleRule>)
