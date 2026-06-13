# Valuation Enhancements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add per-business-type buyer context copy, dynamic earnings-tier multiples for boarding/daycare, and an adaptive labor cost question that changes label/visibility based on business type.

**Architecture:** All content lives in data files (`lib/businessTypes.js`, `lib/questions.js`). Components read what the data provides — no conditional logic in UI files. `applyEarningsTier()` in `valuation.js` adjusts boarding/daycare base multiples before the existing delta system runs. `StepForm` resolves question variants at render time using `question.variants[businessType]`.

**Tech Stack:** Next.js 14 App Router, JavaScript (no TypeScript), Tailwind CSS. No automated test framework — verification is via browser walkthrough with Playwright.

**Specs:** `docs/superpowers/specs/2026-06-13-valuation-buyer-context-design.md` and `docs/superpowers/specs/2026-06-13-adaptive-labor-question-design.md`

---

## Files Changed

| File | Change |
|------|--------|
| `lib/businessTypes.js` | Add `metricExplainer`, `metricExplainerByMetric`, `buyerNotes`, `structuralNote`, `sbaNote`, `peNote`, `earningsTiers` to all 8 types |
| `lib/valuation.js` | Add `applyEarningsTier()` function; use it as the base multiple for boarding/daycare |
| `components/ResultsCard.js` | Add metric explainer callout and buyer context section |
| `lib/questions.js` | Add `hideFor`, `variants`, `subtitleVariants` to `directLaborCosts` and COGS step |
| `components/StepForm.js` | Resolve `hideFor`, active variant, and subtitle variant at render |

---

## GROUP A — Buyer Context & Dynamic Multiples

---

### Task 1: Replace `lib/businessTypes.js` with full content

**Files:**
- Modify: `lib/businessTypes.js`

- [ ] **Step 1: Replace the entire file with the following**

