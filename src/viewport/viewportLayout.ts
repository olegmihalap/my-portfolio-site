export const DESIGN_WIDTH = 1440
export const DESIGN_HEIGHT = 1020

export type ViewportSize = {
  width: number
  height: number
}

export type ViewportLayout = {
  scale: number
  padX: number
  padY: number
  layoutWidth: number
  layoutHeight: number
  railViewportHeight: number
}

/** Pure layout math — the test surface for viewport scaling. */
export function computeViewportLayout(
  size: ViewportSize,
  designWidth = DESIGN_WIDTH,
  designHeight = DESIGN_HEIGHT,
): ViewportLayout {
  const scale = Math.min(size.width / designWidth, size.height / designHeight)
  const layoutWidth = size.width / scale
  const layoutHeight = size.height / scale
  return {
    scale,
    // Extra width goes to the right so rails stay flush to the left edge.
    padX: Math.max(0, layoutWidth - designWidth),
    padY: Math.max(0, (layoutHeight - designHeight) / 2),
    layoutWidth,
    layoutHeight,
    railViewportHeight: layoutHeight,
  }
}

export type CssVarTarget = {
  style: { setProperty(name: string, value: string): void }
}

/** Side-effect adapter: push layout into CSS custom properties. */
export function applyViewportLayout(target: CssVarTarget, layout: ViewportLayout): void {
  target.style.setProperty('--page-scale', String(layout.scale))
  target.style.setProperty('--page-pad-x', `${layout.padX}px`)
  target.style.setProperty('--page-pad-y', `${layout.padY}px`)
  target.style.setProperty('--rail-viewport-height', `${layout.railViewportHeight}px`)
}

export function createViewportScaler(options: {
  getSize: () => ViewportSize
  target: CssVarTarget
  designWidth?: number
  designHeight?: number
}): { update: () => void } {
  const { getSize, target, designWidth, designHeight } = options
  return {
    update: () => {
      applyViewportLayout(target, computeViewportLayout(getSize(), designWidth, designHeight))
    },
  }
}