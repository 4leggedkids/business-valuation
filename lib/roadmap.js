/**
 * Action roadmap engine for Pet Business Valuation Tool.
 * Generates a personalized 90-day / 3-month / 6-month / 1-year action plan
 * based on the owner's business type, scores, and specific answers.
 *
 * Each action declares:
 *   tier        - '90days' | '3months' | '6months' | '1year'
 *   forTypes    - business types it applies to (empty = all types)
 *   condition   - function(answers, scores) → boolean
 *   category    - which scorecard area it improves
 *   action      - the specific thing to do
 *   why         - one sentence on why this matters for valuation
 */

const ALL_TYPES = []
const WALKING_TYPES = ['solopreneur', 'staffed-in-home']
const GROOMING_TYPES = ['grooming-shop', 'grooming-mobile']
const FACILITY_TYPES = ['boarding-daycare', 'grooming-shop', 'pet-retail']
const SERVICE_TYPES = ['solopreneur', 'staffed-in-home', 'grooming-shop', 'grooming-mobile', 'dog-training', 'boarding-daycare']

const ROADMAP_BANK = [

  // ── 90 DAYS ───────────────────────────────────────────────────────────────

  {
    tier: '90days',
    forTypes: ALL_TYPES,
    condition: (a) => Number(a.reviewCount ?? 0) < 50,
    category: 'Market Presence',
    action: 'Set up an automated review request. Send a short text or email to every client within 24 hours of their visit with a direct link to your Google review page.',
    why: 'Reviews are the first thing buyers check. Each new review costs nothing and compounds your credibility permanently.',
  },

  {
    tier: '90days',
    forTypes: ALL_TYPES,
    condition: (a) => a.hasDocumentedSOPs === 'none',
    category: 'Transferability',
    action: 'Write your first Standard Operating Procedure (SOP). Pick your single most repeated daily process and write it down step by step — even one page counts.',
    why: 'Documented systems are proof the business can run without you. One SOP is the start of a sellable asset.',
  },

  {
    tier: '90days',
    forTypes: WALKING_TYPES,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    action: 'Call your top 10 clients and offer them a locked-in weekly rate in exchange for a committed recurring schedule. Put it in writing — even a simple email confirmation counts.',
    why: 'Committed recurring clients are the most valuable revenue a buyer can acquire. Even informal agreements signal stability.',
  },

  {
    tier: '90days',
    forTypes: GROOMING_TYPES,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    action: 'Introduce a "Groom Club" — offer your most loyal clients a small discount in exchange for scheduling their next 3 appointments in advance. Start with 10 clients.',
    why: 'Pre-scheduled appointments create predictable future revenue that buyers can see and value.',
  },

  {
    tier: '90days',
    forTypes: ['boarding-daycare'],
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    action: 'Launch a daycare punch card or pre-paid day pass bundle. Offer a 10% discount for clients who buy 10 visits upfront.',
    why: 'Pre-paid revenue is the clearest signal of client loyalty and future cash flow a buyer can evaluate.',
  },

  {
    tier: '90days',
    forTypes: ['dog-training'],
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    action: 'Stop selling single sessions. Repackage your pricing as 4-session and 6-session bundles only. Make the per-session price slightly higher for single sessions to incentivize packages.',
    why: 'Package pricing creates upfront committed revenue and clients who complete training refer more new clients.',
  },

  {
    tier: '90days',
    forTypes: ['pet-retail'],
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    action: 'Launch a free loyalty program and start collecting email addresses at every transaction. Even 50 email subscribers in your first 90 days is a real, transferable asset.',
    why: 'A customer database with purchase history is a tangible asset a buyer is acquiring — not just inventory and fixtures.',
  },

  {
    tier: '90days',
    forTypes: ALL_TYPES,
    condition: (a) => a.ownerRole === 'operator',
    category: 'Transferability',
    action: 'Identify the one thing only you can do in the business right now. Begin teaching that task to one other person on your team — or plan to hire specifically for it.',
    why: 'Buyers discount businesses where the owner is irreplaceable. Every skill you transfer to a team member increases your multiple.',
  },

  {
    tier: '90days',
    forTypes: ALL_TYPES,
    condition: (a) => Number(a.addBackNonRecurring ?? 0) > 0 || Number(a.addBackVehicle ?? 0) > 0 || Number(a.addBackHealthInsurance ?? 0) > 0,
    category: 'Profitability',
    action: 'Create a folder (physical or digital) and start collecting documentation for every add-back expense — receipts, bank statements, or a note from your accountant confirming each item.',
    why: 'Unsupported add-backs are routinely challenged in due diligence. Documentation protects every dollar of your SDE.',
  },

  // ── 3 MONTHS ──────────────────────────────────────────────────────────────

  {
    tier: '3months',
    forTypes: ALL_TYPES,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Transferability',
    action: 'Document your 5 core processes: (1) new client onboarding, (2) service delivery standards, (3) staff scheduling and management, (4) how you handle a client incident or complaint, (5) how you reconcile your finances each month.',
    why: 'Five documented processes is the minimum a buyer needs to feel confident the business transfers successfully.',
  },

  {
    tier: '3months',
    forTypes: WALKING_TYPES,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    action: 'Roll out formal written service agreements to your top 20 clients. Include a committed weekly schedule, auto-billing terms, and a 30-day cancellation notice clause.',
    why: 'Written agreements are transferable assets. A buyer purchasing your business is also purchasing those contracts.',
  },

  {
    tier: '3months',
    forTypes: GROOMING_TYPES,
    condition: (a) => !a.hasMembershipsOrContracts || Number(a.recurringRevenuePercent ?? 0) < 40,
    category: 'Revenue Quality',
    action: 'Launch a formal monthly grooming membership with auto-billing. Choose one tier to start — for example: one full groom per month at a 15% discount, auto-charged on the 1st.',
    why: 'Auto-billed memberships create predictable monthly revenue that buyers can model and lenders can finance against.',
  },

  {
    tier: '3months',
    forTypes: ['boarding-daycare'],
    condition: (a) => !a.hasMembershipsOrContracts || Number(a.recurringRevenuePercent ?? 0) < 40,
    category: 'Revenue Quality',
    action: 'Launch a formal monthly daycare membership with auto-billing — unlimited visits or a set number of days per month at a discounted rate. Target your top 20 daycare clients first.',
    why: 'Membership revenue is the most valued revenue stream by institutional pet facility buyers. PET|VET M&A reports that facilities with strong membership programs consistently achieve top-of-range multiples.',
  },

  {
    tier: '3months',
    forTypes: ['dog-training'],
    condition: (a) => a.ownerRole === 'operator',
    category: 'Transferability',
    action: 'Begin cross-training a second trainer on your curriculum. Document your training methodology — your philosophy, the progression structure, and how you handle common behavioral challenges.',
    why: 'A training business where only the owner can train is nearly impossible to sell. A documented curriculum delivered by multiple trainers is a sellable business.',
  },

  {
    tier: '3months',
    forTypes: ['pet-retail'],
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    action: 'Launch a paid VIP membership or monthly subscription. Options: a curated monthly product discovery box, a VIP members-only discount club (e.g., 15% off all purchases), or an auto-ship subscription for consumables like food and treats.',
    why: 'Recurring retail revenue fundamentally changes how buyers value your business — it shifts the model from transactional to relationship-based.',
  },

  {
    tier: '3months',
    forTypes: ALL_TYPES,
    condition: (a) => a.revenueTrend === 'flat' || a.revenueTrend === 'declining',
    category: 'Revenue Quality',
    action: 'Launch a structured referral program. Offer your top 20 clients a meaningful incentive (a free service, store credit, or cash discount) for each new client they send your way. Set a 90-day goal for new client acquisition.',
    why: 'Referral-driven growth is the most efficient revenue growth a small business can achieve — and 12 months of growth before sale is the minimum buyers want to see.',
  },

  {
    tier: '3months',
    forTypes: ALL_TYPES,
    condition: (a) => Number(a.reviewCount ?? 0) < 25 || Number(a.onlineRating ?? 0) < 4.5,
    category: 'Market Presence',
    action: 'Set a goal of 5 new Google reviews per month for the next 90 days. Personally reach out to your 15 longest-tenured clients and ask them directly — people respond to personal requests far more than automated ones.',
    why: '4.5+ stars with 50+ reviews is the threshold where buyers see a business as market-validated rather than a risk.',
  },

  // ── 6 MONTHS ──────────────────────────────────────────────────────────────

  {
    tier: '6months',
    forTypes: ALL_TYPES,
    condition: (a) => a.ownerRole === 'operator' || a.ownerRole === 'manager',
    category: 'Transferability',
    action: 'Spend one full week completely out of the business. Have a key team member manage everything — client communications, scheduling, staff questions, and daily operations. Debrief at the end and document every gap you discover.',
    why: 'A business that can run without you for a week can run without you after a sale. This test reveals exactly what needs to be systematized before you go to market.',
  },

  {
    tier: '6months',
    forTypes: FACILITY_TYPES,
    condition: (a) => a.hasPhysicalLocation,
    category: 'Operations',
    action: "Review your facility lease. If you have fewer than 3 years remaining, begin lease renewal negotiations now — before you tell your landlord you're planning to sell. Aim for a 5-year term with a renewal option.",
    why: 'A lease with less than 3 years remaining is a deal-stopper for most buyers and all SBA lenders. This needs to be resolved before you list.',
  },

  {
    tier: '6months',
    forTypes: ALL_TYPES,
    condition: (a) => Number(a.recurringRevenuePercent ?? 0) < 50,
    category: 'Revenue Quality',
    action: 'Set a goal: 30% of your monthly revenue should come from recurring clients or memberships by the end of 6 months. Track it monthly and adjust your pricing or outreach strategy if you fall short.',
    why: 'Buyers apply a direct multiple premium to recurring revenue. Moving from 20% to 30% recurring can add 0.25x to your multiple.',
  },

  {
    tier: '6months',
    forTypes: ALL_TYPES,
    condition: (a) => a.ownerRole !== 'executive',
    category: 'Transferability',
    action: 'Formally designate a lead team member (or hire one) to be your operational second-in-command. Give them defined responsibilities, a title, and increased compensation tied to performance. Their tenure before sale matters — start the clock now.',
    why: 'Buyers and lenders view a tenured manager as a risk mitigant. A manager who has been running operations for 12+ months dramatically increases buyer confidence.',
  },

  {
    tier: '6months',
    forTypes: ['pet-retail'],
    condition: () => true,
    category: 'Revenue Quality',
    action: 'Identify your top 3 selling product categories and explore private-label or exclusive distribution opportunities. Contact manufacturers directly about white-labeling or exclusive territory agreements.',
    why: 'Proprietary or exclusive products are transferable assets a buyer cannot replicate. They differentiate your store from commodity competitors and support premium pricing.',
  },

  {
    tier: '6months',
    forTypes: ['dog-training'],
    condition: () => true,
    category: 'Transferability',
    action: 'Develop a formal trainer certification or onboarding program. Create a written curriculum that defines your training philosophy, methods, and client communication standards — so any qualified trainer you hire can deliver the same experience you do.',
    why: 'A documented training curriculum is a licensable, sellable intellectual asset. Without it, you are the product.',
  },

  {
    tier: '6months',
    forTypes: ALL_TYPES,
    condition: (a) => Number(a.softwareTools ?? 0) < 1200,
    category: 'Operations',
    action: 'Implement professional business management software if you have not already — scheduling, client management, invoicing, and reporting in one system. Options include Time To Pet, Gingr, Kickstart, or industry-specific tools for your business type.',
    why: 'Clean digital records reduce due diligence friction significantly. Buyers and their accountants will request 3 years of organized data.',
  },

  // ── 1 YEAR ────────────────────────────────────────────────────────────────

  {
    tier: '1year',
    forTypes: ALL_TYPES,
    condition: () => true,
    category: 'Operations',
    action: 'Prepare 3 years of clean, organized financials: profit & loss statements, tax returns, and bank statements. If your books are not current, hire a bookkeeper or accountant now. Buyers and SBA lenders require this — disorganized financials kill deals.',
    why: 'Clean books are the foundation of any sale. Every unresolved discrepancy in your financials becomes a negotiating lever for the buyer.',
  },

  {
    tier: '1year',
    forTypes: ALL_TYPES,
    condition: (a) => a.ownerRole !== 'executive',
    category: 'Transferability',
    action: 'Step back from daily operations entirely for at least 30 consecutive days. If the business runs smoothly without you, you have a sellable business. If it struggles, you have 12 months of work to do before going to market.',
    why: 'This is the ultimate transferability test. Exit Planning Institute research shows businesses that pass this test sell for 20–40% more than owner-dependent businesses.',
  },

  {
    tier: '1year',
    forTypes: ALL_TYPES,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Transferability',
    action: 'Complete a full operations manual covering every role in the business — not just the top 5 processes, but every recurring task. Include job descriptions, training checklists, vendor contacts, software logins policy, and emergency protocols.',
    why: 'A complete operations manual is the single document that most convinces a buyer the business is transferable. It reduces their perceived risk — which directly increases your multiple.',
  },

  {
    tier: '1year',
    forTypes: ALL_TYPES,
    condition: (a) => Number(a.recurringRevenuePercent ?? 0) < 50,
    category: 'Revenue Quality',
    action: 'Target 50%+ of revenue from recurring clients, memberships, or contracts. If you are not there at 12 months, evaluate your pricing, client mix, and membership offer. A business at 50%+ recurring is in a fundamentally different valuation category than one at 20%.',
    why: 'Buyers apply the highest multiples to businesses where more than half of revenue is predictable and recurring. This single metric has more impact on your multiple than almost any other factor.',
  },

  {
    tier: '1year',
    forTypes: ALL_TYPES,
    condition: (a) => a.revenueTrend === 'flat' || a.revenueTrend === 'declining',
    category: 'Revenue Quality',
    action: 'Your goal for the next 12 months is to establish a clear growth trend — at minimum 10% year-over-year revenue growth. Buyers apply a premium multiple to growing businesses and a discount to flat or declining ones. The math is significant: the same $200K SDE with a growth trend can be worth $400K–$600K more at sale.',
    why: 'Revenue trend is factored into your multiple. A single year of 10%+ growth before sale can shift your multiple range by 0.5x or more.',
  },

  {
    tier: '1year',
    forTypes: ALL_TYPES,
    condition: () => true,
    category: 'Operations',
    action: 'Schedule a formal business valuation or pre-sale consultation with an M&A advisor or business broker at the 12-month mark. Use the number you get then to compare against today\'s valuation and measure the impact of your improvements.',
    why: 'Exit Planning Institute data shows that only 32% of business owners have a formal plan. Getting a professional valuation a year before you want to sell puts you in the top tier of prepared sellers.',
  },

  {
    tier: '1year',
    forTypes: ['boarding-daycare', 'grooming-shop', 'combination'],
    condition: (a) => Number(a.annualRevenue ?? 0) >= 750000,
    category: 'Operations',
    action: 'Contact PET|VET M&A Sales & Advisory (petvetsales.com) for a pre-sale consultation. They specialize exclusively in pet facility acquisitions, have completed 285+ transactions totaling over $530M, and can give you a realistic picture of where your business sits in the current market.',
    why: 'Specialty brokers who know your buyer universe produce significantly better outcomes than general business brokers for facility-based pet businesses.',
  },

]

