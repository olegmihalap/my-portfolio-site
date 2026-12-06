export const PALETTE = ['#1badad', '#01012c', '#0054f9', '#f4f91f'] as const
export const ROOT_COLOR = '#f4f91f'

export type QuadNode = {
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

export function createRootNode(): QuadNode {
  return { id: 'root', color: ROOT_COLOR, children: null }
}

/** Subdivide the leaf at `path`. No-op if already subdivided. */
export function subdivideAt(node: QuadNode, path: number[]): QuadNode {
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