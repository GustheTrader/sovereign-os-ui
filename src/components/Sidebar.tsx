import { Bot, BarChart3, Wallet, LayoutDashboard } from 'lucide-react'

type Page = 'dashboard' | 'agents' | 'markets' | 'portfolio'

interface Props {
  page: Page
  onNavigate: (page: Page) => void
}

const nav = [
  { id: 'dashboard' as Page, label: 'DASHBOARD', icon: LayoutDashboard },
  { id: 'agents' as Page, label: 'AGENTS', icon: Bot },
  { id: 'markets' as Page, label: 'NOESIS', icon: BarChart3 },
  { id: 'portfolio' as Page, label: 'PORTFOLIO', icon: Wallet },
]

export default function Sidebar({ page, onNavigate }: Props) {
  return (
    <aside className="w-56 bg-sovereign-surface border-r border-sovereign-green/20 flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-sovereign-green/20">
        <div className="text-sovereign-green font-bold text-lg glow-strong">
          SOVEREIGN OS
        </div>
        <div className="text-sovereign-green-dark text-xs mt-1">
          v1.0 — Wrong Room Collective
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        {nav.map((item) => {
          const Icon = item.icon
          const active = page === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all
                ${active
                  ? 'bg-sovereign-green/10 text-sovereign-green border-l-2 border-sovereign-green glow'
                  : 'text-sovereign-green-dark hover:text-sovereign-green hover:bg-sovereign-green/5'
                }`}
            >
              <Icon size={16} />
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Status */}
      <div className="p-4 border-t border-sovereign-green/20">
        <div className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full bg-sovereign-green animate-pulse-slow" />
          <span className="text-sovereign-green-dark">SYSTEM ONLINE</span>
        </div>
        <div className="text-sovereign-green-dark/50 text-xs mt-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </div>
      </div>
    </aside>
  )
}
