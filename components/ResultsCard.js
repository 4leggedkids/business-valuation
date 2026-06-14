const fmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export default function ResultsCard({ valuationResult, businessTypeData, businessType }) {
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

  // combination has per-metric variants; all others use metricExplainer directly
  const metricExplainer =
    businessTypeData?.metricExplainerByMetric?.[metricUsed] ??
    businessTypeData?.metricExplainer

  return (
    <div className="mb-8">
      <h2 className="font-accent text-4xl text-secondary mb-2">Your Business Valuation</h2>
      <p className="text-gray-500 text-sm mb-4">
        Based on your {metricUsed} of{' '}
        <span className="font-bold text-secondary">{fmt.format(earnings)}</span>
      </p>

      {/* Metric explainer callout */}
      {metricExplainer && (
        <div className="border-l-4 border-teal pl-4 mb-6 bg-teal/5 rounded-r-lg py-3 pr-3">
          <p className="text-xs font-heading font-bold text-teal uppercase tracking-wide mb-1">
            About {metricUsed}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">{metricExplainer}</p>
        </div>
      )}

      {/* Valuation range cards — hidden for solopreneur (structuralNote replaces them) */}
      {!businessTypeData?.structuralNote && (
        <>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-brand-gray rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Low</p>
              <p className="font-heading font-bold text-xl text-secondary">{fmt.format(valuationLow)}</p>
            </div>
            <div className="bg-primary rounded-xl p-4 text-center shadow-md scale-105">
              <p className="text-xs text-black/60 uppercase tracking-wide mb-1">Possible</p>
              <p className="font-heading font-bold text-2xl text-secondary">{fmt.format(valuationMid)}</p>
            </div>
            <div className="bg-brand-gray rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">High</p>
              <p className="font-heading font-bold text-xl text-secondary">{fmt.format(valuationHigh)}</p>
            </div>
          </div>

          <p className="text-xs text-gray-400 text-center mb-4">
            Using a {multipleRange.low}x – {multipleRange.mid}x – {multipleRange.high}x {metricUsed} multiple
            {businessTypeData && ` (${businessTypeData.label})`}
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-xs font-heading font-bold text-amber-700 uppercase tracking-wide mb-1">
              A Note on These Ranges
            </p>
            <p className="text-sm text-amber-900 leading-relaxed">
              These ranges reflect what a well-structured business in this category can achieve under favorable conditions. Real-world multiples can be materially lower depending on how the business operates. Key factors that compress multiples: the owner is the primary service provider and clients are loyal to them personally rather than the brand; staff are independent contractors rather than W-2 employees; financial records mix personal and business expenses; or there are no documented systems a buyer could operate without you. The buyer context below explains what each price point actually requires.
            </p>
          </div>
        </>
      )}

      {/* Solo walker / pet sitter: structural note replaces buyer notes */}
      {businessTypeData?.structuralNote && (
        <div className="mt-2">
          <h3 className="font-heading font-bold text-lg text-secondary mb-3">
            How This Business Typically Sells
          </h3>
          <div className="space-y-3">
            {businessTypeData.structuralNote.split('\n\n').map((para, i) => (
              <p key={i} className="text-sm text-gray-600 leading-relaxed">{para}</p>
            ))}
          </div>
        </div>
      )}

      {/* All other types: buyer notes per price tier */}
      {!businessTypeData?.structuralNote && businessTypeData?.buyerNotes && (
        <div className="mt-2">
          <h3 className="font-heading font-bold text-lg text-secondary mb-4">
            Who Buys at Each Price?
          </h3>
          <div className="space-y-3">
            {[
              { key: 'low', label: 'Low', value: valuationLow },
              { key: 'likely', label: 'Possible', value: valuationMid },
              { key: 'high', label: 'High', value: valuationHigh },
            ].map(({ key, label, value }) =>
              businessTypeData.buyerNotes[key] ? (
                <div key={key} className="bg-brand-gray rounded-xl p-4">
                  <p className="text-xs font-heading font-bold text-gray-500 uppercase tracking-wide mb-1">
                    {label} — {fmt.format(value)}
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {businessTypeData.buyerNotes[key]}
                  </p>
                </div>
              ) : null
            )}
          </div>
        </div>
      )}

      {/* SBA lending note */}
      {businessTypeData?.sbaNote && (
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-xs font-heading font-bold text-amber-700 uppercase tracking-wide mb-1">
            SBA Lending
          </p>
          <p className="text-sm text-amber-900 leading-relaxed">{businessTypeData.sbaNote}</p>
        </div>
      )}

      {/* PE note */}
      {businessTypeData?.peNote && (
        <div className="mt-4 bg-teal/10 border border-teal/30 rounded-xl p-4">
          <p className="text-xs font-heading font-bold text-teal uppercase tracking-wide mb-1">
            Private Equity
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">{businessTypeData.peNote}</p>
        </div>
      )}
    </div>
  )
}
