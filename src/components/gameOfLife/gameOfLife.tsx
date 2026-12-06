import { useEffect, useRef } from 'react'
import { createGameOfLife } from './engine'
import './gameOfLife.css'

const COLS = 79
const ROWS = 24
const CELL = 8

export function GameOfLife() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    return createGameOfLife(mount, {
      cols: COLS,
      rows: ROWS,
      cellSize: CELL,
      tickMs: 200,
    })
  }, [])

  return (
    <div className="gol" aria-label="Game of Life on JS">
      <div className="gol__mount" ref={mountRef} />
    </div>
  )
}