import { buttonBase, buttonIcon, buttonSizes, buttonVariants } from './Button.css'
import type { ButtonProps, ButtonState } from './ButtonProps'

export function Button({
  variant = 'fill',
  size = 'm',
  state,
  disabled = false,
  className,
  icon,
  children,
  ref,
  ...rest
}: ButtonProps) {
  const view: ButtonState | undefined = state ?? (disabled ? 'disabled' : undefined)

  return (
    <button
      ref={ref}
      type="button"
      data-variant={variant}
      data-size={size}
      data-state={view}
      data-icon={icon ? '' : undefined}
      disabled={disabled || view === 'disabled'}
      className={[buttonBase, buttonVariants[variant], buttonSizes[size], className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {icon ? (
        <span className={buttonIcon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </button>
  )
}