```js
// Business type definitions with valuation multiples, buyer context, and metric explanations.
// Research-backed 2025 figures for the pet services industry.

export const BUSINESS_TYPES = {
  solopreneur: {
    label: 'Solo Dog Walker / Pet Sitter',
    metric: 'SDE',
    multiple: { low: 0.5, mid: 1.0, high: 1.5 },
    multipleMax: 2.0,
    description: 'Solopreneur businesses sell primarily as a book of business. Value is heavily dependent on client retention and transfer agreement.',
    metricExplainer: "SDE (Seller's Discretionary Earnings) is used for this business type. Because you are the business — your personal labor generates all the revenue — your compensation is added back to show what cash flow is available to a new owner who steps into your role. EBITDA (which assumes a paid manager replaces you) would understate the value of a business where the owner is the primary earner.",
    structuralNote: "Solo dog walking and pet sitting businesses typically sell as a client list, not as a traditional business acquisition. The value is in your client relationships, your reputation, and the revenue those clients generate — not in systems or infrastructure that run without you.\n\nThis creates two important realities for a buyer. First, change-of-ownership risk: clients followed you. There is no guarantee they will stay with a new provider. Lenders and buyers price this risk into the deal structure, which is why these transactions rarely use traditional financing.\n\nSecond, SBA lending is generally not available. SBA lenders underwrite based on whether the business cash flow can survive the ownership change. A solopreneur service business — where revenue depends on the seller — does not meet this standard. Most lenders will not approve an SBA 7(a) loan for this purchase type.\n\nHow these deals are typically structured: A flat fee or warm handoff, where the buyer pays a fixed amount (often 3–6 months of net revenue) in exchange for a 2–4 week client introduction period where you personally vouch for the transition. A percentage of collected revenue over time, where the buyer pays nothing upfront and instead sends you 15–25% of collected revenue from transferred clients over 12 months — you get paid based on how many clients actually stay. Or a graduated earnout structured as a seller note, where you wind down involvement over 6–18 months and the buyer gradually takes over, with payments tied to performance.",
    sbaNote: "SBA lending is not available for this type of sale. The business cash flow is tied to you personally — SBA lenders will not underwrite it as a going concern. Expect any deal to be seller-financed, structured as a revenue share, or paid as a flat client-list fee.",
  },

  'staffed-in-home': {
    label: 'Staffed In-Home Dog Walking / Pet Sitting',
    metric: 'SDE',
    multiple: { low: 2.0, mid: 2.5, high: 3.0 },
    multipleMax: 3.5,
    description: 'Staffed models with documented systems and recurring clients transfer well to new ownership.',
    metricExplainer: "SDE (Seller's Discretionary Earnings) is used for this business type. Your compensation as the working owner is added back to show what the business earns before paying you. Most buyers in this category plan to step into your role, at least initially — SDE reflects the true available cash flow including the labor they will perform themselves.",
    buyerNotes: {
      low: "Private buyer, self-funded or lightly financed. This buyer is likely purchasing their first business and plans to work in it actively. They may use personal savings, a small SBA microloan, or a partial seller carry note. Their primary concern is whether clients will stay after the transition and whether the routes or territories are transferable. A business with independent contractors rather than W-2 employees, and no documented systems, will struggle to command even this range — buyers at this level cannot absorb operational risk.",
      likely: "Individual or small operator, SBA-financed. This is the most common buyer for a well-run staffed dog walking or pet sitting company — often an operator buying a second location or a career-changer with service business experience. SBA 7(a) loans are the primary financing vehicle. The business typically needs $75,000–$100,000 in SDE to support annual debt service. Buyers at this level want W-2 employees (not ICs), a clean client roster with long average tenure, and documented scheduling and service protocols. Partial seller carry — owner financing 10–20% of the purchase price — is common and often required by SBA lenders.",
      high: "Strategic acquirer or PE roll-up. Buyers at this level are acquiring market share and operational infrastructure, not just cash flow. Private equity engagement in in-home dog walking is almost exclusively a roll-up add-on model: an existing platform acquires your business to expand geographic coverage or route density. To attract this buyer, the business must use W-2 employees exclusively, have fully documented SOPs, and operate without the owner's daily involvement.",
    },
    sbaNote: "SBA 7(a) loans are the most common financing vehicle for acquisitions in this category. The business typically needs $75,000–$100,000 in SDE to generate enough cash flow to cover annual debt service. Seller carry — the owner financing 10–20% of the purchase price — is frequently required by SBA lenders and is standard in this market.",
    peNote: "Private equity engagement in in-home dog walking is almost always a roll-up add-on acquisition, not a standalone platform investment. A PE firm buys your business to add routes, clients, or territory to an existing portfolio company. To qualify, the business needs W-2 employees, owner-independent operations, and documented systems. IC-staffed businesses are almost never acquired by PE.",
  },

  'grooming-shop': {
    label: 'Dog Grooming — Shop',
    metric: 'SDE',
    multiple: { low: 2.0, mid: 2.5, high: 3.0 },
    multipleMax: 3.5,
    description: 'Grooming shops with loyal clientele and trained staff command solid multiples in the 2–3x SDE range.',
    metricExplainer: "SDE (Seller's Discretionary Earnings) is used for grooming shops. Your compensation is added back because many grooming shop buyers are working groomers who will step into your chair. SDE shows what the business earns before paying the owner-operator, which is the most relevant earnings figure for a hands-on buyer.",
    buyerNotes: {
      low: "Individual buyer, often a working groomer. At this level, the buyer is typically purchasing a job as much as a business. They plan to groom full-time and may manage one or two other groomers. Financing is usually personal savings, a small SBA loan, or seller carry. Key concerns: whether the clientele is loyal to the business or to a specific groomer, whether existing staff will stay, and whether the lease is transferable. A shop where all revenue runs through one groomer — especially the owner — faces significant client retention risk that buyers price in.",
      likely: "Owner-operator buyer, SBA-financed. This buyer plans to work in the business while also managing staff. SBA 7(a) is the most common financing vehicle — the business needs $75,000–$100,000 in SDE for debt service coverage. Buyers at this level value a loyal recurring client base, trained staff who will remain post-sale, a clean transferable lease, and a booking system with historical client data. Seller carry on a portion of the purchase (10–20%) is common and often helps close the deal.",
      high: "Operator-investor or small regional acquirer. This buyer is purchasing a second or third location and is not planning to groom themselves. They want trained staff, documented service protocols, and a client base loyal to the brand rather than to any individual groomer. At this multiple, the business must run without the owner's daily presence.",
    },
    sbaNote: "SBA 7(a) loans are the standard financing vehicle for grooming shop acquisitions. The business needs $75,000–$100,000 in SDE to support debt service. Seller carry — the owner financing 10–20% of the price — is frequently required by SBA lenders and is standard in this market. A clean, assumable lease at market rate is a prerequisite for most lenders.",
  },

  'grooming-mobile': {
    label: 'Dog Grooming — Mobile',
    metric: 'SDE',
    multiple: { low: 1.5, mid: 2.0, high: 2.5 },
    multipleMax: 3.0,
    description: 'Mobile grooming is portable and low-overhead, but equipment dependency and route transferability affect value.',
    metricExplainer: "SDE (Seller's Discretionary Earnings) is used for mobile grooming. Your compensation is added back because most buyers will perform the grooming themselves, at least initially. SDE shows what the business earns before paying the owner-operator — the most relevant figure for a buyer purchasing a route.",
    buyerNotes: {
      low: "Individual buyer, self-funded or lightly financed. This buyer is typically an experienced groomer purchasing a route and van. The primary risk is client attrition: mobile grooming clients often have strong personal relationships with their groomer, and retention after an ownership change is unpredictable. A seller who commits to a 2–4 week co-grooming transition with clients meaningfully reduces this risk and gives a buyer at this level more confidence.",
      likely: "Individual groomer-operator, SBA or seller-financed. This is the most common buyer. They have grooming experience and are purchasing a route with an established client base. SBA 7(a) financing is available, though lenders want to see a seller transition plan. The business needs adequate SDE — typically $75,000–$100,000 — to support debt service. Buyers value recurring client relationships, equipment condition and age, and a service area that is geographically manageable.",
      high: "Multi-van operator adding capacity. This buyer already owns one or more mobile grooming units and is purchasing a route to expand. Seller carry is common — the buyer may offer a down payment with the balance paid over 12–24 months, often tied to client retention rates. A business with multiple vans, recurring-booking clients, and a booking system not dependent on the owner's personal relationships commands the top of this range.",
    },
    sbaNote: "SBA 7(a) financing is available for mobile grooming acquisitions but lenders scrutinize route transferability closely — how likely clients are to stay with a new groomer. A documented seller transition period of 2–4 weeks of co-grooming with clients is the strongest evidence you can provide. Equipment age and condition also factor into lender underwriting.",
  },

  'dog-training': {
    label: 'Dog Training',
    metric: 'SDE',
    multiple: { low: 1.5, mid: 2.0, high: 2.5 },
    multipleMax: 3.0,
    description: 'Training businesses are often trainer-dependent. Documented curricula and staff trainers significantly increase value.',
    metricExplainer: "SDE (Seller's Discretionary Earnings) is used for dog training businesses. Your compensation is added back because most buyers plan to train themselves, at least initially. SDE shows the true cash flow available to an owner-operator — the most relevant figure for a buyer stepping into the primary trainer role.",
    buyerNotes: {
      low: "Individual trainer, self-funded. This buyer is an experienced trainer purchasing their first business and is almost certainly buying because they want to train, not because they see a scalable asset. The primary risk is methodology and brand: if clients are loyal to your training style or personal brand — especially if the business is named after you — attrition risk is high. A business where the brand is not tied to the owner's name and curriculum is documented and transferable commands more confidence at this price point.",
      likely: "Experienced trainer or small operator, SBA-financed. This buyer plans to train but also wants a business with staff and systems. SBA 7(a) is the most common vehicle — the business needs $75,000–$100,000 in SDE for debt service. Buyers at this level value documented training curricula, a roster of certified or experienced staff trainers, a client acquisition system that does not rely on the owner's personal reputation, and recurring program revenue such as board-and-train, group class memberships, or puppy programs.",
      high: "Multi-location operator or franchise-adjacent buyer. This buyer is not planning to train. They are acquiring a business with documented programs, a certified training team, and a brand with local recognition. At this multiple, the business must be fully owner-independent — the owner's exit should not cause client or staff churn. A training business with proprietary curriculum, certified staff, and a clear market position commands the top of this range.",
    },
    sbaNote: "SBA 7(a) loans are available for dog training business acquisitions. Lenders will flag trainer dependency as a risk — if all revenue flows through one trainer, expect additional scrutiny. The strongest mitigants are documented curricula, a multi-trainer staff, and a brand that is not named after the founder.",
  },

  'boarding-daycare': {
    label: 'Dog Boarding & Daycare',
    metric: 'EBITDA',
    multiple: { low: 3.0, mid: 4.0, high: 5.0 },
    multipleMax: 6.0,
    description: 'Boarding and daycare facilities command the highest multiples in pet services. Strong demand from buyers in 2025, with EBITDA multiples averaging 4.4x.',
    earningsTiers: [
      { maxEbitda: 149999, multiple: { low: 1.5, mid: 2.0, high: 2.5 } },
      { maxEbitda: 299999, multiple: { low: 2.0, mid: 2.5, high: 3.0 } },
      { maxEbitda: 499999, multiple: { low: 3.0, mid: 4.0, high: 5.0 } },
      { maxEbitda: Infinity, multiple: { low: 3.5, mid: 4.5, high: 6.0 } },
    ],
    metricExplainer: "EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortization) is used for boarding and daycare facilities because this is a real infrastructure business. EBITDA assumes a professional manager replaces the owner — making it comparable to how institutional and private equity buyers underwrite acquisitions in this category. SDE (which adds back owner compensation) would overstate value, because a buyer still needs to pay a manager to run the facility whether or not the original owner worked in it. The EBITDA multiple is the industry standard for facility-based pet businesses.",
    buyerNotes: {
      low: "Private buyer, SBA-financed. At this level, the buyer is typically an individual or family purchasing their first facility. SBA 7(a) loans are the primary financing vehicle — lenders underwrite to EBITDA-based debt service coverage ratios. For smaller facilities (EBITDA under $300,000), the buyer pool is limited to owner-operators willing to work in the business full-time. Multiples compress significantly at lower earnings levels because the facility's cash flow barely supports debt service, leaving little margin to absorb operational surprises. A business with EBITDA under $150,000 is most likely to transact in the 1.5x–2.5x range — closer to buying a job than buying an asset.",
      likely: "Established operator or well-capitalized individual. This buyer is acquiring their second or third location, or is a well-resourced individual with relevant industry experience. Financing typically combines an SBA 7(a) loan with a partial seller carry note (owner finances 10–20% of the price). This range reflects the 2025 market average for well-run boarding and daycare facilities: EBITDA multiples averaged 4.0x–4.5x across transactions. A facility with trained staff, consistent occupancy, strong reviews, and documented SOPs commands the middle of this range.",
      high: "Strategic acquirer or private equity roll-up. Buyers at the top of this range are not individual operators — they are acquiring market position and infrastructure. Private equity engagement in boarding and daycare is almost exclusively a roll-up add-on model: a PE-backed platform acquires your facility to expand geographic coverage or increase capacity. PE firms are not generally building new platforms from single-facility acquisitions in this category. To attract this buyer tier, a facility typically needs EBITDA of $300,000 or more, W-2 staff, owner-independent operations, and a defensible brand in its local market. Average EBITDA multiples were 4.0x–4.5x in 2025; PE roll-up add-on transactions have reached 4x–6x EBITDA for facilities that meet the bar.",
    },
    sbaNote: "SBA 7(a) loans are the primary financing vehicle for private buyers of boarding and daycare facilities. Lenders underwrite to EBITDA — the facility must generate enough cash flow to cover annual debt service, typically requiring $75,000–$100,000 in EBITDA as a minimum. Smaller facilities may face SBA qualification challenges that compress both the buyer pool and the achievable multiple.",
    peNote: "Private equity firms have a high bar to engage directly with boarding and daycare businesses. A single-facility acquisition is almost always a roll-up add-on — purchased to expand an existing PE-backed platform's geographic footprint or capacity, not as a standalone investment. Facilities with EBITDA of $300,000 or more and strong unit economics are most likely to be approached. PE roll-up add-on transactions in boarding and daycare have transacted at 4x–6x EBITDA for facilities that meet qualification criteria.",
  },

  'pet-retail': {
    label: 'Pet Retail',
    metric: 'SDE',
    multiple: { low: 1.5, mid: 2.0, high: 2.5 },
    multipleMax: 3.0,
    description: 'Retail margins are tighter than service businesses. Specialty or boutique positioning improves value over commodity pet supply.',
    metricExplainer: "SDE (Seller's Discretionary Earnings) is used for pet retail because the owner typically works in the store. SDE adds back your compensation to show what the business earns before paying you — the most relevant figure for a buyer who plans to step into an active ownership role. Pet retail commands the weakest multiples in the pet industry, reflecting tighter margins, inventory risk, and direct competition from big-box retailers and e-commerce.",
    buyerNotes: {
      low: "Individual buyer, lifestyle or passion purchase. At this level, the buyer is often purchasing because they love pets and want to own a local business, not because the numbers are particularly compelling. Financing is typically personal savings or seller carry. A retail store with an undifferentiated product mix and no recurring revenue model faces significant headwinds from PetSmart, Petco, and Amazon that any buyer must account for. Without a clear specialty niche, the business is priced to reflect that risk.",
      likely: "Owner-operator buyer with a clear niche story. This buyer sees a differentiated opportunity: a raw feeding specialty store, a boutique supply shop with a loyal community, a training-supply retailer, or a store with a strong membership or subscription program. SBA 7(a) financing is available if SDE supports debt service — the business typically needs $75,000–$100,000 in SDE. Buyers at this level want to understand the recurring revenue model, the customer loyalty data, and why this store is not directly competing with big-box on commodity product.",
      high: "Acquirer buying a proven niche retailer. This buyer is acquiring a multi-location store, a high-revenue single location, or a retailer with a proprietary brand and strong recurring revenue. Seller carry is common at this level. The business must have a clear and defensible market position — specialty product focus, subscription or loyalty program revenue, or a community-embedded brand that big-box cannot replicate. Without those elements, pet retail rarely trades in this range.",
    },
    sbaNote: "SBA 7(a) financing is available for pet retail acquisitions but lenders scrutinize retail risk carefully — inventory concentration, lease terms, and competitive position are all underwriting factors. A clear specialty niche and a recurring revenue model are the strongest signals for lender confidence. The business needs $75,000–$100,000 in SDE to support debt service.",
    peNote: "Private equity is not active in single-location or small-chain pet retail. Institutional buyer interest typically requires a large multi-unit regional chain with proprietary brand equity, proven unit economics, and a differentiated market position that is not replicable by big-box competition.",
  },

  combination: {
    label: 'Combination / Multi-Service',
    metric: 'SDE',
    multiple: { low: 2.5, mid: 3.0, high: 4.0 },
    multipleMax: 5.0,
    description: 'Multi-service businesses with diversified revenue streams and strong branding typically command premium multiples.',
    // combination uses SDE or EBITDA depending on resolveMetric() — provide both
    metricExplainerByMetric: {
      SDE: "SDE (Seller's Discretionary Earnings) is used because your revenue scale and ownership role place this business in the owner-operator category. SDE adds back your compensation to show the true available cash flow for a buyer who steps into your role. As this business grows past $500,000 in revenue or transitions to a fully manager-run model, future valuations will likely shift to EBITDA — the metric institutional buyers use for facility-based businesses.",
      EBITDA: "EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortization) is used because your business revenue or ownership structure places it in the manager-operated category. EBITDA assumes a professional manager replaces you, making it comparable to how institutional and strategic buyers underwrite acquisitions. This is the appropriate metric for multi-service businesses at scale.",
    },
    buyerNotes: {
      low: "Individual buyer stepping into an active role. This buyer plans to work in the business and values the diversified revenue base. SBA 7(a) is the most common financing vehicle. Buyers at this level will scrutinize which services are genuinely profitable and which are break-even — a multi-service business where one revenue stream subsidizes another is a harder sell than one where each line stands on its own.",
      likely: "Operator-investor or second-location buyer. This buyer sees a multi-service platform as a competitive moat — diversified revenue, cross-selling opportunities, and reduced client churn. SBA financing or partial seller carry is typical. A combination business that is owner-independent, well-documented, and demonstrates strong cross-service retention commands a meaningful premium over single-service peers in the same revenue range.",
      high: "Strategic acquirer or PE roll-up. Multi-service operations with strong brand recognition, owner-independent delivery, diversified recurring revenue, and scalable systems are among the most attractive acquisition targets in the pet services space. Buyers at this level are not buying a job — they are buying infrastructure, market position, and a platform they can grow or integrate into a larger operation.",
    },
    sbaNote: "SBA 7(a) loans are available for combination business acquisitions. Lenders underwrite based on blended service cash flow. The business typically needs $75,000–$100,000 in SDE or EBITDA to support annual debt service. A multi-service business with documented revenue by service line is easier to underwrite than one where revenue is commingled.",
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
```

