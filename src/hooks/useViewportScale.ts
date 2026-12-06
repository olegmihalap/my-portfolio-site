import { useEffect } from 'react'
import { createViewportScaler } from '../viewport/viewportLayout'

export function useViewportScale() {
  useEffect(() => {
    const scaler = createViewportScaler({
      getSize: () => ({ width: window.innerWidth, height: window.innerHeight }),
      target: document.documentElement,
    })

    scaler.update()
    window.addEventListener('resize', scaler.update)
    window.visualViewport?.addEventListener('resize', scaler.update)

    return () => {
      window.removeEventListener('resize', scaler.update)
      window.visualViewport?.removeEventListener('resize', scaler.update)
    }
  }, [])
}