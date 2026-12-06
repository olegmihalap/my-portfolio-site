import { useReducer } from 'react'
import {
  createCalculatorSession,
  displayResult,
  reduceCalculator,
} from './calculatorSession'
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
  const [session, dispatch] = useReducer(reduceCalculator, undefined, createCalculatorSession)
  const result = displayResult(session)

  const onKey = (label: string) => {
    if (label === 'AC') {
      dispatch({ type: 'clear' })
      return
    }
    if (label === '%') {
      dispatch({ type: 'percent' })
      return
    }
    if (['+', '-', '×', '÷'].includes(label)) {
      dispatch({ type: 'operator', op: label })
      return
    }
    dispatch({ type: 'digit', value: label })
  }

  return (
    <section className="calculator" aria-label="Calculator on React">
      <header className="calculator__display">
        <p className="calculator__expr">{session.expression || ' '}</p>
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
                onClick={() => dispatch({ type: 'backspace' })}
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
              onClick={() =>
                op === '='
                  ? dispatch({ type: 'equals' })
                  : dispatch({ type: 'operator', op: op === '/' ? '÷' : op })
              }
            >
              {op}
            </button>
          ))}
        </aside>
      </div>
    </section>
  )
}