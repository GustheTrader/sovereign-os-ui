import Window from '../components/Window'
import { BarChart3, TrendingUp, Users } from 'lucide-react'

const markets = [
  {
    id: 1,
    question: 'Will AI agents achieve human-level reasoning by 2028?',
    category: 'REALITY OS',
    yes: 69,
    no: 31,
    volume: '$24,500',
    predictions: 23,
    closes: '2026-04-30',
  },
  {
    id: 2,
    question: 'Will Bitcoin exceed $200K by end of 2027?',
    category: 'MACRO',
    yes: 57,
    no: 43,
    volume: '$18,200',
    predictions: 15,
    closes: '2026-04-30',
  },
  {
    id: 3,
    question: 'Will the Wrong Room Collective reach 100 members by Q4 2026?',
    category: 'WRONG ROOM',
    yes: 72,
    no: 28,
    volume: '$12,800',
    predictions: 18,
    closes: '2026-04-30',
  },
  {
    id: 4,
    question: 'Will Sovereign Yield (SVRGN-Y) launch by Q3 2026?',
    category: 'REALITY OS',
    yes: 81,
    no: 19,
    volume: '$8,400',
    predictions: 12,
    closes: '2026-06-30',
  },
  {
    id: 5,
    question: 'Will Paperclip Agentic have 10 paying customers by Q4 2026?',
    category: 'WRONG ROOM',
    yes: 45,
    no: 55,
    volume: '$6,200',
    predictions: 9,
    closes: '2026-12-31',
  },
]

const leaderboard = [
  { rank: 1, member: 'jeff', accuracy: 0.81, predictions: 47, score: 12.4 },
  { rank: 2, member: 'sunset', accuracy: 0.78, predictions: 52, score: 11.8 },
  { rank: 3, member: 'alice', accuracy: 0.74, predictions: 31, score: 9.2 },
  { rank: 4, member: 'bob', accuracy: 0.69, predictions: 28, score: 7.8 },
  { rank: 5, member: 'charlie', accuracy: 0.62, predictions: 19, score: 5.4 },
]

export default function Markets() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-sovereign-green glow-strong">
          NOESIS — PREDICTION MARKETS
        </h1>
        <p className="text-sovereign-green-dark text-sm mt-1">
          Collective intelligence. Signal-driven. Sovereign.
        </p>
      </div>

      {/* Markets */}
      <Window title="OPEN MARKETS">
        <div className="space-y-4">
          {markets.map((m) => (
            <div key={m.id} className="p-4 border border-sovereign-green/10 rounded">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="text-sovereign-green text-sm font-medium mb-1">
                    {m.question}
                  </div>
                  <div className="text-sovereign-green-dark text-xs">
                    {m.category} • {m.predictions} predictions • Vol: {m.volume} • Closes: {m.closes}
                  </div>
                </div>
              </div>

              {/* Price bar */}
              <div className="flex items-center gap-3">
                <span className="text-sovereign-green text-xs w-8">YES</span>
                <div className="flex-1 flex h-6 rounded overflow-hidden">
                  <div
                    className="bg-sovereign-green/30 flex items-center justify-center text-xs font-bold"
                    style={{ width: `${m.yes}%` }}
                  >
                    {m.yes}%
                  </div>
                  <div
                    className="bg-sovereign-red/20 flex items-center justify-center text-xs font-bold text-sovereign-red"
                    style={{ width: `${m.no}%` }}
                  >
                    {m.no}%
                  </div>
                </div>
                <span className="text-sovereign-red text-xs w-8 text-right">NO</span>
              </div>
            </div>
          ))}
        </div>
      </Window>

      {/* Leaderboard */}
      <Window title="LEADERBOARD">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-sovereign-green-dark text-xs border-b border-sovereign-green/10">
              <th className="text-left py-2">#</th>
              <th className="text-left py-2">MEMBER</th>
              <th className="text-right py-2">ACCURACY</th>
              <th className="text-right py-2">PREDICTIONS</th>
              <th className="text-right py-2">SCORE</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((entry) => (
              <tr key={entry.rank} className="border-b border-sovereign-green/5">
                <td className="py-2 text-sovereign-amber font-bold">{entry.rank}</td>
                <td className="py-2 text-sovereign-green">{entry.member}</td>
                <td className="py-2 text-right text-sovereign-green">{(entry.accuracy * 100).toFixed(0)}%</td>
                <td className="py-2 text-right text-sovereign-green-dark">{entry.predictions}</td>
                <td className="py-2 text-right text-sovereign-green font-bold">{entry.score.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Window>
    </div>
  )
}
