// Business type definitions with valuation multiples.
// Research-backed 2025 figures for the pet services industry.

export const BUSINESS_TYPES = {
  solopreneur: {
    label: 'Solo Dog Walker / Pet Sitter',
    metric: 'SDE',
    multiple: { low: 0.5, mid: 1.0, high: 1.5 },
    description: 'Solopreneur businesses sell primarily as a book of business. Value is heavily dependent on client retention and transfer agreement.',
  },
  'staffed-in-home': {
    label: 'Staffed In-Home Dog Walking / Pet Sitting',
    metric: 'SDE',
    multiple: { low: 2.0, mid: 2.5, high: 3.0 },
    description: 'Staffed models with documented systems and recurring clients transfer well to new ownership.',
  },
  'grooming-shop': {
    label: 'Dog Grooming — Shop',
    metric: 'SDE',
    multiple: { low: 2.0, mid: 2.5, high: 3.0 },
    description: 'Grooming shops with loyal clientele and trained staff command solid multiples in the 2–3x SDE range.',
  },
  'grooming-mobile': {
    label: 'Dog Grooming — Mobile',
    metric: 'SDE',
    multiple: { low: 1.5, mid: 2.0, high: 2.5 },
    description: 'Mobile grooming is portable and low-overhead, but equipment dependency and route transferability affect value.',
  },
  'dog-training': {
    label: 'Dog Training',
    metric: 'SDE',
    multiple: { low: 1.5, mid: 2.0, high: 2.5 },
    description: 'Training businesses are often trainer-dependent. Documented curricula and staff trainers significantly increase value.',
  },
  'boarding-daycare': {
    label: 'Dog Boarding & Daycare',
    metric: 'EBITDA',
    multiple: { low: 3.0, mid: 4.0, high: 5.0 },
    description: 'Boarding and daycare facilities command the highest multiples in pet services. Strong demand from buyers in 2025, with EBITDA multiples averaging 4.4x.',
  },
  'pet-retail': {
    label: 'Pet Retail',
    metric: 'SDE',
    multiple: { low: 1.5, mid: 2.0, high: 2.5 },
    description: 'Retail margins are tighter than service businesses. Specialty or boutique positioning improves value over commodity pet supply.',
  },
  combination: {
    label: 'Combination / Multi-Service',
    // Note: upgraded to EBITDA by resolveMetric() if ownerRole === 'executive' OR annualRevenue >= 500000
    metric: 'SDE',
    multiple: { low: 2.5, mid: 3.0, high: 4.0 },
    description: 'Multi-service businesses with diversified revenue streams and strong branding typically command premium multiples.',
  },
}

// Resolves the correct earnings metric for a given business type and answers.
// Boarding-daycare always uses EBITDA.
// Combination upgrades to EBITDA if the owner is an executive or revenue is $500K+.
// All other types use whatever metric is defined on the business type data.
export function resolveMetric(businessTypeData, answers) {
  const businessType = answers.businessType

  if (businessType === 'boarding-daycare') {
    return 'EBITDA'
  }

  if (businessType === 'combination') {
    const isExecutive = answers.ownerRole === 'executive'
    const isHighRevenue = Number(answers.annualRevenue) >= 500000

    if (isExecutive || isHighRevenue) {
      return 'EBITDA'
    }
  }

  return businessTypeData.metric
}