- [ ] **Step 2: Commit**

```bash
git add lib/businessTypes.js
git commit -m "feat: add buyer context, metric explainers, and earnings tiers to all business types"
```

---

### Task 2: Add `applyEarningsTier` to `lib/valuation.js`

**Files:**
- Modify: `lib/valuation.js`

- [ ] **Step 1: Add the `applyEarningsTier` function** — insert this block immediately before the `calculateMultipleDelta` function (around line 36):

```js
/**
 * For business types with earningsTiers, returns the base multiple for the
 * earnings bracket. Falls back to businessTypeData.multiple if no tiers defined.
 */
function applyEarningsTier(businessTypeData, earnings) {
  if (!businessTypeData?.earningsTiers) {
    return businessTypeData?.multiple ?? { low: 1.5, mid: 2.0, high: 2.5 }
  }
  const tier = businessTypeData.earningsTiers.find(t => earnings <= t.maxEbitda)
  return tier ? tier.multiple : businessTypeData.multiple
}
```

- [ ] **Step 2: Update Step 8 to use `applyEarningsTier`** — find this line in `calculateValuation` (currently line 127):

```js
  const base = businessTypeData?.multiple ?? { low: 1.5, mid: 2.0, high: 2.5 };
```

Replace it with:

```js
  const base = applyEarningsTier(businessTypeData, earnings);
```

