import { useState } from 'react'
import { Calculator } from '../components/calculator/calculator'
import { ClickMe } from '../components/clickMe/clickMe'
import { GameOfLife } from '../components/gameOfLife/gameOfLife'
import { RickRollVideo } from '../components/rickRoll/rickRollVideo'
import { SnakePreview } from '../components/snake/snakePreview'
import { useViewportScale } from '../hooks/useViewportScale'
import './mainPage.css'

const GITHUB = 'https://github.com/olgmhlp'
const LINKEDIN = 'https://www.linkedin.com/in/olegmhlp'
const GITHUB_TICKER =
  'github.com/olgmhlp   github.com/olgmhlp   github.com/olgmhlp   git   '
const LINKEDIN_TICKER = 'linkedin.com/in/olegmhlp   linkedin.com/in/olegmhlp   linkedin   '
const BEHANCE = 'https://www.behance.net/'
const MAIL = 'mailto:hello@olegmhlp.dev'

export function MainPage() {
  useViewportScale()
  const [rickrolled, setRickrolled] = useState(false)

  const toggleTheme = () => {
    document.body.classList.toggle('theme-black')
  }

  const openRickroll = () => {
    setRickrolled(true)
  }

  const flipBack = () => {
    setRickrolled(false)
  }

  return (
    <div className="page-viewport">
      <div className="page-scaler">
        <div className="portfolio-page" data-node-id="14:3">
          <a className="rail rail--github" href={GITHUB} target="_blank" rel="noreferrer">
            <div className="rail__marquee" aria-hidden>
              <div className="rail__rotator rail__rotator--full">
                <div className="rail__track">
                  <span className="rail__text">{GITHUB_TICKER}</span>
                  <span className="rail__text">{GITHUB_TICKER}</span>
                </div>
              </div>
            </div>
          </a>

          <a className="rail rail--linkedin" href={LINKEDIN} target="_blank" rel="noreferrer">
            <div className="rail__marquee" aria-hidden>
              <div className="rail__rotator rail__rotator--main">
                <div className="rail__track rail__track--slow">
                  <span className="rail__text rail__text--light">{LINKEDIN_TICKER}</span>
                  <span className="rail__text rail__text--light">{LINKEDIN_TICKER}</span>
                </div>
              </div>
            </div>
          </a>

          <div className="page-content">
            <div className="page-main-flip">
              <div className={`page-main-flip__inner${rickrolled ? ' page-main-flip__inner--flipped' : ''}`}>
                <div className="page-main-flip__face page-main-flip__face--front">
                  <main className="page-main">
                  <section className="intro">
                    <h1 className="intro__title">
                      I am oleg,
                      <br />
                      Javascript developer
                    </h1>
                    <p className="intro__lead">All that you see i designed and coded for myself</p>
                    <p className="intro__copy">
                      So probably I khow <span className="link">HTML</span>, <span className="link">CSS</span> and{' '}
                      <span className="link">JS</span>, right?
                    </p>
                    <div className="intro__stack">
                      <p>Also i khow:</p>
                      <p>
                        <span className="link">typescript</span>, <span className="link">react</span>,{' '}
                        <span className="link">redux</span>, <span className="link">node.js</span>,{' '}
                        <span className="link">express.js</span>, <span className="link">mongodb</span>,{' '}
                        <span className="link">mongoose</span>,
                      </p>
                      <p>
                        <span className="link">styled components</span>, <span className="link">graphql</span>
                      </p>
                    </div>
                    <p className="intro__portfolio-label">DESIGN PORTFOLIO</p>
                    <a
                      className="behance-link"
                      href={BEHANCE}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Behance portfolio"
                    >
                      Be
                    </a>
                  </section>

                  <p className="widget-title widget-title--calc">{`Calculator on React `}</p>
                  <div className="demo demo--calc">
                    <Calculator />
                  </div>

                  <p className="widget-title widget-title--snake">SNAKE ON VUE</p>
                  <div className="demo demo--snake">
                    <SnakePreview />
                  </div>

                  <ClickMe />

                  <p className="widget-title widget-title--gol">game of life on js</p>
                  <div className="demo demo--gol">
                    <GameOfLife />
                  </div>
                  </main>
                </div>

                <div className="page-main-flip__face page-main-flip__face--back">
                  <RickRollVideo active={rickrolled} paused={false} />
                </div>
              </div>
            </div>

            <footer className="page-footer">
              {rickrolled ? (
                <>
                  <button type="button" className="footer-bar footer-bar--left" onClick={flipBack}>
                    back to black
                  </button>
                  <button
                    type="button"
                    className="footer-bar footer-bar--right"
                    onClick={flipBack}
                    aria-label="Back to main"
                  >
                    <span className="footer-bar__pause" aria-hidden />
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="footer-bar footer-bar--left" onClick={toggleTheme}>
                    back to black
                  </button>
                  <button
                    type="button"
                    className="footer-bar footer-bar--right"
                    onClick={openRickroll}
                    aria-label="Play"
                  >
                    <img src="/assets/play.svg" alt="" width={64} height={64} className="footer-bar__play" />
                  </button>
                </>
              )}
            </footer>
          </div>

          <a className="mail-box" href={MAIL} aria-label="Email">
            <span className="mail-box__icon" aria-hidden>
              <span className="mail-box__envelope">
                <img src="/assets/envelope-body.svg" alt="" className="mail-box__body" width={46} height={19} />
                <img src="/assets/envelope-corner.svg" alt="" className="mail-box__corner mail-box__corner--left" width={13} height={13} />
                <img
                  src="/assets/envelope-corner-rot.svg"
                  alt=""
                  className="mail-box__corner mail-box__corner--right"
                  width={13}
                  height={13}
                />
              </span>
            </span>
          </a>

        </div>
      </div>
    </div>
  )
}