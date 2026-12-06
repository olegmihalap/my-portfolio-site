type SideRailProps = {
  href: string
  variant: 'github' | 'linkedin'
  ticker: string
}

export function SideRail({ href, variant, ticker }: SideRailProps) {
  const isLinkedin = variant === 'linkedin'

  return (
    <a
      className={`rail rail--${variant}`}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <div className="rail__marquee" aria-hidden>
        <div className={`rail__rotator${isLinkedin ? ' rail__rotator--main' : ' rail__rotator--full'}`}>
          <div className={`rail__track${isLinkedin ? ' rail__track--slow' : ''}`}>
            <span className={`rail__text${isLinkedin ? ' rail__text--light' : ''}`}>{ticker}</span>
            <span className={`rail__text${isLinkedin ? ' rail__text--light' : ''}`}>{ticker}</span>
          </div>
        </div>
      </div>
    </a>
  )
}