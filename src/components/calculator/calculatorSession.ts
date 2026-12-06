import {
  backspaceExpression,
  displayOperator,
  endsWithOperator,
  evaluateExpression,
  formatResult,
  stripTrailingOperator,
} from './calculatorMath'

export type CalculatorSession = {
  expression: string
  afterEquals: boolean
}

export type CalculatorAction =
  | { type: 'clear' }
  | { type: 'backspace' }
  | { type: 'equals' }
  | { type: 'percent' }
  | { type: 'operator'; op: string }
  | { type: 'digit'; value: string }

export function createCalculatorSession(): CalculatorSession {
  return { expression: '', afterEquals: false }
}

export function displayResult(session: CalculatorSession): string {
  if (!session.expression) return '0'
  return formatResult(evaluateExpression(session.expression))
}

export function reduceCalculator(session: CalculatorSession, action: CalculatorAction): CalculatorSession {
  switch (action.type) {
    case 'clear':
      return createCalculatorSession()

    case 'backspace':
      return {
        expression: backspaceExpression(session.expression),
        afterEquals: false,
      }

    case 'equals': {
      const sanitized = stripTrailingOperator(session.expression)
      return {
        expression: formatResult(evaluateExpression(sanitized)),
        afterEquals: true,
      }
    }

    case 'percent': {
      const trimmed = session.expression.trimEnd()
      if (!trimmed || endsWithOperator(trimmed) || trimmed.endsWith('%')) return session
      return { expression: `${trimmed}%`, afterEquals: false }
    }

    case 'operator': {
      const { op } = action
      if (!session.expression) {
        if (op === '-') return { expression: '-', afterEquals: false }
        return session
      }

      if (session.afterEquals) {
        return {
          expression: `${session.expression}${displayOperator(op)}`,
          afterEquals: false,
        }
      }

      const trimmed = session.expression.trimEnd()
      if (endsWithOperator(trimmed)) {
        return {
          expression: `${stripTrailingOperator(trimmed)}${displayOperator(op)}`,
          afterEquals: false,
        }
      }

      return {
        expression: `${trimmed}${displayOperator(op)}`,
        afterEquals: false,
      }
    }

    case 'digit': {
      const { value } = action
      if (session.afterEquals) {
        return {
          expression: value === '.' ? '0.' : value,
          afterEquals: false,
        }
      }

      if (value === '.') {
        const lastNumber = session.expression.split(/\s*[+×÷x-]\s*/i).pop() ?? session.expression
        if (!lastNumber || lastNumber.includes('.')) return session
      }

      if (value === '00' && !session.expression) {
        return { expression: '0', afterEquals: false }
      }

      return {
        expression: `${session.expression}${value}`,
        afterEquals: false,
      }
    }
  }
}