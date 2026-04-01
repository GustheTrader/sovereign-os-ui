import Window from '../components/Window'
import { Wallet, TrendingUp, Shield, Coins } from 'lucide-react'

const holdings = [
  { asset: 'Bitcoin (BTC)', allocation: 30, value: '$45,200', change: '+2.4%', color: 'text-sovereign-amber' },
  { asset: 'Gold (XAU)', allocation: 25, value: '$37,650', change: '+0.8%', color: 'text-yellow-400' },
  { asset: 'Ethereum (ETH)', allocation: 20, value: '$30,100', change: '+3.1%', color: 'text-sovereign-blue' },
  { asset: 'Silver (XAG)', allocation: 15, value: '$22,600', change: '+1.2%', color: 'text-gray-400' },
  { asset: 'Platinum (XPT)', allocation: 10, value: '$15,050', change: '-0.3%', color: 'text-gray-300' },
]

const tokens = [
  { token: 'SVRGN', balance: '12,450', value: '$1,245', type: 'Utility' },
  { token: 'SVRGN-Y', balance: '8,750', value: '$8,750', type: 'Stablecoin' },
]

export default function Portfolio() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-sovereign-green glow-strong">
          SOVEREIGN PORTFOLIO
        </h1>
        <p className="text-sovereign-green-dark text-sm mt-1">
          Hard assets. Real yield. Sovereign money.
        </p>
      </div>

      {/* Total Value */}
      <Window title="TOTAL VALUE">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-4xl font-bold text-sovereign-green glow-strong">
              $160,600
            </div>
            <div className="text-sovereign-green-dark text-sm mt-1">
              100% hard asset backed
            </div>
          </div>
          <div className="text-right">
            <div className="text-sovereign-green text-lg font-bold">+12.4%</div>
            <div className="text-sovereign-green-dark text-xs">Annual yield</div>
          </div>
        </div>
      </Window>

      {/* Hard Assets */}
      <Window title="HARD ASSET RESERVES">
        <div className="space-y-3">
          {holdings.map((h) => (
            <div key={h.asset} className="flex items-center justify-between py-2 border-b border-sovereign-green/10">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  h.color === 'text-sovereign-amber' ? 'bg-sovereign-amber' :
                  h.color === 'text-yellow-400' ? 'bg-yellow-400' :
                  h.color === 'text-sovereign-blue' ? 'bg-sovereign-blue' :
                  h.color === 'text-gray-400' ? 'bg-gray-400' :
                  'bg-gray-300'
                }`} />
                <div>
                  <div className="text-sovereign-green text-sm">{h.asset}</div>
                  <div className="text-sovereign-green-dark text-xs">{h.allocation}% of reserves</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sovereign-green text-sm font-bold">{h.value}</div>
                <div className={`text-xs ${h.change.startsWith('+') ? 'text-sovereign-green' : 'text-sovereign-red'}`}>
                  {h.change}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Window>

      {/* Tokens */}
      <div className="grid grid-cols-2 gap-4">
        <Window title="SVRGN (UTILITY TOKEN)">
          <div className="text-center">
            <div className="text-3xl font-bold text-sovereign-amber glow">12,450</div>
            <div className="text-sovereign-green-dark text-sm mt-1">Value: $1,245</div>
            <div className="text-sovereign-green-dark text-xs mt-2">
              Earn by predictions, insights, contributions
            </div>
          </div>
        </Window>

        <Window title="SVRGN-Y (STABLECOIN)">
          <div className="text-center">
            <div className="text-3xl font-bold text-sovereign-green glow">8,750</div>
            <div className="text-sovereign-green-dark text-sm mt-1">Value: $8,750 @ $1.00</div>
            <div className="text-sovereign-green text-xs mt-2">
              12.4% annual yield • Hard asset backed
            </div>
          </div>
        </Window>
      </div>

      {/* Yield */}
      <Window title="YIELD STRATEGIES">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="p-3 border border-sovereign-green/10 rounded">
            <div className="text-sovereign-green-dark text-xs mb-1">BTC COVERED CALLS</div>
            <div className="text-sovereign-green text-lg font-bold">14.2%</div>
            <div className="text-sovereign-green-dark text-xs">Annual target</div>
          </div>
          <div className="p-3 border border-sovereign-green/10 rounded">
            <div className="text-sovereign-green-dark text-xs mb-1">ETH STAKING</div>
            <div className="text-sovereign-green text-lg font-bold">4.1%</div>
            <div className="text-sovereign-green-dark text-xs">Annual target</div>
          </div>
          <div className="p-3 border border-sovereign-green/10 rounded">
            <div className="text-sovereign-green-dark text-xs mb-1">GOLD/SILVER OPTIONS</div>
            <div className="text-sovereign-green text-lg font-bold">8.7%</div>
            <div className="text-sovereign-green-dark text-xs">Annual target</div>
          </div>
        </div>
      </Window>

      {/* Sovereignty */}
      <Window title="SOVEREIGNTY STATUS">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-sovereign-green" />
            <span className="text-sovereign-green">Self-custodied</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-sovereign-green" />
            <span className="text-sovereign-green">Multi-sig secured</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-sovereign-green" />
            <span className="text-sovereign-green">Monthly audits</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-sovereign-green" />
            <span className="text-sovereign-green">No counterparty risk</span>
          </div>
        </div>
      </Window>
    </div>
  )
}
