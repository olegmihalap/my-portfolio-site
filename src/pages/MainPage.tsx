import { useState } from 'react'
import { Calculator } from '../components/calculator/calculator'
import { ClickMe } from '../components/clickMe/clickMe'
import { GameOfLife } from '../components/gameOfLife/gameOfLife'
import { RickRollVideo } from '../components/rickRoll/rickRollVideo'
import { SnakePreview } from '../components/snake/snakePreview'
import { useViewportScale } from '../hooks/useViewportScale'
import { toggleThemeBlack } from '../theme/theme'
import { IntroSection } from './portfolio/introSection'
import { MailBox } from './portfolio/mailBox'
import { MainFlip } from './portfolio/mainFlip'
import { PageFooter } from './portfolio/pageFooter'
import { SideRail } from './portfolio/sideRail'
import { GITHUB_TICKER, LINKEDIN_TICKER, SITE_LINKS } from './portfolio/siteLinks'
import './mainPage.css'

export function MainPage() {
  useViewportScale()
  const [rickrolled, setRickrolled] = useState(false)

  return (
    <div className="page-viewport">
      <div className="page-scaler">
        <div className="portfolio-page" data-node-id="14:3">
          <SideRail href={SITE_LINKS.github} variant="github" ticker={GITHUB_TICKER} />
          <SideRail href={SITE_LINKS.linkedin} variant="linkedin" ticker={LINKEDIN_TICKER} />

          <div className="page-content">
            <MainFlip
              flipped={rickrolled}
              front={
                <main className="page-main">
                  <IntroSection behanceHref={SITE_LINKS.behance} />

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
              }
              back={<RickRollVideo active={rickrolled} paused={false} />}
            />

            <PageFooter
              rickrolled={rickrolled}
              onThemeToggle={() => toggleThemeBlack()}
              onOpenRickroll={() => setRickrolled(true)}
              onFlipBack={() => setRickrolled(false)}
            />
          </div>

          <MailBox href={SITE_LINKS.mail} />
        </div>
      </div>
    </div>
  )
}