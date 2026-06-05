const fmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export default function ResultsCard({ valuationResult, businessTypeData }) {
  const {
    metricUsed,
    earnings,
    multipleRange,
    valuationLow,
    valuationMid,
    valuationHigh,
    hasNegativeEarnings,
  } = valuationResult

  if (hasNegativeEarnings) {
    return (
      <div className="bg-coral/10 border border-coral rounded-xl p-6 text-coral">
        <p className="font-heading font-bold text-lg mb-1">No Positive Earnings Basis</p>
        <p className="text-sm">
          Your current expenses exceed your revenue. Your business does not have a positive
          earnings base for a traditional valuation. Focus on improving profitability before
          going to market.
        </p>
      </div>
    )
  }

  return (
    <div className="mb-8">
      <h2 className="font-accent text-4xl text-secondary mb-2">Your Business Valuation</h2>
      <p className="text-gray-500 text-sm mb-6">
        Based on your {metricUsed} of{' '}
        <span className="font-bold text-secondary">{fmt.format(earnings)}</span>
      </p>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-brand-gray rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Low</p>
          <p className="font-heading font-bold text-xl text-secondary">{fmt.format(valuationLow)}</p>
        </div>
        <div className="bg-primary rounded-xl p-4 text-center shadow-md scale-105">
          <p className="text-xs text-black/60 uppercase tracking-wide mb-1">Likely</p>
          <p className="font-heading font-bold text-2xl text-secondary">{fmt.format(valuationMid)}</p>
        </div>
        <div className="bg-brand-gray rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">High</p>
          <p className="font-heading font-bold text-xl text-secondary">{fmt.format(valuationHigh)}</p>
        </div>
      </div>

      <p className="text-xs text-gray-400 text-center">
        Using a {multipleRange.low}x – {multipleRange.mid}x – {multipleRange.high}x {metricUsed} multiple
        {businessTypeData && ` (${businessTypeData.label})`}
      </p>
    </div>
  )
}