- [ ] **Step 3: Commit**

```bash
git add lib/valuation.js
git commit -m "feat: add earnings-tier dynamic multiples for boarding/daycare"
```

---

### Task 3: Update `components/ResultsCard.js` with explainer and buyer context

**Files:**
- Modify: `components/ResultsCard.js`

- [ ] **Step 1: Replace the entire file with the following**

```jsx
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

  // Resolve metric explainer — combination has per-metric variants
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

      {/* Valuation range cards */}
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

      <p className="text-xs text-gray-400 text-center mb-6">
        Using a {multipleRange.low}x – {multipleRange.mid}x – {multipleRange.high}x {metricUsed} multiple
        {businessTypeData && ` (${businessTypeData.label})`}
      </p>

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
              { key: 'likely', label: 'Likely', value: valuationMid },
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
```

- [ ] **Step 2: Commit**

```bash
git add components/ResultsCard.js
git commit -m "feat: add metric explainer callout and buyer context section to ResultsCard"
```

---

## GROUP B — Adaptive Labor Cost Question

---

### Task 4: Update `lib/questions.js` with `hideFor`, `variants`, and `subtitleVariants`

**Files:**
- Modify: `lib/questions.js`

- [ ] **Step 1: Add `subtitleVariants` to the COGS step** — find the COGS step object (the one with `id: 'cogs'`) and add `subtitleVariants` after the existing `subtitle` field:

