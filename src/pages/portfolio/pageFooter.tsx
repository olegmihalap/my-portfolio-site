type PageFooterProps = {
  rickrolled: boolean
  onThemeToggle: () => void
  onOpenRickroll: () => void
  onFlipBack: () => void
}

export function PageFooter({ rickrolled, onThemeToggle, onOpenRickroll, onFlipBack }: PageFooterProps) {
  if (rickrolled) {
    return (
      <footer className="page-footer">
        <button type="button" className="footer-bar footer-bar--left" onClick={onFlipBack}>
          back to black
        </button>
        <button
          type="button"
          className="footer-bar footer-bar--right"
          onClick={onFlipBack}
          aria-label="Back to main"
        >
          <span className="footer-bar__pause" aria-hidden />
        </button>
      </footer>
    )
  }

  return (
    <footer className="page-footer">
      <button type="button" className="footer-bar footer-bar--left" onClick={onThemeToggle}>
        back to black
      </button>
      <button
        type="button"
        className="footer-bar footer-bar--right"
        onClick={onOpenRickroll}
        aria-label="Play"
      >
        <img src="/assets/play.svg" alt="" width={64} height={64} className="footer-bar__play" />
      </button>
    </footer>
  )
}