'use client'

const fmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const BUSINESS_TYPE_LABELS = {
  solopreneur: 'Solo Dog Walker / Pet Sitter',
  'staffed-in-home': 'Staffed In-Home Dog Walking / Pet Sitting',
  'grooming-shop': 'Dog Grooming — Shop',
  'grooming-mobile': 'Dog Grooming — Mobile',
  'dog-training': 'Dog Training',
  'boarding-daycare': 'Dog Boarding & Daycare',
  'pet-retail': 'Pet Retail',
  combination: 'Combination / Multi-Service',
}

const REVENUE_TREND_LABELS = {
  'growing-fast': 'Growing 10%+ per year',
  'growing-slightly': 'Growing slightly (under 10%)',
  flat: 'Flat — roughly the same each year',
  declining: 'Declining',
}

const SOPS_LABELS = {
  fully: 'Yes — fully documented',
  partially: 'Partially — some things written down',
  none: 'No — mostly in my head',
}

const OWNER_ROLE_LABELS = {
  operator: 'I personally deliver most services',
  manager: 'I manage staff but still work in it',
  executive: 'I primarily manage — staff handles delivery',
}

const FACILITY_TYPE_LABELS = {
  'admin-only': 'Office / administrative space only',
  'revenue-generating': 'Revenue-generating facility',
}

function Row({ label, value }) {
  if (value === null || value === undefined || value === '') return null
  return (
    <div className="flex justify-between items-start text-sm py-2 border-b border-gray-200 last:border-0">
      <span className="text-gray-500 pr-4">{label}</span>
      <span className="font-bold text-secondary text-right max-w-[60%]">{value}</span>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="mb-4">
      <h3 className="font-heading font-bold text-xs text-gray-400 uppercase tracking-wider mb-2 px-1">
        {title}
      </h3>
      <div className="bg-brand-gray rounded-xl px-4 py-1">
        {children}
      </div>
    </div>
  )
}

export default function AnswerSummary({ answers }) {
  const {
    businessType,
    yearsInBusiness,
    fullTimeEmployees,
    partTimeEmployees,
    contractors,
    hasPhysicalLocation,
    facilityType,
    annualRevenue,
    revenueTrend,
    recurringRevenuePercent,
    hasMembershipsOrContracts,
    directLaborCosts,
    directSupplies,
    otherDirectCosts,
    ownerPay,
    rentFacilityCosts,
    businessInsurance,
    softwareTools,
    marketingAdvertising,
    otherOperatingExpenses,
    addBackVehicle,
    addBackPhoneInternet,
    addBackHealthInsurance,
    addBackTravelEntertainment,
    addBackOtherPersonal,
    addBackNonRecurring,
    hasDocumentedSOPs,
    onlineRating,
    reviewCount,
    ownerRole,
  } = answers

  const staffParts = [
    Number(fullTimeEmployees) > 0 ? `${fullTimeEmployees} full-time` : null,
    Number(partTimeEmployees) > 0 ? `${partTimeEmployees} part-time` : null,
    Number(contractors) > 0 ? `${contractors} contractor${Number(contractors) !== 1 ? 's' : ''}` : null,
  ].filter(Boolean)
  const staffSummary = staffParts.length > 0 ? staffParts.join(' · ') : 'None'

  const addBacks = [
    { label: 'Personal vehicle', value: addBackVehicle },
    { label: 'Phone / internet', value: addBackPhoneInternet },
    { label: 'Health insurance', value: addBackHealthInsurance },
    { label: 'Travel & entertainment', value: addBackTravelEntertainment },
    { label: 'Other personal', value: addBackOtherPersonal },
    { label: 'One-time / non-recurring', value: addBackNonRecurring },
  ].filter(item => Number(item.value) > 0)

  return (
    <div className="mb-8">
      <h2 className="font-heading font-bold text-xl text-secondary mb-4">What You Told Us</h2>

      <Section title="Business Profile">
        <Row label="Business type" value={BUSINESS_TYPE_LABELS[businessType] ?? businessType} />
        <Row label="Years in business" value={yearsInBusiness} />
        <Row label="Staff" value={staffSummary} />
        <Row
          label="Physical location"
          value={hasPhysicalLocation
            ? (FACILITY_TYPE_LABELS[facilityType] ?? 'Yes')
            : 'No physical location'}
        />
      </Section>

      <Section title="Revenue">
        <Row label="Annual revenue" value={fmt.format(annualRevenue)} />
        <Row label="Revenue trend" value={REVENUE_TREND_LABELS[revenueTrend] ?? revenueTrend} />
        <Row label="Recurring clients" value={`${recurringRevenuePercent}%`} />
        <Row label="Memberships or contracts" value={hasMembershipsOrContracts ? 'Yes' : 'No'} />
      </Section>

      <Section title="Cost of Delivering Services">
        {businessType !== 'solopreneur' && (
          <Row label="Direct labor" value={fmt.format(directLaborCosts)} />
        )}
        <Row label="Direct supplies" value={fmt.format(directSupplies)} />
        <Row label="Other direct costs" value={fmt.format(otherDirectCosts)} />
      </Section>

      <Section title="Operating Expenses">
        <Row label="Owner pay" value={fmt.format(ownerPay)} />
        <Row label="Rent / facility costs" value={fmt.format(rentFacilityCosts)} />
        <Row label="Business insurance" value={fmt.format(businessInsurance)} />
        <Row label="Software & tools" value={fmt.format(softwareTools)} />
        <Row label="Marketing & advertising" value={fmt.format(marketingAdvertising)} />
        <Row label="Other operating" value={fmt.format(otherOperatingExpenses)} />
      </Section>

      {addBacks.length > 0 && (
        <Section title="Owner Add-Backs">
          {addBacks.map(item => (
            <Row key={item.label} label={item.label} value={fmt.format(item.value)} />
          ))}
        </Section>
      )}

      <Section title="Business Strength">
        <Row label="Documented SOPs" value={SOPS_LABELS[hasDocumentedSOPs] ?? hasDocumentedSOPs} />
        <Row label="Online reputation" value={`${onlineRating} stars · ${reviewCount} reviews`} />
        <Row label="Owner role" value={OWNER_ROLE_LABELS[ownerRole] ?? ownerRole} />
      </Section>
    </div>
  )
}
