import Router from 'preact-router'
import { Home } from './pages/Home.jsx'
import { WayzzaPrivacy } from './pages/WayzzaPrivacy.jsx'
import { SignalizePrivacy } from './pages/SignalizePrivacy.jsx'
import { CtsPlayerPrivacy } from './pages/CtsPlayerPrivacy.jsx'

export function App() {
  return (
    <Router>
      <Home path="/" />
      <WayzzaPrivacy path="/wayzza-privacy" />
      <SignalizePrivacy path="/signalize-privacy" />
      <CtsPlayerPrivacy path="/cts-player-privacy" />
    </Router>
  )
}