```js
  {
    id: 'cogs',
    title: 'Cost of Delivering Your Services',
    subtitle: 'These are your direct costs — what it costs you to deliver each service. Do NOT include your own pay here.',
    subtitleVariants: {
      'boarding-daycare': 'These are your labor and operational costs — the staffing required to run your facility. Do NOT include your own pay here.',
      'pet-retail': 'These are your labor and cost-of-goods — what it costs to staff and stock your store. Do NOT include your own pay here.',
      'combination': 'These are your direct and operational labor costs — what it costs to deliver services and run your facility. Do NOT include your own pay here.',
    },
```

- [ ] **Step 2: Replace the `directLaborCosts` question definition** — find the question with `id: 'directLaborCosts'` and replace it entirely with:

```js
      {
        id: 'directLaborCosts',
        label: 'What did you pay in direct labor costs last year?',
        helpText: 'Wages and payments to employees and contractors who deliver services. Do not include your own salary or draws.',
        type: 'number',
        prefix: '$',
        hideFor: ['solopreneur'],
        variants: {
          'staffed-in-home': {
            label: 'What did you pay in direct labor costs last year?',
            helpText: 'Wages and payments to employees and contractors who walk dogs or sit with pets. Do not include your own pay, or wages for office or administrative staff — those are operating expenses.',
          },
          'grooming-shop': {
            label: 'What did you pay in direct labor costs last year?',
            helpText: 'Wages paid to the groomers or stylists who deliver grooming services to clients. Do not include your own pay, or wages for reception, admin, or management staff — those are operating expenses.',
          },
          'grooming-mobile': {
            label: 'What did you pay in direct labor costs last year?',
            helpText: 'Wages or contractor payments to the groomers who deliver grooming services. Do not include your own pay. If you are the sole groomer, enter 0 here.',
          },
          'dog-training': {
            label: 'What did you pay in direct labor costs last year?',
            helpText: 'Wages or contractor payments to the trainers who deliver training services to clients. Do not include your own pay, or wages for admin or scheduling staff — those are operating expenses.',
          },
          'boarding-daycare': {
            label: 'What did you pay in total labor costs last year?',
            helpText: 'All wages for kennel attendants, yard supervisors, and front desk or administrative staff. For boarding and daycare, all staff labor — including admin — is captured here as part of your cost structure. Do not include your own pay.',
          },
          'pet-retail': {
            label: 'What did you pay in total labor costs last year?',
            helpText: 'All wages for floor staff, counter staff, stockers, and store management. Do not include your own pay.',
          },
          'combination': {
            label: 'What did you pay in total labor and direct service costs last year?',
            helpText: 'Include both: (1) direct labor — wages for staff who personally deliver services (walkers, groomers, trainers, handlers), and (2) operational labor — wages for kennel attendants, retail floor staff, or administrative staff. Do not include your own pay. If unsure, include all employee and contractor wages except your own.',
          },
        },
      },
```

