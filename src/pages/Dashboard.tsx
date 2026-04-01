import Window from '../components/Window'
import { Bot, BarChart3, Wallet, TrendingUp, Zap, Shield } from 'lucide-react'

const stats = [
  { label: 'ACTIVE AGENTS', value: '7', icon: Bot, color: 'text-sovereign-green' },
  { label: 'SVRGN BALANCE', value: '12,450', icon: Wallet, color: 'text-sovereign-amber' },
  { label: 'SVRGN-Y YIELD', value: '12.4%', icon: TrendingUp, color: 'text-sovereign-green' },
  { label: 'PREDICTION ACCURACY', value: '73%', icon: BarChart3, color: 'text-sovereign-blue' },
]

const agents = [
  { name: 'researcher', status: 'ACTIVE', task: 'Auto-research: quantum computing', budget: 87 },
  { name: 'analyzer', status: 'ACTIVE', task: 'Market analysis: BTC options', budget: 92 },
  { name: 'creative', status: 'IDLE', task: 'Awaiting assignment', budget: 100 },
  { name: 'meta-agent', status: 'EVOLVING', task: 'Strategy mutation in progress', budget: 45 },
]

const markets = [
  { question: 'AI agents achieve human reasoning by 2028?', yes: 69, volume: '$24K' },
  { question: 'Bitcoin exceeds $200K by 2027?', yes: 57, volume: '$18K' },
  { question: 'Wrong Room Collective hits 100 members?', yes: 72, volume: '$12K' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-sovereign-green glow-strong">
            SOVEREIGN OS DASHBOARD
          </h1>
          <p className="text-sovereign-green-dark text-sm mt-1">
            Welcome back, Jeff. Your agents are working.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-sovereign-green-dark">
          <Shield size={14} className="text-sovereign-green" />
          ENCRYPTED • SOVEREIGN • YOURS
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Window key={stat.label} title={stat.label}>
              <div className="flex items-center justify-between">
                <span className={`text-3xl font-bold ${stat.color} glow`}>
                  {stat.value}
                </span>
                <Icon size={24} className={stat.color} />
              </div>
            </Window>
          )
        })}
      </div>

      {/* Agents & Markets */}
      <div className="grid grid-cols-2 gap-4">
        {/* Active Agents */}
        <Window title="ACTIVE AGENTS">
          <div className="space-y-3">
            {agents.map((agent) => (
              <div key={agent.name} className="flex items-center justify-between py-2 border-b border-sovereign-green/10">
                <div>
                  <div className="text-sovereign-green text-sm font-medium">
                    {agent.name}
                  </div>
                  <div className="text-sovereign-green-dark text-xs">
                    {agent.task}
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-xs ${
                    agent.status === 'ACTIVE' ? 'text-sovereign-green' :
                    agent.status === 'EVOLVING' ? 'text-sovereign-amber' :
                    'text-sovereign-green-dark'
                  }`}>
                    {agent.status}
                  </div>
                  <div className="text-sovereign-green-dark text-xs">
                    🧠 {agent.budget}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Window>

        {/* NOESIS Markets */}
        <Window title="NOESIS PREDICTION MARKETS">
          <div className="space-y-3">
            {markets.map((m, i) => (
              <div key={i} className="py-2 border-b border-sovereign-green/10">
                <div className="text-sovereign-green text-sm mb-2">
                  {m.question}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-sovereign-bg rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-sovereign-green rounded-full transition-all"
                      style={{ width: `${m.yes}%` }}
                    />
                  </div>
                  <span className="text-sovereign-green text-sm font-bold w-12 text-right">
                    {m.yes}%
                  </span>
                  <span className="text-sovereign-green-dark text-xs w-16 text-right">
                    {m.volume}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Window>
      </div>

      {/* System Log */}
      <Window title="SYSTEM LOG">
        <div className="font-mono text-xs space-y-1 max-h-40 overflow-auto">
          <div className="text-sovereign-green-dark">[{new Date().toISOString()}] <span className="text-sovereign-green">SYSTEM ONLINE</span></div>
          <div className="text-sovereign-green-dark">[{new Date().toISOString()}] <span className="text-sovereign-green">7 agents loaded</span></div>
          <div className="text-sovereign-green-dark">[{new Date().toISOString()}] <span className="text-sovereign-green">Encryption: AES-128-CBC + HMAC</span></div>
          <div className="text-sovereign-green-dark">[{new Date().toISOString()}] <span className="text-sovereign-green">LLM backend: Ollama (local)</span></div>
          <div className="text-sovereign-green-dark">[{new Date().toISOString()}] <span className="text-sovereign-amber">NOESIS: 3 markets active</span></div>
          <div className="text-sovereign-green-dark">[{new Date().toISOString()}] <span className="text-sovereign-green">SVRGN-Y: 100% hard asset backed</span></div>
          <div className="text-sovereign-green-dark">[{new Date().toISOString()}] <span className="text-sovereign-green">READY FOR DEPLOYMENT</span></div>
        </div>
      </Window>
    </div>
  )
}
