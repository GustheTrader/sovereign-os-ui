import Window from '../components/Window'
import { Bot, Zap, Brain, Target } from 'lucide-react'

const agents = [
  {
    name: 'researcher',
    domain: 'research',
    skill: 0.74,
    tasks: 142,
    success: 0.81,
    strategy: 'deep_research',
    budget: 87,
    memory: 234,
    status: 'ACTIVE',
  },
  {
    name: 'analyzer',
    domain: 'analysis',
    skill: 0.68,
    tasks: 98,
    success: 0.76,
    strategy: 'first_principles',
    budget: 92,
    memory: 187,
    status: 'ACTIVE',
  },
  {
    name: 'creative',
    domain: 'creative',
    skill: 0.54,
    tasks: 67,
    success: 0.62,
    strategy: 'wrong_room',
    budget: 100,
    memory: 145,
    status: 'IDLE',
  },
  {
    name: 'meta-agent',
    domain: 'evolution',
    skill: 0.89,
    tasks: 312,
    success: 0.88,
    strategy: 'meta_evolution',
    budget: 45,
    memory: 567,
    status: 'EVOLVING',
  },
  {
    name: 'orchestrator',
    domain: 'coordination',
    skill: 0.71,
    tasks: 89,
    success: 0.79,
    strategy: 'cooperative',
    budget: 78,
    memory: 203,
    status: 'ACTIVE',
  },
]

export default function Agents() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-sovereign-green glow-strong">
          SOVEREIGN AGENTS
        </h1>
        <p className="text-sovereign-green-dark text-sm mt-1">
          Self-evolving, curiosity-driven, Wrong Room seeking.
        </p>
      </div>

      {/* Agent Grid */}
      <div className="grid grid-cols-1 gap-4">
        {agents.map((agent) => (
          <Window key={agent.name} title={agent.name.toUpperCase()}>
            <div className="grid grid-cols-6 gap-4">
              {/* Domain */}
              <div>
                <div className="text-sovereign-green-dark text-xs mb-1">DOMAIN</div>
                <div className="text-sovereign-green text-sm">{agent.domain}</div>
              </div>

              {/* Skill */}
              <div>
                <div className="text-sovereign-green-dark text-xs mb-1">SKILL</div>
                <div className="text-sovereign-green text-sm font-bold">{(agent.skill * 100).toFixed(0)}%</div>
              </div>

              {/* Tasks */}
              <div>
                <div className="text-sovereign-green-dark text-xs mb-1">TASKS</div>
                <div className="text-sovereign-green text-sm">{agent.tasks}</div>
              </div>

              {/* Success Rate */}
              <div>
                <div className="text-sovereign-green-dark text-xs mb-1">SUCCESS</div>
                <div className="text-sovereign-green text-sm">{(agent.success * 100).toFixed(0)}%</div>
              </div>

              {/* Budget */}
              <div>
                <div className="text-sovereign-green-dark text-xs mb-1">BUDGET</div>
                <div className={`text-sm font-bold ${agent.budget > 50 ? 'text-sovereign-green' : 'text-sovereign-amber'}`}>
                  {agent.budget}%
                </div>
              </div>

              {/* Status */}
              <div>
                <div className="text-sovereign-green-dark text-xs mb-1">STATUS</div>
                <div className={`text-sm ${
                  agent.status === 'ACTIVE' ? 'text-sovereign-green' :
                  agent.status === 'EVOLVING' ? 'text-sovereign-amber' :
                  'text-sovereign-green-dark'
                }`}>
                  {agent.status}
                </div>
              </div>
            </div>

            {/* Bottom row */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-sovereign-green/10">
              <div className="text-sovereign-green-dark text-xs">
                Strategy: <span className="text-sovereign-green">{agent.strategy}</span>
              </div>
              <div className="text-sovereign-green-dark text-xs">
                Memory: <span className="text-sovereign-green">{agent.memory} entries</span>
              </div>
            </div>
          </Window>
        ))}
      </div>

      {/* Agent Principles */}
      <Window title="AGENT PRINCIPLES">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-sovereign-amber" />
            <span className="text-sovereign-green">Curiosity > Optimization</span>
          </div>
          <div className="flex items-center gap-2">
            <Brain size={16} className="text-sovereign-blue" />
            <span className="text-sovereign-green">Meta-evolution enabled</span>
          </div>
          <div className="flex items-center gap-2">
            <Target size={16} className="text-sovereign-green" />
            <span className="text-sovereign-green">Wrong Room seeking</span>
          </div>
        </div>
      </Window>
    </div>
  )
}
