# Valuation Buyer Context & Dynamic Multiples — Design Spec
Date: 2026-06-13

## Problem

The results page shows Low / Likely / High valuation numbers with no explanation of who buys at each price point, how those deals are typically funded, or what buyers look for. The multiples for boarding & daycare are static regardless of earnings size, even though market data shows the range compresses significantly for smaller operations. EBITDA vs SDE is not explained anywhere.

## Goal

- Explain Low / Likely / High in terms of real buyer categories (private, strategic, PE)
- Surface SBA lending realities, seller carry, and PE qualification bars
- Adjust boarding & daycare multiples dynamically by EBITDA tier
- Add a brief EBITDA vs SDE explainer callout on the results page
- Provide business-type-specific buyer context throughout

---

## Architecture

**Option chosen: Content-driven (Option B)**
All explanatory copy lives in `lib/businessTypes.js`. Components render what the type provides. No conditional logic in UI components — just field presence checks.

---

## Changes by File

### 1. `lib/businessTypes.js`

Each business type entry gains up to five new optional fields:

```js
metricExplainer: string
// 2-3 sentences. Why EBITDA or SDE is used for this type, what it means for a buyer.
// Rendered in a callout box between the earnings figure and the valuation cards.

buyerNotes: { low: string, likely: string, high: string }
// One paragraph each. Who buys at this price, how they fund it, what they require.
// Rendered below the valuation cards in a "Who buys at each price?" section.

structuralNote: string  // solo dog walker only, replaces buyerNotes
// Explains the change-of-ownership risk, SBA disqualification, and deal structures
// (flat fee/client list, % of revenue over 12 months, earnout as seller note).

sbaNote: string  // optional
// SBA lending caveat. General rule: business needs $75K–$100K in SDE to cover debt service.
// Rendered as a highlighted caution box in the buyer context section.

peNote: string  // optional
// PE buyer context. When PE engages, what they need, and what deal type it would be.
```

#### Boarding & Daycare: Earnings Tiers

The `multiple` field stays as the **$300K–$499K EBITDA tier baseline**. A tier map is added:

```js
earningsTiers: [
  { maxEbitda: 149999, multiple: { low: 1.5, mid: 2.0, high: 2.5 } },
  { maxEbitda: 299999, multiple: { low: 2.0, mid: 2.5, high: 3.0 } },
  { maxEbitda: 499999, multiple: { low: 3.0, mid: 4.0, high: 5.0 } },
  { maxEbitda: Infinity, multiple: { low: 3.5, mid: 4.5, high: 6.0 } },
]
```

The `multipleMax` cap (6.0) is unchanged.

#### Content by Business Type

