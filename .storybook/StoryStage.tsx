import { useEffect } from 'react'
import type { ReactNode } from 'react'
import type { ThemeMode } from '../library/src/theme'

export interface StoryStageProps {
  theme: ThemeMode
  direction: 'ltr' | 'rtl'
  children: ReactNode
}

export function StoryStage({ theme, direction, children }: StoryStageProps) {
  useEffect(() => {
    document.body.dataset.storybookTheme = theme
  }, [theme])

  return (
    <div className="storybookStage" dir={direction}>
      {children}
    </div>
  )
}
