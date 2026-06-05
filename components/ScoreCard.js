const CATEGORIES = [
  { key: 'revenueQuality', label: 'Revenue Quality' },
  { key: 'profitability', label: 'Profitability' },
  { key: 'transferability', label: 'Transferability' },
  { key: 'operations', label: 'Operations' },
  { key: 'marketPresence', label: 'Market Presence' },
]

function barColor(label) {
  if (label === 'Excellent') return 'bg-teal'
  if (label === 'Good') return 'bg-primary'
  if (label === 'Needs Work') return 'bg-orange-400'
  return 'bg-coral'
}

function badgeClasses(label) {
  if (label === 'Excellent') return 'bg-teal text-white'
  if (label === 'Good') return 'bg-primary text-black'
  if (label === 'Needs Work') return 'bg-orange-400 text-white'
  return 'bg-coral text-white'
}

export default function ScoreCard({ scores }) {
  return (
    <div className="mb-8">
      <h3 className="font-heading font-bold text-xl text-secondary mb-4">Your Business Scorecard</h3>
      <div className="space-y-4">
        {CATEGORIES.map(({ key, label }) => {
          const { score, label: scoreLabel } = scores[key]
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-heading font-bold text-secondary">{label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${badgeClasses(scoreLabel)}`}>
                  {scoreLabel}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`${barColor(scoreLabel)} h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
