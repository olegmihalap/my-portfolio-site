type IntroSectionProps = {
  behanceHref: string
}

export function IntroSection({ behanceHref }: IntroSectionProps) {
  return (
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
        href={behanceHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Behance portfolio"
      >
        Be
      </a>
    </section>
  )
}