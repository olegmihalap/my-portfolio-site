/**
 * Conway's Game of Life — cellular automaton on a 2D grid.
 * - Live cell with 2 or 3 live neighbors survives.
 * - Dead cell with exactly 3 live neighbors becomes alive.
 * - Otherwise the cell dies or stays dead.
 */

export type GameOfLifeConfig = {
  cols: number
  rows: number
  cellSize: number
  tickMs: number
}

const DEFAULT_SEED: [number, number][] = [
  [8, 5],
  [9, 5],
  [10, 5],
  [34, 3],
  [35, 3],
  [36, 3],
  [34, 4],
  [35, 4],
  [36, 4],
  [50, 10],
  [51, 10],
  [52, 10],
  [50, 11],
  [51, 11],
  [68, 7],
  [69, 7],
  [70, 7],
  [69, 8],
  [20, 18],
  [21, 18],
  [22, 18],
  [21, 19],
  [55, 20],
  [56, 20],
  [57, 20],
  [56, 21],
  [12, 12],
  [13, 13],
  [14, 13],
  [14, 14],
  [13, 15],
]

export function createGameOfLife(mount: HTMLElement, config: GameOfLifeConfig): () => void {
  const { cols, rows, cellSize, tickMs } = config
  const size = cols * rows
  let disposed = false
  let current = new Uint8Array(size)
  let next = new Uint8Array(size)

  for (const [c, r] of DEFAULT_SEED) {
    if (c >= 0 && c < cols && r >= 0 && r < rows) {
      current[r * cols + c] = 1
    }
  }

  const grid = document.createElement('div')
  grid.className = 'gol__grid'
  const cells: HTMLSpanElement[] = []

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cell = document.createElement('span')
      cell.className = 'gol__cell'
      cell.style.width = `${cellSize}px`
      cell.style.height = `${cellSize}px`
      cell.style.left = `${col * cellSize}px`
      cell.style.top = `${row * cellSize}px`
      grid.appendChild(cell)
      cells.push(cell)
    }
  }

  mount.replaceChildren(grid)

  function index(col: number, row: number) {
    return row * cols + col
  }

  function countNeighbors(col: number, row: number) {
    let count = 0
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue
        const nc = (col + dx + cols) % cols
        const nr = (row + dy + rows) % rows
        if (current[index(nc, nr)]) count++
      }
    }
    return count
  }

  function step() {
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = index(col, row)
        const neighbors = countNeighbors(col, row)
        if (current[i]) {
          next[i] = neighbors === 2 || neighbors === 3 ? 1 : 0
        } else {
          next[i] = neighbors === 3 ? 1 : 0
        }
      }
    }
    const swap = current
    current = next
    next = swap
  }

  function draw() {
    for (let i = 0; i < size; i++) {
      cells[i].hidden = current[i] === 0
    }
  }

  let lastFrame = performance.now()
  let elapsed = 0
  let rafId = 0

  const loop = (time: number) => {
    if (disposed) return
    elapsed += time - lastFrame
    lastFrame = time

    let stepped = false
    while (elapsed >= tickMs) {
      step()
      elapsed -= tickMs
      stepped = true
    }

    if (stepped) draw()

    rafId = requestAnimationFrame(loop)
  }

  draw()
  rafId = requestAnimationFrame(loop)

  return () => {
    disposed = true
    cancelAnimationFrame(rafId)
    mount.replaceChildren()
  }
}