/**
 * Generate a personalized 4-tier action roadmap.
 * Returns an object with keys: '90days', '3months', '6months', '1year'.
 * Each value is an array of action objects sorted by category score (lowest first).
 *
 * At most 3 actions per tier are returned to keep it actionable.
 */
export function generateRoadmap(scores, answers, businessTypeData) {
  const businessType = answers.businessType ?? ''

  const tiers = { '90days': [], '3months': [], '6months': [], '1year': [] }

  for (const item of ROADMAP_BANK) {
    const typeMatch = item.forTypes.length === 0 || item.forTypes.includes(businessType)
    if (!typeMatch) continue
    if (!item.condition(answers, scores)) continue
    tiers[item.tier].push(item)
  }

  // Within each tier, sort by lowest category score first (most urgent gap)
  const SCORE_KEY = {
    'Revenue Quality': 'revenueQuality',
    'Profitability': 'profitability',
    'Transferability': 'transferability',
    'Operations': 'operations',
    'Market Presence': 'marketPresence',
  }

  for (const tier of Object.keys(tiers)) {
    tiers[tier].sort((a, b) => {
      const aScore = scores[SCORE_KEY[a.category]]?.score ?? 50
      const bScore = scores[SCORE_KEY[b.category]]?.score ?? 50
      return aScore - bScore
    })
    tiers[tier] = tiers[tier].slice(0, 3)
  }

  return tiers
}
