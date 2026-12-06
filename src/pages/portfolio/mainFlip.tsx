import type { ReactNode } from 'react'

type MainFlipProps = {
  flipped: boolean
  front: ReactNode
  back: ReactNode
}

/** Flip shell: only the main content face rotates; footer stays outside. */
export function MainFlip({ flipped, front, back }: MainFlipProps) {
  return (
    <div className="page-main-flip">
      <div className={`page-main-flip__inner${flipped ? ' page-main-flip__inner--flipped' : ''}`}>
        <div className="page-main-flip__face page-main-flip__face--front">{front}</div>
        <div className="page-main-flip__face page-main-flip__face--back">{back}</div>
      </div>
    </div>
  )
}