**Solo Dog Walker / Pet Sitter**
- `metricExplainer`: SDE is used. Explains that owner IS the business — a hired replacement would consume most profit, making EBITDA meaningless here.
- `structuralNote`: This business typically sells as a client list, not a traditional business acquisition. Covers change-of-ownership risk, SBA structural disqualification (lender can't underwrite a business whose cash flow depends on the seller), and three common deal structures: (1) flat fee for warm client handoff over 2–4 weeks, (2) percentage of collected revenue over 12 months (e.g., 20%), (3) graduated earnout structured as a seller note.
- `sbaNote`: SBA lending is generally not available for this purchase type. The business cash flow is tied to the seller — lenders won't underwrite it as a going concern.
- No `peNote` — PE does not engage with solopreneur service businesses.

**Staffed In-Home Dog Walking / Pet Sitting**
- `metricExplainer`: SDE is used. Explains that owner compensation is added back because a buyer (often hands-on) steps into that role.
- `buyerNotes.low`: Individual buyer, likely self-funded or using a small SBA 7(a) loan. Will want to work in the business. Requires routes or territories, W-2 staff (not ICs), and strong client retention history.
- `buyerNotes.likely`: Typically an individual or small operator buying their second location. SBA-funded. Needs $75K–$100K in SDE to qualify for debt service coverage. Values documented systems and low owner dependency.
- `buyerNotes.high`: Strategic acquirer or PE roll-up. Requires W-2 employees (not ICs), fully documented SOPs, owner-independent operations, and a clean client base with long tenure. PE would treat this as an add-on to a larger platform, not a standalone acquisition.
- `sbaNote`: SBA 7(a) loans are the most common funding vehicle for small business acquisitions in this category. The business typically needs $75K–$100K in SDE for debt service to pencil.
- `peNote`: PE engagement is rare for individual in-home service businesses. When it occurs, it is a roll-up add-on — bought to add routes or territory to an existing platform, not as a standalone investment.

**Dog Grooming — Shop**
- `metricExplainer`: SDE is used. Owner's compensation is added back because many grooming shops are purchased by working groomers who will replace that labor.
- `buyerNotes.low`: Individual buyer, often a groomer "buying a job." SBA-funded or seller carry. Buyers at this level are typically buying because they want to own their chair, not because they see a scalable asset.
- `buyerNotes.likely`: Owner-operator buyer who plans to work in the business but also manage staff. SBA 7(a) is the most common vehicle. Values steady clientele, trained staff who will stay, and a clean lease.
- `buyerNotes.high`: Operator-investor or small regional acquirer buying a second or third location. May negotiate seller carry on a portion. Requires fully trained staff, documented processes, and a business that runs without the current owner.
- `sbaNote`: SBA 7(a) loans are common here. Business needs $75K–$100K in SDE to support debt service. Seller carry (owner finances 10–20% of the purchase price) often helps bridge the gap.
- No `peNote` — PE is generally not active in single-location grooming.

**Dog Grooming — Mobile**
- `metricExplainer`: SDE is used. Owner typically operates a route, so their compensation reflects the labor value the buyer must account for.
- `buyerNotes.low`: Individual buyer purchasing a route and van. Often self-funded or light SBA. Equipment dependency and route transferability are the primary risk — clients follow the groomer, not the business.
- `buyerNotes.likely`: Individual buyer with some grooming background. Values recurring clientele, equipment condition, and a clean book of business.
- `buyerNotes.high`: Operator adding a second or third unit. Seller carry is common given the asset-light nature of the deal.
- `sbaNote`: SBA 7(a) financing is possible but lenders scrutinize route transferability. A seller transition period (2–4 weeks of co-grooming with clients) meaningfully reduces lender risk.

**Dog Training**
- `metricExplainer`: SDE is used. Training businesses are often highly trainer-dependent — a buyer stepping in as operator is the assumed model.
- `buyerNotes.low`: Individual trainer buying their first business. Likely self-funded. High risk of client attrition if the methodology or trainer changes.
- `buyerNotes.likely`: Experienced trainer or small operator acquiring a second location. SBA-funded. Requires documented curriculum, transferable trainer team, and ideally a brand that is not named after the founder.
- `buyerNotes.high`: Multi-location operator or franchise-adjacent buyer. Needs fully documented training programs, certified staff, and a client acquisition system that doesn't depend on the owner's personal brand.
- `sbaNote`: SBA lending is available but lenders will flag trainer dependency. Documented curricula and multi-trainer staff are strong mitigants.
- No `peNote` for single-location training businesses.

**Dog Boarding & Daycare**
- `metricExplainer`: EBITDA is used because this is a facility-based business with real infrastructure. EBITDA normalizes for depreciation and assumes a professional manager replaces the owner — making it comparable to how institutional and PE buyers underwrite acquisitions. SDE would overstate value by adding back owner compensation that a buyer would still need to pay a replacement manager.
- `buyerNotes.low`: Private buyer, typically an individual or family, funded by an SBA 7(a) loan. SBA lenders underwrite to EBITDA-based debt service coverage. For smaller facilities (EBITDA under $300K), the buyer pool is limited to owner-operators willing to work in the business. Multiples compress at this tier.
- `buyerNotes.likely`: Established operator buying a second or third location, or a well-capitalized individual buyer. SBA 7(a) or conventional financing with partial seller carry. Represents the market clearing price for a well-run facility with a strong team and documented operations.
- `buyerNotes.high`: Strategic acquirer, regional operator, or private equity roll-up. PE firms typically engage boarding & daycare as add-on acquisitions to an existing platform — they are not generally building platforms from single-facility purchases. To attract this buyer tier, a facility typically needs EBITDA of $300K+, W-2 staff, owner-independent operations, scalable systems, and a strong brand in its market. Average EBITDA multiples in this category were 4.0x–4.5x in 2025.
- `sbaNote`: SBA 7(a) loans are the primary funding vehicle for private buyers. The business needs sufficient EBITDA to cover annual debt service — typically $75K–$100K minimum. Smaller facilities may face SBA qualification challenges that compress the buyer pool and the multiple.
- `peNote`: PE firms have a high bar to engage directly with boarding & daycare businesses. A single-facility acquisition is almost always a roll-up add-on — purchased to expand an existing platform's geographic footprint or capacity, not as a standalone investment. Facilities with EBITDA of $500K+ and strong unit economics are most likely to attract this buyer tier. A PE roll-up add-on in boarding & daycare typically transacts at 4x–6x EBITDA.

**Pet Retail**
- `metricExplainer`: SDE is used. Retail margins are tighter than service businesses, and the owner typically works in the store. SDE reflects the true earnings available to a buyer who steps into that role.
- `buyerNotes.low`: Individual buyer purchasing a lifestyle business. May be self-funded or lightly SBA-financed. Pet retail commands the weakest multiples in the pet industry. Without a clear specialty niche, the business faces direct competition from big-box and e-commerce that a buyer must account for.
- `buyerNotes.likely`: Owner-operator buyer who sees a differentiated niche — raw feeding, boutique boarding supplies, training equipment, specialty breeds. Recurring revenue (subscriptions, loyalty programs) meaningfully improves this multiple. SBA 7(a) is available if SDE supports debt service.
- `buyerNotes.high`: Acquirer buying a multi-location or high-revenue specialty retailer with a strong recurring revenue model and loyal community. Seller carry is common. Requires a brand that is clearly differentiated from commodity pet supply.
- `sbaNote`: SBA 7(a) financing is available but lenders scrutinize retail concentration risk and competition. A clear specialty niche and recurring revenue model are key to lender confidence.
- `peNote`: PE is generally not active in single-location or small-chain pet retail. Interest from institutional buyers typically requires a large multi-unit regional chain with proprietary brand equity and proven unit economics.

**Combination / Multi-Service**
- `metricExplainer`: SDE or EBITDA is used depending on revenue scale and owner role. Businesses with $500K+ in revenue or an owner who primarily manages (not delivers services) are evaluated on EBITDA — the same standard institutional buyers apply. Smaller operations with an active owner-operator are evaluated on SDE.
- `buyerNotes.low`: Individual buyer stepping into an active role. SBA-funded. Values the diversified revenue base but will scrutinize which services are profitable and which are break-even.
- `buyerNotes.likely`: Operator-investor or second-location buyer. SBA or seller carry. A multi-service business that is owner-independent and well-documented commands a meaningful premium over single-service peers.
- `buyerNotes.high`: Strategic acquirer or PE roll-up. Multi-service operations with strong brand recognition, owner-independent delivery, and diversified recurring revenue are the most attractive acquisition targets in the pet services space.
- `sbaNote`: SBA 7(a) is available. Lenders will underwrite based on blended service cash flow. $75K–$100K in SDE or EBITDA is typically required for debt service coverage.

---

### 2. `lib/valuation.js`

Add an `applyEarningsTier` function called before the delta calculation, only when `businessType === 'boarding-daycare'`:

```js
function applyEarningsTier(businessTypeData, earnings) {
  if (!businessTypeData.earningsTiers) return businessTypeData.multiple
  const tier = businessTypeData.earningsTiers.find(t => earnings <= t.maxEbitda)
  return tier ? tier.multiple : businessTypeData.multiple
}
```

The base passed to `calculateMultipleDelta` becomes `applyEarningsTier(businessTypeData, earnings)` instead of `businessTypeData.multiple`.

The rest of the calculation (delta, IC discount, cap) is unchanged.

---

### 3. `components/ResultsCard.js`

**Addition 1 — Metric Explainer Callout**
Between the earnings figure paragraph and the three valuation cards:
```
[teal left-border box]
"EBITDA / SDE — What this means"
{businessTypeData.metricExplainer}
```

**Addition 2 — Buyer Context Section**
Below the multiple footnote:
- If `buyerNotes` exists: render "Who buys at each price?" with three labeled paragraphs (Low / Likely / High)
- If `structuralNote` exists (solo walker): render "How this business typically sells" as a single block
- If `sbaNote` exists: render a yellow caution box with the SBA note
- If `peNote` exists: render a teal info box with the PE note

No other changes to the component.

---

## What Is Not Changing

- The scoring engine (`lib/scoring.js`) — unchanged
- The improvement tips and roadmap — unchanged
- Form steps and questions — unchanged
- The API route — unchanged
- The general delta modifiers (growing fast, recurring revenue, SOPs, etc.) — unchanged
- The IC discount — unchanged

---

## Files Changed

| File | Change |
|------|--------|
| `lib/businessTypes.js` | Add content fields and `earningsTiers` for all types |
| `lib/valuation.js` | Add `applyEarningsTier` function, use it for boarding/daycare |
| `components/ResultsCard.js` | Render metric explainer callout + buyer context section |
