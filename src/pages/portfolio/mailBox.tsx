type MailBoxProps = {
  href: string
}

export function MailBox({ href }: MailBoxProps) {
  return (
    <a className="mail-box" href={href} aria-label="Email">
      <span className="mail-box__icon" aria-hidden>
        <span className="mail-box__envelope">
          <img src="/assets/envelope-body.svg" alt="" className="mail-box__body" width={46} height={19} />
          <img
            src="/assets/envelope-corner.svg"
            alt=""
            className="mail-box__corner mail-box__corner--left"
            width={13}
            height={13}
          />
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
  )
}