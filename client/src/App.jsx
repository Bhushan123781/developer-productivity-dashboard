import { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'

export default function App() {
  const [hasData, setHasData] = useState(false)
  const [resetKey, setResetKey] = useState(0)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar
        hasData={hasData}
        onReset={() => { setHasData(false); setResetKey(k => k + 1) }}
      />
      <main>
        <Dashboard
          key={resetKey}
          onDataLoaded={() => setHasData(true)}
        />
      </main>
    </div>
  )
}
