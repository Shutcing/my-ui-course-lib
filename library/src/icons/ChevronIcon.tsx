export interface ChevronIconProps {
  direction: 'left' | 'right'
}

export function ChevronIcon({ direction }: ChevronIconProps) {
  const path = direction === 'left' ? 'M6.5 1L1.5 6L6.5 11' : 'M1.5 1L6.5 6L1.5 11'

  return (
    <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden="true">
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
