export interface ChevronIconProps {
  direction: 'left' | 'right'
}

export function ChevronIcon({ direction }: ChevronIconProps) {
  const path =
    direction === 'left'
      ? 'M8.75 0.75L0.75 6.75L8.75 12.75'
      : 'M0.75 0.75L8.75 6.75L0.75 12.75'

  return (
    <svg width="9.5" height="13.5" viewBox="0 0 9.5 13.5" fill="none" aria-hidden="true">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
