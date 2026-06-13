const TIERS = [
  {
    key: '90days',
    label: 'Next 90 Days',
    sublabel: 'Quick wins — low cost, high signal',
    accent: 'bg-teal',
    border: 'border-teal',
    badge: 'bg-teal text-white',
    number: 'text-teal',
  },
  {
    key: '3months',
    label: '3 Months',
    sublabel: 'Build momentum — start seeing results',
    accent: 'bg-primary',
    border: 'border-primary',
    badge: 'bg-primary text-black',
    number: 'text-black',
  },
  {
    key: '6months',
    label: '6 Months',
    sublabel: 'Structural changes — raise your floor',
    accent: 'bg-orange-400',
    border: 'border-orange-400',
    badge: 'bg-orange-400 text-white',
    number: 'text-orange-400',
  },
  {
    key: '1year',
    label: '1 Year',
    sublabel: 'Foundation for exit — change your multiple',
    accent: 'bg-coral',
    border: 'border-coral',
    badge: 'bg-coral text-white',
    number: 'text-coral',
  },
]

const CATEGORY_COLORS = {
  'Revenue Quality': 'text-teal',
  'Profitability': 'text-green-600',
  'Transferability': 'text-coral',
  'Operations': 'text-orange-500',
  'Market Presence': 'text-primary',
}

export default function ImprovementRoadmap({ roadmap }) {
  const hasAnyActions = Object.values(roadmap).some((tier) => tier.length > 0)

  return (
    <div className="mb-8">
      <h3 className="font-heading font-bold text-xl text-secondary mb-1">
        Your Action Plan
      </h3>
      <p className="text-sm text-gray-500 mb-6">
        Research from the{' '}
        <span className="font-semibold">Exit Planning Institute</span> shows it
        typically takes 3–5 years to fully prepare a business for a maximum-value
        exit. Every improvement below compounds toward your number — whether you
        plan to sell or simply want to run a stronger business.
      </p>

      <blockquote className="border-l-4 border-primary pl-4 mb-6 italic text-gray-600 text-sm">
        "Exit planning is a daily thing — even if you don't plan to go to market,
        exit planning is just good business."
        <span className="block not-italic font-semibold text-secondary mt-1">
          — Janie Budnick, PetBiz University
        </span>
      </blockquote>

      {!hasAnyActions ? (
        <p className="text-gray-500 text-sm">
          Your business is well-positioned across all categories. Focus on
          maintaining these strengths as you approach a sale.
        </p>
      ) : (
        <div className="space-y-6">
          {TIERS.map((tier) => {
            const actions = roadmap[tier.key]
            if (!actions || actions.length === 0) return null

            return (
              <div key={tier.key} className={`border-l-4 ${tier.border} rounded-r-xl bg-white shadow-sm overflow-hidden`}>
                {/* Tier header */}
                <div className={`${tier.accent} px-5 py-3 flex items-baseline gap-3`}>
                  <span className={`font-heading font-bold text-lg ${tier.key === '3months' ? 'text-black' : 'text-white'}`}>
                    {tier.label}
                  </span>
                  <span className={`text-xs ${tier.key === '3months' ? 'text-black/70' : 'text-white/80'}`}>
                    {tier.sublabel}
                  </span>
                </div>

                {/* Actions */}
                <div className="divide-y divide-gray-100">
                  {actions.map((item, i) => (
                    <div key={i} className="px-5 py-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs font-bold uppercase tracking-wide ${CATEGORY_COLORS[item.category] ?? 'text-gray-500'}`}>
                          {item.category}
                        </span>
                      </div>
                      <p className="text-secondary font-heading font-semibold text-sm mb-1">
                        {item.action}
                      </p>
                      <p className="text-xs text-gray-500">
                        <span className="font-semibold text-gray-700">Why it matters: </span>
                        {item.why}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
