// The phone's home screen: a clock and one icon per app.
export default function HomeScreen({ now, apps, onOpen }) {
  return (
    <div className="home-screen">
      <p className="home-clock">
        {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
      </p>
      <p className="home-date">
        {now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
      </p>

      <nav className="home-apps" aria-label="Apps">
        {apps.map((app) => (
          <button key={app.id} type="button" onClick={() => onOpen(app.id)}>
            <img className="app-icon" src={app.icon} alt="" />
            {app.name}
          </button>
        ))}
      </nav>
    </div>
  )
}
