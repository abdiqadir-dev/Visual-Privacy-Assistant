import { useEffect, useState } from 'react'
import bankIcon from '../images/Fleeca_Bank_App_Icon.png'
import messagesIcon from '../images/Messaging_App_Icon.png'
import privacyIcon from '../images/Visual_Privacy_Assistant_App_Icon.png'
import BankingPage from '../pages/BankingPage.jsx'
import MessagesPage from '../pages/MessagesPage.jsx'
import PrivacyPage from '../pages/PrivacyPage.jsx'
import HomeScreen from './HomeScreen.jsx'
import StatusBar from './StatusBar.jsx'

// To add an app to the phone, add one line here (and a theme- colour in App.css).
const APPS = [
  { id: 'bank', name: 'Fleeca Bank', icon: bankIcon, Page: BankingPage },
  { id: 'messages', name: 'Messages', icon: messagesIcon, Page: MessagesPage },
  { id: 'privacy', name: 'Privacy Assistant', icon: privacyIcon, Page: PrivacyPage },
]

// The simulated phone. openApp is null on the home screen, otherwise an app id.
export default function Phone() {
  const [openApp, setOpenApp] = useState(null)
  const [now, setNow] = useState(() => new Date())

  // Keep the phone's clock right.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 5000)
    return () => clearInterval(timer)
  }, [])

  const app = APPS.find((item) => item.id === openApp)

  return (
    <div className="phone" role="group" aria-label="Phone">
      <div className={`phone-screen theme-${openApp ?? 'home'}`}>
        <StatusBar now={now} />

        <main className="phone-main">
          {app ? (
            <div className="phone-app">
              <app.Page />
            </div>
          ) : (
            <HomeScreen now={now} apps={APPS} onOpen={setOpenApp} />
          )}
        </main>

        <button
          type="button"
          className="home-bar"
          aria-label="Go to home screen"
          title="Home"
          onClick={() => setOpenApp(null)}
        />
      </div>
    </div>
  )
}
