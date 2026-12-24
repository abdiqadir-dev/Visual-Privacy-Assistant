// Small hand-drawn icons, so no icon library is needed.
// They are decorative: the text or label next to them says what they mean.

function Icon({ children, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function BankIcon({ size }) {
  return (
    <Icon size={size}>
      <path d="M3 9.5 12 4l9 5.5z" />
      <path d="M6 12.5v4.5M10 12.5v4.5M14 12.5v4.5M18 12.5v4.5M3.5 20h17" />
    </Icon>
  )
}

export function MessagesIcon({ size }) {
  return (
    <Icon size={size}>
      <path d="M4 5h16v11h-9l-5 4v-4H4z" />
      <path d="M8 9h8M8 12h5" />
    </Icon>
  )
}

export function PrivacyIcon({ size }) {
  return (
    <Icon size={size}>
      <path d="M2.5 12c2.6-4.3 5.8-6.4 9.5-6.400s6.9 2.1 9.5 6.400c-2.6 4.3-5.8 6.4-9.5 6.400S5.1 16.3 2.5 12z" />
      <circle cx="12" cy="12" r="2.8" />
      <path d="M4.5 20 19.5 4" />
    </Icon>
  )
}
