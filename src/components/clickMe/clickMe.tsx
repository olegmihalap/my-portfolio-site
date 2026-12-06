import { useCallback, useState } from 'react'
import './clickMe.css'

const PALETTE = ['#1badad', '#01012c', '#0054f9', '#f4f91f'] as const
const ROOT_COLOR = '#f4f91f'

type QuadNode = {
  id: string
  color: string
  children: QuadNode[] | null
}

function randomQuadColors(): string[] {
  const colors = [...PALETTE]
  for (let i = colors.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[colors[i], colors[j]] = [colors[j], colors[i]]
  }
  return colors
}

function createChildren(parentId: string): QuadNode[] {
  return randomQuadColors().map((color, index) => ({
    id: `${parentId}-${index}`,
    color,
    children: null,
  }))
}

function subdivideAt(node: QuadNode, path: number[]): QuadNode {
  if (path.length === 0) {
    if (node.children) return node
    return { ...node, children: createChildren(node.id) }
  }

  if (!node.children) return node

  const [head, ...tail] = path
  const children = node.children.map((child, index) =>
    index === head ? subdivideAt(child, tail) : child,
  )

  return { ...node, children }
}

type CellProps = {
  node: QuadNode
  path: number[]
  onSubdivide: (path: number[]) => void
}

function QuadCell({ node, path, onSubdivide }: CellProps) {
  const isRoot = path.length === 0

  const handleClick = (event: React.MouseEvent) => {
    event.stopPropagation()
    if (!node.children) onSubdivide(path)
  }

  if (node.children) {
    return (
      <div className="click-me__grid" role="presentation">
        {node.children.map((child, index) => (
          <QuadCell key={child.id} node={child} path={[...path, index]} onSubdivide={onSubdivide} />
        ))}
      </div>
    )
  }

  return (
    <button
      type="button"
      className={`click-me__cell${isRoot ? ' click-me__cell--root' : ''}`}
      style={{ backgroundColor: node.color }}
      onClick={handleClick}
      aria-label={isRoot ? 'Click me' : 'Subdivide square'}
    >
      {isRoot ? <span className="click-me__label">CLICK ME</span> : null}
    </button>
  )
}

export function ClickMe() {
  const [root, setRoot] = useState<QuadNode>(() => ({
    id: 'root',
    color: ROOT_COLOR,
    children: null,
  }))

  const onSubdivide = useCallback((path: number[]) => {
    setRoot((current) => subdivideAt(current, path))
  }, [])

  return (
    <div className="click-me">
      <QuadCell node={root} path={[]} onSubdivide={onSubdivide} />
    </div>
  )
}