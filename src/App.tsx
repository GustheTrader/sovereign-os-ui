import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Agents from './pages/Agents'
import Markets from './pages/Markets'
import Portfolio from './pages/Portfolio'

type Page = 'dashboard' | 'agents' | 'markets' | 'portfolio'

export default function App() {
  const [page, setPage] = useState<Page>('dashboard')

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />
      case 'agents': return <Agents />
      case 'markets': return <Markets />
      case 'portfolio': return <Portfolio />
      default: return <Dashboard />
    }
  }

  return (
    <div className="flex min-h-screen bg-sovereign-bg">
      <Sidebar page={page} onNavigate={setPage} />
      <main className="flex-1 p-6 overflow-auto">
        {renderPage()}
      </main>
    </div>
  )
}
