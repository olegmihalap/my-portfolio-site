import { useEffect } from 'react'

const DESIGN_WIDTH = 1440
const DESIGN_HEIGHT = 1020
export function useViewportScale() {
  useEffect(() => {
    const update = () => {
      const { innerWidth, innerHeight } = window
      const scale = Math.min(innerWidth / DESIGN_WIDTH, innerHeight / DESIGN_HEIGHT)
      const layoutWidth = innerWidth / scale
      const layoutHeight = innerHeight / scale
      const padX = Math.max(0, (layoutWidth - DESIGN_WIDTH) / 2)
      const padY = Math.max(0, (layoutHeight - DESIGN_HEIGHT) / 2)

      document.documentElement.style.setProperty('--page-scale', String(scale))
      document.documentElement.style.setProperty('--page-pad-x', `${padX}px`)
      document.documentElement.style.setProperty('--page-pad-y', `${padY}px`)
      document.documentElement.style.setProperty('--rail-viewport-height', `${layoutHeight}px`)
    }

    update()
    window.addEventListener('resize', update)
    window.visualViewport?.addEventListener('resize', update)

    return () => {
      window.removeEventListener('resize', update)
      window.visualViewport?.removeEventListener('resize', update)
    }
  }, [])
}