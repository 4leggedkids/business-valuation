function impactBadge(impact) {
  if (impact === 'High') return 'bg-coral text-white'
  if (impact === 'Medium') return 'bg-orange-400 text-white'
  return 'bg-brand-gray text-gray-600'
}

export default function ImprovementTips({ tips }) {
  return (
    <div className="mb-8">
      <h3 className="font-heading font-bold text-xl text-secondary mb-4">
        How to Improve Your Valuation
      </h3>

      {tips.length === 0 ? (
        <p className="text-gray-500 text-sm">
          Your business scores well across all categories. Keep maintaining these strengths
          as you approach a sale.
        </p>
      ) : (
        <div className="space-y-4">
          {tips.map((tip, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${impactBadge(tip.impact)}`}>
                  {tip.impact} Impact
                </span>
                <span className="text-xs text-gray-400">{tip.multipleImpact}</span>
              </div>
              <p className="text-xs text-teal uppercase tracking-wide font-bold mb-1">
                {tip.category}
              </p>
              <p className="font-heading font-bold text-secondary mb-3">{tip.title}</p>
              <div className="space-y-3">
                {tip.description.split('\n\n').map((para, pi) => (
                  <p key={pi} className="text-gray-600 text-sm leading-relaxed">{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
