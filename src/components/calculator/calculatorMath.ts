export function formatResult(value: number): string {
  if (!Number.isFinite(value)) return '0'
  const rounded = Math.round(value * 1e12) / 1e12
  return String(rounded)
}

function toParseable(expression: string): string {
  return expression
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\s*x\s*/gi, '*')
    .replace(/(\d+(?:\.\d+)?)%/g, '($1/100)')
    .replace(/\s+/g, '')
}

export function evaluateExpression(expression: string): number {
  const source = toParseable(expression.trim())
  if (!source) return 0

  let index = 0

  const peek = () => source[index]
  const consume = () => source[index++]

  const parseNumber = (): number => {
    const start = index
    if (peek() === '-') consume()
    while (peek() !== undefined && /[\d.]/.test(peek())) consume()
    const token = source.slice(start, index)
    const value = Number(token)
    return Number.isNaN(value) ? 0 : value
  }

  const parseFactor = (): number => {
    if (peek() === '-') return -parseFactor()
    if (peek() === '(') {
      consume()
      const value = parseExpression()
      if (peek() === ')') consume()
      return value
    }
    return parseNumber()
  }

  const parseTerm = (): number => {
    let value = parseFactor()
    while (peek() === '*' || peek() === '/') {
      const op = consume()
      const right = parseFactor()
      if (op === '*') value *= right
      else value = right === 0 ? 0 : value / right
    }
    return value
  }

  const parseExpression = (): number => {
    let value = parseTerm()
    while (peek() === '+' || peek() === '-') {
      const op = consume()
      const right = parseTerm()
      value = op === '+' ? value + right : value - right
    }
    return value
  }

  try {
    return parseExpression()
  } catch {
    return 0
  }
}

export function endsWithOperator(expression: string): boolean {
  const trimmed = expression.trimEnd()
  if (!trimmed) return false
  if (trimmed.endsWith('%')) return false
  return /[+\-×÷]$/.test(trimmed) || /\bx$/i.test(trimmed)
}

export function stripTrailingOperator(expression: string): string {
  const trimmed = expression.trimEnd()
  return trimmed.replace(/\s*(x|×|÷|\+|-)\s*$/i, '').trimEnd()
}

export function backspaceExpression(expression: string): string {
  const trimmed = expression.trimEnd()
  if (!trimmed) return ''
  if (endsWithOperator(trimmed)) {
    return stripTrailingOperator(trimmed)
  }
  return trimmed.slice(0, -1)
}

export function displayMultiply(): string {
  return ' x '
}

export function displayOperator(op: string): string {
  if (op === '×' || op === '*' || op === 'x') return displayMultiply()
  if (op === '÷') return ' ÷ '
  return ` ${op} `
}