- [ ] **Step 3: Commit**

```bash
git add lib/questions.js
git commit -m "feat: add adaptive labor cost question variants and hideFor by business type"
```

---

### Task 5: Update `components/StepForm.js` with variant resolution

**Files:**
- Modify: `components/StepForm.js`

- [ ] **Step 1: Add `hideFor` check to `shouldShowQuestion`** — find the `shouldShowQuestion` function and add the `hideFor` check as the first line:

```js
  function shouldShowQuestion(question) {
    if (question.hideFor?.includes(answers.businessType)) return false
    if (!question.dependsOn) return true
    const { questionId, value } = question.dependsOn
    return answers[questionId] === value
  }
```

- [ ] **Step 2: Update the questions render block** to resolve variants — find this block in the JSX:

```jsx
      <div>
        {step.questions.filter(shouldShowQuestion).map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
            value={getAnswerForQuestion(question)}
            onChange={(val) => setAnswer(question.id, val)}
          />
        ))}
      </div>
```

Replace it with:

```jsx
      <div>
        {step.questions.filter(shouldShowQuestion).map((question) => {
          const resolved = answers.businessType && question.variants?.[answers.businessType]
            ? { ...question, ...question.variants[answers.businessType] }
            : question
          return (
            <QuestionCard
              key={question.id}
              question={resolved}
              value={getAnswerForQuestion(question)}
              onChange={(val) => setAnswer(question.id, val)}
            />
          )
        })}
      </div>
```

