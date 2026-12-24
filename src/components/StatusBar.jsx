// The strip at the very top of the phone: time, signal and battery.
export default function StatusBar({ now }) {
  return (
    <div className="status-bar">
      <span>{now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
      <svg width="50" height="14" viewBox="0 0 50 14" fill="currentColor" aria-hidden="true">
        <rect x="0" y="9" width="3" height="4" rx="1" />
        <rect x="5" y="6" width="3" height="7" rx="1" />
        <rect x="10" y="3" width="3" height="10" rx="1" />
        <rect x="22.5" y="2.5" width="22" height="10" rx="3" fill="none" stroke="currentColor" />
        <rect x="24.5" y="4.5" width="14" height="6" rx="1.5" />
        <rect x="46" y="5.5" width="2" height="4" rx="1" />
      </svg>
    </div>
  )
}
