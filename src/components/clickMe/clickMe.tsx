import { useCallback, useState } from 'react'
import { createRootNode, subdivideAt, type QuadNode } from './clickMeTree'
import './clickMe.css'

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
  const [root, setRoot] = useState(createRootNode)

  const onSubdivide = useCallback((path: number[]) => {
    setRoot((current) => subdivideAt(current, path))
  }, [])

  return (
    <div className="click-me">
      <QuadCell node={root} path={[]} onSubdivide={onSubdivide} />
    </div>
  )
}