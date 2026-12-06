import { useMemo, useState } from 'react'
import {
  backspaceExpression,
  displayOperator,
  endsWithOperator,
  evaluateExpression,
  formatResult,
  stripTrailingOperator,
} from './calculatorMath'
import './calculator.css'

const BACKSPACE = '__back__'

const KEY_ROWS: (string | null)[][] = [
  ['AC', '%', BACKSPACE],
  ['7', '8', '9'],
  ['4', '5', '6'],
  ['1', '2', '3'],
  ['00', '0', '.'],
]

const SIDE_OPS = ['/', '×', '+', '-', '='] as const

export function Calculator() {
  const [expression, setExpression] = useState('')
  const [afterEquals, setAfterEquals] = useState(false)

  const preview = useMemo(() => formatResult(evaluateExpression(expression)), [expression])

  const result = expression ? preview : '0'

  const startFresh = () => {
    setAfterEquals(false)
  }

  const onClear = () => {
    setExpression('')
    setAfterEquals(false)
  }

  const onBackspace = () => {
    startFresh()
    setExpression((prev) => backspaceExpression(prev))
  }

  const onEquals = () => {
    const sanitized = stripTrailingOperator(expression)
    const value = evaluateExpression(sanitized)
    const next = formatResult(value)
    setExpression(next)
    setAfterEquals(true)
  }

  const appendValue = (value: string) => {
    if (afterEquals) {
      setExpression(value === '.' ? '0.' : value)
      setAfterEquals(false)
      return
    }

    if (value === '.') {
      const lastNumber = expression.split(/\s*[+×÷x-]\s*/i).pop() ?? expression
      if (!lastNumber || lastNumber.includes('.')) return
    }

    if (value === '00' && !expression) {
      setExpression('0')
      return
    }

    setExpression((prev) => `${prev}${value}`)
  }

  const appendPercent = () => {
    startFresh()
    setExpression((prev) => {
      const trimmed = prev.trimEnd()
      if (!trimmed || endsWithOperator(trimmed) || trimmed.endsWith('%')) return prev
      return `${trimmed}%`
    })
  }

  const appendOperator = (op: string) => {
    if (!expression) {
      if (op === '-') {
        setExpression('-')
        setAfterEquals(false)
      }
      return
    }

    if (afterEquals) {
      setExpression((prev) => `${prev}${displayOperator(op)}`)
      setAfterEquals(false)
      return
    }

    setExpression((prev) => {
      const trimmed = prev.trimEnd()
      if (endsWithOperator(trimmed)) {
        return `${stripTrailingOperator(trimmed)}${displayOperator(op)}`
      }
      return `${trimmed}${displayOperator(op)}`
    })
  }

  const onKey = (label: string) => {
    if (label === 'AC') {
      onClear()
      return
    }
    if (label === '%') {
      appendPercent()
      return
    }
    if (['+', '-', '×', '÷'].includes(label)) {
      appendOperator(label)
      return
    }
    appendValue(label)
  }

  return (
    <section className="calculator" aria-label="Calculator on React">
      <header className="calculator__display">
        <p className="calculator__expr">{expression || ' '}</p>
        <p className="calculator__equals" aria-hidden>
          =
        </p>
        <p className="calculator__result">{result}</p>
      </header>
      <div className="calculator__body">
        <div className="calculator__grid">
          {KEY_ROWS.flat().map((label, index) =>
            label === BACKSPACE ? (
              <button
                key={`back-${index}`}
                type="button"
                className="calculator__key calculator__key--back"
                onClick={onBackspace}
                aria-label="Delete"
              >
                <img src="/assets/arrow.svg" alt="" width={40} height={22} />
              </button>
            ) : label ? (
              <button
                key={`${label}-${index}`}
                type="button"
                className={`calculator__key${label === 'AC' || label === '%' ? ' calculator__key--fn' : ''}`}
                onClick={() => onKey(label)}
              >
                {label}
              </button>
            ) : (
              <span key={`spacer-${index}`} className="calculator__spacer" aria-hidden />
            ),
          )}
        </div>
        <aside className="calculator__ops">
          {SIDE_OPS.map((op) => (
            <button
              key={op}
              type="button"
              className="calculator__op-side"
              onClick={() => (op === '=' ? onEquals() : appendOperator(op === '/' ? '÷' : op))}
            >
              {op}
            </button>
          ))}
        </aside>
      </div>
    </section>
  )
}