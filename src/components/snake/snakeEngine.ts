export type Point = { x: number; y: number }

export type SnakeState = {
  snake: Point[]
  food: Point
  dir: Point
}

export type SnakeEngineConfig = {
  grid: number
}

const DIRS: Point[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
]

function key(p: Point) {
  return `${p.x},${p.y}`
}

function randomFood(grid: number, snake: Point[]): Point {
  const occupied = new Set(snake.map(key))
  const free: Point[] = []
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      const p = { x, y }
      if (!occupied.has(key(p))) free.push(p)
    }
  }
  return free[Math.floor(Math.random() * free.length)] ?? { x: 0, y: 0 }
}

function bfsFirstStep(grid: number, head: Point, food: Point, snake: Point[], eating: boolean): Point | null {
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
      if (next.x < 0 || next.y < 0 || next.x >= grid || next.y >= grid) continue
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

function safeStep(grid: number, head: Point, snake: Point[], preferred?: Point): Point {
  const tryDirs = preferred ? [preferred, ...DIRS.filter((d) => !sameDir(d, preferred))] : DIRS

  for (const dir of tryDirs) {
    const next = { x: head.x + dir.x, y: head.y + dir.y }
    if (next.x < 0 || next.y < 0 || next.x >= grid || next.y >= grid) continue
    const body = new Set(snake.slice(0, snake.length - 1).map(key))
    if (!body.has(key(next))) return dir
  }

  return DIRS[0]
}

export function createSnakeState(config: SnakeEngineConfig): SnakeState {
  const snake = [
    { x: 6, y: 6 },
    { x: 5, y: 6 },
    { x: 4, y: 6 },
  ]
  return { snake, food: randomFood(config.grid, snake), dir: { x: 1, y: 0 } }
}

/** Advance one tick. Returns a new state (reset on collision). */
export function tickSnake(state: SnakeState, config: SnakeEngineConfig): SnakeState {
  const { grid } = config
  const head = state.snake[0]
  const eating = head.x === state.food.x && head.y === state.food.y

  const move =
    bfsFirstStep(grid, head, state.food, state.snake, eating) ??
    safeStep(grid, head, state.snake, state.dir)

  const nextHead = { x: head.x + move.x, y: head.y + move.y }
  const hitsWall = nextHead.x < 0 || nextHead.y < 0 || nextHead.x >= grid || nextHead.y >= grid
  const body = eating ? state.snake : state.snake.slice(0, -1)
  const hitsBody = body.some((p) => p.x === nextHead.x && p.y === nextHead.y)

  if (hitsWall || hitsBody) {
    return createSnakeState(config)
  }

  const nextSnake = [nextHead, ...state.snake]
  let food = state.food
  if (eating) {
    food = randomFood(grid, nextSnake)
  } else {
    nextSnake.pop()
  }

  return { snake: nextSnake, food, dir: move }
}

export function pointKey(p: Point) {
  return key(p)
}