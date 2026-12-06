import { useEffect, useRef, useState } from 'react'
import { createSnakeState, pointKey, tickSnake, type SnakeState } from './snakeEngine'
import './snakePreview.css'

const GRID = 12
const TICK_MS = 160
const CONFIG = { grid: GRID }

export function SnakePreview() {
  const gameRef = useRef<SnakeState | null>(null)
  if (gameRef.current === null) {
    gameRef.current = createSnakeState(CONFIG)
  }
  const [snake, setSnake] = useState(() => gameRef.current!.snake)
  const [food, setFood] = useState(() => gameRef.current!.food)

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = tickSnake(gameRef.current!, CONFIG)
      gameRef.current = next
      setSnake(next.snake)
      setFood(next.food)
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [])

  const snakeSet = new Set(snake.map(pointKey))

  return (
    <div className="snake-preview" aria-label="Snake on Vue preview">
      <div className="snake-preview__grid">
        {Array.from({ length: GRID * GRID }, (_, i) => {
          const x = i % GRID
          const y = Math.floor(i / GRID)
          const isSnake = snakeSet.has(pointKey({ x, y }))
          const isFood = food.x === x && food.y === y
          return (
            <span
              key={i}
              className={[
                'snake-preview__cell',
                isSnake ? ' snake-preview__cell--snake' : '',
                isFood ? ' snake-preview__cell--food' : '',
              ].join('')}
            />
          )
        })}
      </div>
    </div>
  )
}