import { useEffect, useRef, useState } from 'react'
import './snakePreview.css'

const GRID = 12
const TICK_MS = 160

type Point = { x: number; y: number }

const DIRS: Point[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
]

const key = (p: Point) => `${p.x},${p.y}`

function randomFood(snake: Point[]): Point {
  const occupied = new Set(snake.map(key))
  const free: Point[] = []
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const p = { x, y }
      if (!occupied.has(key(p))) free.push(p)
    }
  }
  return free[Math.floor(Math.random() * free.length)] ?? { x: 0, y: 0 }
}

function bfsFirstStep(head: Point, food: Point, snake: Point[], eating: boolean): Point | null {
  const blocked = new Set(snake.slice(0, eating ? snake.length : snake.length - 1).map(key))
  const visited = new Set<string>([key(head)])
  const parent = new Map<string, string>()
  const queue: Point[] = [head]

  while (queue.length > 0) {
    const current = queue.shift()!
    if (current.x === food.x && current.y === food.y) {
      let cursor = key(current)
      while (parent.get(cursor) !== key(head)) {
        const prev = parent.get(cursor)
        if (!prev) return null
        cursor = prev
      }
      const [x, y] = cursor.split(',').map(Number)
      return { x: x - head.x, y: y - head.y }
    }

    for (const dir of DIRS) {
      const next = { x: current.x + dir.x, y: current.y + dir.y }
      if (next.x < 0 || next.y < 0 || next.x >= GRID || next.y >= GRID) continue
      const nextKey = key(next)
      if (visited.has(nextKey) || blocked.has(nextKey)) continue
      visited.add(nextKey)
      parent.set(nextKey, key(current))
      queue.push(next)
    }
  }

  return null
}

function sameDir(a: Point, b: Point) {
  return a.x === b.x && a.y === b.y
}

function safeStep(head: Point, snake: Point[], preferred?: Point): Point {
  const tryDirs = preferred
    ? [preferred, ...DIRS.filter((d) => !sameDir(d, preferred))]
    : DIRS

  for (const dir of tryDirs) {
    const next = { x: head.x + dir.x, y: head.y + dir.y }
    if (next.x < 0 || next.y < 0 || next.x >= GRID || next.y >= GRID) continue
    const body = new Set(snake.slice(0, snake.length - 1).map(key))
    if (!body.has(key(next))) return dir
  }

  return DIRS[0]
}

function createInitialState(): { snake: Point[]; food: Point; dir: Point } {
  const snake = [
    { x: 6, y: 6 },
    { x: 5, y: 6 },
    { x: 4, y: 6 },
  ]
  return { snake, food: randomFood(snake), dir: { x: 1, y: 0 } }
}

export function SnakePreview() {
  const gameRef = useRef<ReturnType<typeof createInitialState> | null>(null)
  if (gameRef.current === null) {
    gameRef.current = createInitialState()
  }
  const [snake, setSnake] = useState<Point[]>(() => gameRef.current!.snake)
  const [food, setFood] = useState<Point>(() => gameRef.current!.food)

  useEffect(() => {
    const tick = () => {
      const game = gameRef.current!
      const head = game.snake[0]
      const eating = head.x === game.food.x && head.y === game.food.y

      let move =
        bfsFirstStep(head, game.food, game.snake, eating) ?? safeStep(head, game.snake, game.dir)

      const nextHead = { x: head.x + move.x, y: head.y + move.y }
      const hitsWall =
        nextHead.x < 0 || nextHead.y < 0 || nextHead.x >= GRID || nextHead.y >= GRID
      const body = eating ? game.snake : game.snake.slice(0, -1)
      const hitsBody = body.some((p) => p.x === nextHead.x && p.y === nextHead.y)

      if (hitsWall || hitsBody) {
        const fresh = createInitialState()
        gameRef.current = fresh
        setSnake(fresh.snake)
        setFood(fresh.food)
        return
      }

      const nextSnake = [nextHead, ...game.snake]
      if (eating) {
        game.food = randomFood(nextSnake)
        setFood(game.food)
      } else {
        nextSnake.pop()
      }

      game.snake = nextSnake
      game.dir = move
      setSnake(nextSnake)
    }

    const id = window.setInterval(tick, TICK_MS)
    return () => window.clearInterval(id)
  }, [])

  const snakeSet = new Set(snake.map(key))

  return (
    <div className="snake-preview" aria-label="Snake on Vue preview">
      <div className="snake-preview__grid">
        {Array.from({ length: GRID * GRID }, (_, i) => {
          const x = i % GRID
          const y = Math.floor(i / GRID)
          const p = { x, y }
          const isSnake = snakeSet.has(key(p))
          const isFood = food.x === x && food.y === y
          return (
            <span
              key={i}
              className={[
                'snake-preview__cell',
                isSnake ? ' snake-preview__cell--snake' : '',
                isFood ? ' snake-preview__cell--food' : '',
              ]
                .join('')}
            />
          )
        })}
      </div>
    </div>
  )
}