- [ ] **Step 3: Update the step subtitle render** — find this line in the JSX:

```jsx
      <p className="text-gray-500 text-sm mb-8">{step.subtitle}</p>
```

Replace it with:

```jsx
      <p className="text-gray-500 text-sm mb-8">
        {step.subtitleVariants?.[answers.businessType] ?? step.subtitle}
      </p>
```

- [ ] **Step 4: Commit**

```bash
git add components/StepForm.js
git commit -m "feat: resolve question variants and subtitle by business type in StepForm"
```

---

## GROUP C — Browser Verification

---

### Task 6: Verify the full flow in the browser

**Files:** None changed — observation only.

- [ ] **Step 1: Navigate to the valuation form**

Go to `http://localhost:3000/valuation` (dev server must be running — run `npm run dev` if not).

- [ ] **Step 2: Verify Solo Dog Walker hides the labor question**

Select "Solo Dog Walker / Pet Sitter" on Step 1, advance to Step 3. Confirm the "direct labor costs" question does NOT appear. The step should show only "direct supplies" and "other direct costs."

- [ ] **Step 3: Verify boarding/daycare relabels the labor question**

Go back to Step 1, select "Dog Boarding & Daycare", advance to Step 3. Confirm the question reads "What did you pay in total labor costs last year?" with the kennel attendants help text. Confirm the step subtitle reads "These are your labor and operational costs…"

