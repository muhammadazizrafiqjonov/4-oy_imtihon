type IconProps = { className?: string }

export const Logo = ({ muted = false }: { muted?: boolean }) => (
  <span className="inline-flex items-end gap-px text-[22px] font-extrabold tracking-tight text-ink">
    <span>Uz</span>
    <svg className="mx-px mb-px" width="14" height="22" viewBox="0 0 14 22" fill="none">
      <path
        d="M3.2 3.2c0-.7.6-1.3 1.3-1.3h.5V.8h1.3v1.1h1.4V.8h1.3v1.1h.5c.7 0 1.3.6 1.3 1.3v1.4c0 .5-.2.9-.6 1.2l-.8.6.7 5.2H4l.6-5.2-.8-.6c-.4-.3-.6-.7-.6-1.2V3.2ZM3.4 14h7.2l.7 4.4H2.7L3.4 14ZM2 19.4h10V22H2v-2.6Z"
        fill="#1C92E0"
      />
    </svg>
    <span className={muted ? 'text-muted' : 'text-ink'}>Chess</span>
  </span>
)

export const Search = ({ className }: IconProps) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
    <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const Cart = ({ className }: IconProps) => (
  <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M3 4h2l1.6 11.2a1.5 1.5 0 0 0 1.5 1.3h8.3a1.5 1.5 0 0 0 1.5-1.2L19.5 7H6"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="9" cy="20" r="1.4" fill="currentColor" />
    <circle cx="17" cy="20" r="1.4" fill="currentColor" />
  </svg>
)

export const Bell = ({ className }: IconProps) => (
  <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M18 8.5a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M10.3 20a2 2 0 0 0 3.4 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
)

export const LoginArrow = ({ className }: IconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M15 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M10 17l5-5-5-5M15 12H3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Chevron = ({ className }: IconProps) => (
  <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChevronRight = ({ className }: IconProps) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Home = ({ className }: IconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
)

export const ArrowRight = ({ className }: IconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path d="M9 12h6m-2.5-3 3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Instagram = ({ className }: IconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
  </svg>
)

export const Telegram = ({ className }: IconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M21 4 3 11l5 2 2 6 3-4 5 4 3-15Z" fill="currentColor" />
  </svg>
)

export const Youtube = ({ className }: IconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="6" width="18" height="12" rx="3" fill="currentColor" />
    <path d="m10 9 5 3-5 3V9Z" fill="#1A1D1F" />
  </svg>
)

export const Twitter = ({ className }: IconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M22 5.8c-.7.3-1.5.5-2.3.6a4 4 0 0 0 1.8-2.2c-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.8 3.6A11.3 11.3 0 0 1 4 4.5a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.7-.5a4 4 0 0 0 3.2 3.9c-.5.2-1.1.2-1.7.1a4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18a11.3 11.3 0 0 0 17.4-9.5c.8-.6 1.5-1.3 2-2.1l-1.4-.6Z"
      fill="currentColor"
    />
  </svg>
)

export const Facebook = ({ className }: IconProps) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M14 8h2.5V4.5H14c-2.2 0-3.5 1.4-3.5 3.7V10H8v3.5h2.5V21H14v-7.5h2.6L17 10h-3V8.5c0-.4.3-.5.6-.5H14V8Z"
      fill="currentColor"
    />
  </svg>
)

export const YoshlarLogo = ({ className }: IconProps) => (
  <svg className={className} width="22" height="22" viewBox="0 0 32 32" fill="none">
    <path d="M4 6h11l-7 10h7L7 28l3-12H4l0-10Z" fill="#3DDC84" />
  </svg>
)