- [ ] **Step 4: Submit the full form with boarding/daycare test data and verify results**

Fill all 7 steps with this test data:
- Step 1: Dog Boarding & Daycare, 6 years, FT=3 PT=2 contractors=1, physical=Yes, Revenue-generating facility
- Step 2: Revenue=$450,000, trend=Growing 10%+, recurring=65%, memberships=Yes
- Step 3: labor=$120,000, supplies=$15,000, other=$5,000
- Step 4: ownerPay=$60,000, rent=$24,000, insurance=$6,000, software=$3,600, marketing=$9,000, other=$8,000
- Step 5: vehicle=$4,800, phone=$1,800, health=$7,200, travel=$2,400, other=$0, nonRecurring=$5,000
- Step 6: SOPs=Partially, rating=4.7, reviews=83, role=I primarily manage
- Step 7: Sarah Thompson, sarah@happytailsboarding.com, 5125551234, Happy Tails Boarding & Daycare, Austin TX 78701

Submit and confirm on the results page:
- EBITDA shows $220,600
- The "About EBITDA" callout box appears with the boarding/daycare explainer text
- The "Who Buys at Each Price?" section appears with Low/Likely/High paragraphs
- The SBA Lending note appears in amber
- The Private Equity note appears in teal
- The multiple range footnote shows the tier-appropriate range (for $220,600 EBITDA → 3x–4x–5x tier)

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: complete valuation enhancements — buyer context, dynamic multiples, adaptive labor question"
```
