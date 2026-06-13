# Design Spec: Pet Business Valuation Tool — v2 Enhancement

**Date:** 2026-06-11
**Owner:** Janie Budnick, PetBiz University
**Status:** Approved for implementation

---

## Overview

This spec covers five interconnected enhancements to the Pet Business Valuation Tool. The goal is to make the tool more accurate, more educational, and more actionable for seasoned pet business owners who are likely unfamiliar with the formal valuation process. Reading level: 5th grade — clear and accessible without being condescending.

---

## Area 1 — Form Language & New Questions

### 1.1 Reading Level
All question labels, help text, and subtitles are rewritten to a 5th-grade reading level. Use short sentences. Define terms before using them. Avoid jargon unless it is explained inline.

### 1.2 Direct Labor Clarification
On Step 3 (Cost of Delivering Your Services), add a prominent callout beneath the step subtitle:

> **Important:** Do not include what you pay yourself in this section. Your own pay is entered separately in Step 4.

### 1.3 New Tax Structure Question — Decision Tree

Add to Step 4 (Your Operating Expenses), placed **before** the owner pay question. Rather than asking owners to self-identify their tax structure directly (which many won't know), guide them through a 2-question decision tree that arrives at the correct answer.

**Question ID:** `taxStructure`
**Type:** `decision-tree` (implemented as two sequential conditional radio questions)
**Values:** `schedule-c` | `s-corp` | `unsure`

---

**Step A — The gateway question:**

> **Does your business file its own separate tax return?**
>
> A business tax return is different from your personal tax return. Common business returns are Form 1120-S (S-Corporation) or Form 1065 (Partnership).

- **Yes — my business files its own tax return** → set `taxStructure = s-corp`, show Step B
- **No — my business income goes on my personal tax return (Schedule C)** → set `taxStructure = schedule-c`, skip Step B
- **I'm not sure** → show Step B as a tiebreaker

---

**Step B — Tiebreaker (only shown if "Yes" or "I'm not sure" on Step A):**

> **Do you receive a regular paycheck from your business with taxes automatically withheld — like an employee would?**

- **Yes — I get a paycheck with taxes withheld** → confirm `taxStructure = s-corp`
- **No — I just take money out when I need it** → set `taxStructure = schedule-c`
- **I do both — a paycheck AND additional withdrawals** → set `taxStructure = s-corp`

---

**Inline educational note shown after selection (before moving to owner pay question):**

*Schedule C result:*
> As a Schedule C business, your profits and losses are reported directly on your personal tax return. When you "pay yourself," you're taking what the business earned — there's no separate payroll. For valuation purposes, we add your total draws back into the earnings calculation to show a buyer the full earning power of the business.

*S-Corp result:*
> As an S-Corp, you pay yourself a formal W-2 salary — which shows up as an operating expense on your books. You may also take additional owner distributions. For valuation purposes, we separate your W-2 wages from the rest of your operating expenses so a buyer can see what the business truly earns.

This field is stored in answers and used in the results page display only — it does not change the SDE/EBITDA calculation.

### 1.4 Owner Pay Question Update
Rewrite the owner pay help text to:

> This is the total amount you paid yourself last year — salary, draws, and distributions combined. If you're an S-Corp, include both your W-2 wages and any distributions you took. This number is one of the most important inputs in your valuation.

### 1.5 Owner Role Question Update
Rewrite the owner role question and options to 5th-grade level and add educational context:

**Question:** "What best describes how involved you are in running the business day-to-day?"

**Help text:** "This directly affects which valuation method we use (SDE vs. EBITDA) and your multiple range. A business that can run without the owner is worth significantly more to a buyer."

**Options:**
- **I do the work myself** — I personally deliver most or all of the services. The business depends on me being there. *(Operator)*
- **I manage a team but I'm still in it daily** — I have staff, but I'm involved in day-to-day decisions and operations. *(Manager)*
- **I oversee the business — my team runs it** — I could step away for weeks and the business would keep running without me. *(Executive)*

---

## Area 2 — Calculation Logic: Owner Role → SDE vs EBITDA

### Current Behavior
- Boarding & daycare: always EBITDA
- Combination: EBITDA only if executive role OR revenue ≥ $500K
- All other types: always SDE regardless of owner role

### New Behavior
Owner role now determines SDE vs EBITDA **for all business types**:

| Owner Role | Metric |
|---|---|
| `operator` | SDE |
| `manager` | SDE |
| `executive` | EBITDA |

**Exception:** Boarding & daycare is always EBITDA regardless of owner role. This aligns with industry practice — boarding facilities are capital-intensive, facility-dependent businesses that trade at institutional multiples.

### Rationale (from verified sources)
Per Morgan & Westfield (*Should I Use SDE or EBITDA to Value a Business?*): SDE is appropriate when the owner is an active participant and a buyer would operate the business themselves. EBITDA is appropriate when a buyer would need to hire professional management to replace the owner — meaning the owner's compensation is a real cost to the acquirer, not a benefit.

PET|VET Sales (285+ transactions, $530M volume) confirms that facility-based businesses (pet resorts, daycares) trade on EBITDA, while owner-operated service businesses trade on SDE.

### Implementation Change
Update `resolveMetric()` in `lib/businessTypes.js`:

```
if (businessType === 'boarding-daycare') return 'EBITDA'
if (ownerRole === 'executive') return 'EBITDA'
return businessTypeData.metric  // SDE for all operator/manager types
```

Remove the combination-specific upgrade logic (now covered by the universal executive rule).

---

## Area 3 — Results Page: Financial Breakdown Section

### Placement
After the greeting / intro paragraph, **before** the valuation range card.

### Section Title
"Your Financial Picture"

### Content
A clean table showing the income statement waterfall with dollar amounts and percentages of revenue:

| Line | Amount | % of Revenue |
|---|---|---|
| Total Revenue | $450,000 | 100% |
| Cost of Services | ($140,000) | 31% |
| **Gross Profit** | **$310,000** | **69%** |
| Operating Expenses | ($50,600) | 11% |
| Owner Pay | ($60,000) | 13% |
| **Net Operating Income** | **$199,400** | **44%** |
| Add-Backs | +$21,200 | — |
| **SDE / EBITDA** | **$220,600** | **49%** |

### Tax Structure Display Rules

**Schedule C / Unsure:**
- Owner pay row is labeled: "Your Pay (Owner Draw / Profit)"
- Appears in the operating expenses section as its own line
- A footnote: "As a Schedule C business, your pay is the same as your profit. SDE adds it back to show the full earning power of the business."

**S-Corp:**
- Owner pay is pulled OUT of the operating expenses line (shown separately)
- Operating expenses row shows the reduced number (business costs only)
- Owner pay row is labeled: "Your W-2 Salary (reclassified for valuation)"
- A footnote: "As an S-Corp, your salary is technically an operating expense on your books. For valuation purposes, it's separated out and treated as owner compensation — which gets added back to calculate SDE."

### Industry Context (shown beneath the table)
> The pet industry generated **$158 billion in U.S. consumer spending in 2025**, with projections exceeding **$207 billion** by 2030. *(Source: American Pet Products Association, 2025 National Pet Owners Survey)* Buyers actively looking for pet businesses understand these margins — presenting clean, organized financials puts you in the strongest negotiating position.

---

## Area 4 — SDE vs EBITDA Educational Section

### Placement
After the financial breakdown, before the valuation range card.

### Section Title
"Why We Used [SDE / EBITDA] to Value Your Business"

### Content Structure

**1. Which method and why (personalized)**

If SDE:
> We used **Seller's Discretionary Earnings (SDE)** for your valuation because you are actively involved in running [business name]. SDE measures what you — as an owner-operator — actually earn from this business in a year, including your pay, personal expenses run through the business, and any one-time costs. According to Morgan & Westfield, a leading M&A advisory firm, SDE is the most common measure of cash flow used to value small businesses where the owner is an active participant.

If EBITDA:
> We used **EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortization)** for your valuation because [reason: boarding facility / executive-level owner]. EBITDA assumes a buyer would hire a professional manager to replace you — so your personal compensation is not added back. This metric is standard for facilities and businesses with professional management teams. *(Source: Morgan & Westfield)*

**2. Step-by-step math (always shown)**

A labeled calculation box:

```
Revenue:                          $450,000
− Cost of Services:              ($140,000)
= Gross Profit:                   $310,000

− Operating Expenses:             ($50,600)
− Owner Pay:                      ($60,000)
= Net Operating Income:           $199,400

+ Add-Backs:                      +$21,200
= EBITDA:                         $220,600

× Valuation Multiple (mid):             5x
= Estimated Business Value:     $1,103,000
```

**3. Janie's quote**
> *"Exit planning is a daily thing — even if you don't plan to go to market, exit planning is just good business."*
> — Janie Budnick, PetBiz University

**4. EPI stat**
> Research from the **Exit Planning Institute** shows that only **32% of business owners have a documented exit plan**, and **78% lack a formal transition team**. Understanding your SDE or EBITDA is the first step. The second step is knowing how to improve it.

---

## Area 5 — Scorecard Explanations + Tiered Improvement Roadmap

### 5.1 Scorecard Explanations

After each of the 5 scorecard category bars, add an expandable "Why this score?" panel.

Each panel includes:
- **Score summary:** What tier they landed in (Excellent / Good / Needs Work / Critical) and what it means for a buyer
- **What drove it:** 2–3 specific answer references (e.g., "You selected 'growing fast' for revenue trend — that added 25 points to this category")
- **What would change it:** One concrete change that would move them up a tier

**Example — Revenue Quality at 80 (Excellent):**
> Your Revenue Quality score is **Excellent**. Buyers see your business as having reliable, predictable income — which reduces their risk and supports a higher multiple.
>
> **What earned this score:** You reported fast revenue growth (+25 pts), a recurring client base over 60% (+20 pts), and active memberships or contracts (+15 pts).
>
> **To reach the top:** Businesses that lock in 75%+ recurring revenue with formal written contracts consistently achieve the highest multiples in the pet industry.

### 5.2 Improvement Roadmap

Replace the current flat tip list with a structured three-tier roadmap. Each tier has a header with context, then a list of 2–4 action items filtered to the user's specific business type and score gaps.

**Tier structure:**

---
**🟢 In the Next 90 Days — Quick Wins**
*Low cost, high signal. These actions don't require big changes but they immediately strengthen your story to a buyer.*

---
**🟡 In 6 Months — Build Momentum**
*These require some planning and investment but produce measurable results within two quarters.*

---
**🔴 In 12 Months — Build Lasting Value**
*These are the changes that fundamentally re-categorize how a buyer values your business.*

---

### 5.3 Business-Type-Specific Tip Bank

Each tip includes: category, title, description, timeline tier, business types it applies to, multiple impact, and a 90/6/12 assignment.

**Pet Retail — specific tips:**

| Tip | Tier | Category |
|---|---|---|
| Launch a VIP loyalty program or email list (first 50 members is a real start) | 90 days | Revenue Quality |
| Introduce a monthly product subscription or curated discovery box (think Bark Box for your store) | 6 months | Revenue Quality |
| Negotiate exclusive or private-label products — proprietary inventory is a transferable asset a buyer can't replicate | 12 months | Revenue Quality |
| Partner with local groomers, trainers, and daycares for cross-referral revenue sharing | 6 months | Revenue Quality |
| Host monthly VIP customer events ("try before you buy" nights) to deepen retention | 90 days | Market Presence |
| Document your buying process, vendor relationships, and inventory management system | 6 months | Transferability |

**Dog Boarding & Daycare — specific tips:**

| Tip | Tier | Category |
|---|---|---|
| Launch a monthly daycare membership (unlimited or discounted day passes) | 90 days | Revenue Quality |
| Add an automated review request after each boarding stay | 90 days | Market Presence |
| Extend your facility lease to at least 5 years — buyers and SBA lenders require it | 6 months | Operations |
| Document all care protocols, emergency procedures, and staff training checklists | 6 months | Transferability |
| Cross-train staff so 2+ team members can handle any role without the owner | 12 months | Transferability |

**Dog Grooming (Shop & Mobile) — specific tips:**

| Tip | Tier | Category |
|---|---|---|
| Introduce a monthly grooming membership (e.g., unlimited bath & brush or monthly full-groom package) | 90 days | Revenue Quality |
| Automate appointment reminders and post-visit review requests | 90 days | Market Presence |
| Train a lead groomer to manage the schedule and client relationships independently | 6 months | Transferability |
| Document your grooming protocols, breed-specific handling notes, and client preferences | 6 months | Transferability |

**Staffed In-Home Dog Walking / Pet Sitting — specific tips:**

| Tip | Tier | Category |
|---|---|---|
| Introduce weekly service packages with auto-billing | 90 days | Revenue Quality |
| Create a digital client onboarding packet (pet profile, access info, emergency contacts) | 90 days | Transferability |
| Move to a team-based territory model so clients are tied to the brand, not individual walkers | 6 months | Transferability |
| Build a training manual for new staff that covers your service standards | 6 months | Transferability |

**Dog Training — specific tips:**

| Tip | Tier | Category |
|---|---|---|
| Package services into bundles (6-session private lesson package, board & train programs) | 90 days | Revenue Quality |
| Create a branded training curriculum that a second trainer can deliver — reduces key-person risk | 6 months | Transferability |
| Add a group class program to diversify revenue beyond 1:1 sessions | 6 months | Revenue Quality |
| Hire and develop a second certified trainer before going to market | 12 months | Transferability |

**Combination / Multi-Service — specific tips:**

| Tip | Tier | Category |
|---|---|---|
| Identify which service line has the highest margin and build it out further | 90 days | Profitability |
| Package services into bundles that cross multiple lines (e.g., grooming + daycare membership) | 6 months | Revenue Quality |
| Document each service's SOP separately — buyers want to see each line can operate independently | 6 months | Transferability |

### 5.4 Universal Tips (shown for all business types)

These appear regardless of business type, filtered by score gaps:

- **Declining revenue:** Address the trend before going to market. *(High — all types)*
- **No SOPs:** Document how your business runs. *(High — all types)*
- **Low review count or rating:** Build your online reputation. *(Medium — all types)*
- **Under 3 years in business:** Consider waiting to build track record. *(Medium — all types)*
- **No staff:** Build team depth before selling. *(High — all types)*

### 5.5 Roadmap Intro
Shown at the top of the improvement section:

> Research from the **Exit Planning Institute** shows it typically takes **3–5 years** to fully prepare a business for a maximum-value exit. That doesn't mean you need to wait — it means every improvement you make today is compounding toward your number.
>
> *"Exit planning is a daily thing — even if you don't plan to go to market, exit planning is just good business."*
> — Janie Budnick, PetBiz University

---

---

## Area 6 — "What's Next" Section (End of Results Page)

### Placement
After the improvement roadmap and before the CTA button. This is the last substantive section before the booking call.

### Purpose
Based on the user's valuation, business type, revenue, and ownership profile, give them a personalized recommendation for which exit path makes the most sense — and which options are or are not realistic for them right now.

---

### 6.1 The Four Exit Paths (always shown, personalized emphasis)

Present all four paths with brief explanations, then highlight the one(s) most relevant to their specific situation.

---

**Path 1 — Specialty M&A Broker (Pet Industry)**

*Best for: Boarding & daycare facilities, established grooming shops, and multi-location businesses with $750K+ in revenue and $250K+ in verified EBITDA.*

> A specialty broker like **PET|VET M&A Sales & Advisory** represents sellers exclusively in the pet care industry. They maintain relationships with corporate consolidators and private equity groups actively acquiring pet facilities. Their process creates competitive bidding among multiple qualified buyers simultaneously — which is why their clients typically achieve **20% higher prices** than solo-negotiated deals. PET|VET has completed **285+ transactions totaling over $530 million** since 2007, with a **98% closing rate**. *(Source: PET|VET M&A Sales & Advisory, petvetsales.com)*
>
> **Typical fee:** 8–12% of the sale price, paid at closing.
>
> **Minimum thresholds to qualify:** $1M+ revenue and $250K+ verifiable EBITDA for institutional buyers; $750K+ revenue for individual/lifestyle buyers. *(Source: PET|VET M&A Sales & Advisory)*
>
> **Not a fit if:** Your business is trainer-dependent, under $750K in revenue, or a small grooming salon with fewer than 4 groomers.

---

**Path 2 — General Business Broker**

*Best for: Owner-operated service businesses valued between $150K and $2M — grooming, training, pet sitting, and smaller retail operations.*

> A general business broker lists your business on platforms like **BizBuySell.com** and their proprietary buyer network, screening and qualifying buyers on your behalf. This is the most common path for small businesses. They handle confidentiality agreements, buyer qualification, and the negotiation process.
>
> **Typical fee:** 10–12% success fee on the sale price. Most charge no upfront fees — they earn only when the deal closes.
>
> **What they do well:** Finding individual owner-operators looking to buy a job and a lifestyle. These buyers are often financing with SBA loans.
>
> **Limitations:** General brokers may not understand pet industry-specific multiples or know the right corporate buyer universe. For higher-value facilities, a specialty broker will typically produce better outcomes.
>
> **How to find one:** The **International Business Brokers Association (IBBA)** at ibba.org maintains a directory of certified brokers (look for the CBI designation).

---

**Path 3 — Self-List on BizBuySell.com**

*Best for: Businesses valued under $500K, or owners who want to test the market before engaging a broker.*

> BizBuySell is the largest online marketplace for buying and selling businesses, with tens of thousands of active listings. Listing fees are low ($150–300/month), and you control the process directly.
>
> **What works:** You'll generate inbound inquiries from individual buyers browsing the market. Good for smaller, simpler businesses with clean financials.
>
> **What doesn't work:** You'll receive a high volume of unqualified inquiries. Negotiating without representation typically results in a lower final price. You also risk disclosing sensitive business information to competitors who may inquire under false pretenses.
>
> **Best use case:** Validating buyer interest and establishing a baseline price before engaging a broker, or for straightforward, smaller transactions where broker fees aren't justified.

---

**Path 4 — Direct Strategic Buyer Outreach**

*Best for: Any size business — but especially those in competitive markets or with unique assets a local competitor would pay a premium to acquire.*

> A strategic buyer is a competitor, complementary business, or industry operator who would benefit from owning YOUR specific business — your location, your client base, your staff, your brand. Strategic buyers often pay a **premium above market value** because they eliminate a competitor and gain an immediate revenue stream.
>
> Examples in the pet industry: a grooming chain looking to expand into your territory, a daycare facility looking to add retail, a veterinary practice adding grooming or boarding.
>
> **How to approach it:** This requires careful confidentiality management. Disclosing you're for sale to a competitor without protection can damage your business. An M&A advisor or attorney should manage any strategic outreach.
>
> **Upside:** Can achieve above-market prices with a simpler process.
> **Downside:** Requires identifying the right buyer, and negotiations can be complex without representation.

---

### 6.2 Personalized Recommendation Logic

Based on their valuation results, show a highlighted recommendation:

| Condition | Recommended Path |
|---|---|
| `valuationMid >= 1,000,000` AND `businessType === 'boarding-daycare'` | Path 1 — Specialty M&A Broker |
| `valuationMid >= 750,000` AND `businessType` in `['grooming-shop', 'combination']` | Path 1 or 2 — Specialty or General Broker |
| `valuationMid >= 300,000` AND `valuationMid < 750,000` | Path 2 or 4 — General Broker or Strategic Buyer |
| `valuationMid < 300,000` | Path 3 or 4 — BizBuySell or Strategic Buyer |
| `ownerRole === 'operator'` AND any size | Add strong warning: "Your business is currently owner-dependent. Most buyers — and all lenders — will discount the price or walk away from a business that can't run without the seller. Address this before going to market." |
| `businessType === 'dog-training'` AND `ownerRole !== 'executive'` | Add warning: "Trainer-dependent businesses are among the hardest to sell in the pet industry. Building a team of certified trainers who can deliver your curriculum is the most important thing you can do to increase sellability." |
| `businessType === 'solopreneur'` | Add note: "Solo operator businesses are typically sold as a 'book of business' to an individual buyer. Value is driven primarily by client retention agreements and the transition period you offer." |

---

### 6.3 What Makes a Pet Business Hard to Sell

Always displayed. Highlight any that apply to their specific answers.

> **The factors that make pet businesses difficult to sell — and what to do about them:**
>
> - **Owner dependency** — If you deliver the services, the business value walks out the door with you. Buyers and SBA lenders require that the business can operate without the seller within 6–12 months of closing. *(Per Morgan & Westfield: "profitability is the #1 criterion buyers look for — but transferability determines whether a deal closes.")*
>
> - **No recurring revenue** — A business built on one-time transactions gives a buyer no visibility into future cash flow. Memberships, packages, and contracts are the single fastest way to improve both valuation and sellability.
>
> - **Short or expired lease** — For any facility-based business, a lease with less than 3 years remaining is a deal-stopper for most buyers and all SBA lenders. Extend your lease before going to market.
>
> - **No documented systems** — A buyer is buying a system, not just a client list. If your processes exist only in your head, a buyer has no confidence the business survives the transition.
>
> - **Revenue under $750K** — Below this threshold, the universe of qualified buyers narrows significantly and institutional buyers exit the picture entirely. *(Source: PET|VET M&A Sales & Advisory)*
>
> - **Declining or flat revenue** — Buyers price in risk. Declining revenue requires a significant discount to justify the acquisition. Most advisors recommend showing 12+ months of recovery before going to market.
>
> - **Fewer than 3 years in operation** — Lenders require a track record. Under 3 years, most SBA financing options are unavailable, which eliminates a large portion of individual buyers.

---

### 6.4 What Makes a Pet Business Easy to Sell

Always displayed, highlight any that apply.

> **The factors that attract buyers and drive premium prices:**
>
> - **Recurring revenue** — Memberships, packages, and contracts signal predictable cash flow. Buyers pay more for certainty.
> - **Staff that runs the business** — A team that doesn't require the owner's daily presence is the single biggest multiple driver.
> - **Documented SOPs** — Written systems prove the business is transferable. This is what buyers are really buying.
> - **Strong online reputation** — 4.5+ stars with 50+ reviews on Google is table stakes for a premium sale. *(Pet industry buyers actively research reviews before making offers.)*
> - **Long facility lease** — 5+ years remaining on a favorable lease is a significant asset. It removes a major risk from the buyer's perspective.
> - **Growing revenue** — Year-over-year growth of 10%+ substantially increases both the multiple and the universe of buyers.
> - **Clean, organized financials** — Three years of tax returns, P&Ls, and clearly documented add-backs. Buyers and lenders require it. The cleaner your books, the faster the deal closes.
>
> *(Sources: PET|VET M&A Sales & Advisory; Morgan & Westfield, Business Valuation Knowledge Base; Exit Planning Institute)*

---

### 6.5 Closing Statement

> The **$158 billion pet industry** *(Source: American Pet Products Association, 2025)* is one of the most recession-resistant markets in the U.S. — pet spending continued to grow through every economic downturn of the last 30 years. Buyers know this. Demand for quality pet businesses is strong. The question is whether YOUR business is ready to command the price it deserves.
>
> *"Exit planning is a daily thing — even if you don't plan to go to market, exit planning is just good business."*
> — Janie Budnick, PetBiz University

---

## Source Citations

All data points used in the tool must include source attribution inline. No statistic is used without citation.

| Fact | Source |
|---|---|
| 32% of owners have a documented exit plan | Exit Planning Institute (EPI), *CEPA Program Research* |
| 78% of owners lack a transition team | Exit Planning Institute (EPI) |
| 3–5 year exit preparation timeline | Exit Planning Institute (EPI) |
| $158B U.S. pet industry spending (2025) | American Pet Products Association (APPA), *2025 National Pet Owners Survey* |
| $207B+ projected pet industry spending | American Pet Products Association (APPA) |
| 285+ transactions, $530M volume, 98% close rate | PET\|VET M&A Sales & Advisory *(petvetsales.com)* |
| 20% higher prices vs. solo-negotiated deals | PET\|VET M&A Sales & Advisory *(petvetsales.com)* |
| $1M+ revenue / $250K+ EBITDA threshold for institutional buyers | PET\|VET M&A Sales & Advisory *(petvetsales.com)* |
| $750K revenue threshold for lifestyle/individual buyers | PET\|VET M&A Sales & Advisory *(petvetsales.com)* |
| Hard-to-sell business types (trainer-dependent, <4 groomers) | PET\|VET M&A Sales & Advisory *(petvetsales.com)* |
| SDE is most common measure for small business valuation | Morgan & Westfield, *Seller's Discretionary Earnings — Definition & Examples* |
| EBITDA used when buyer hires professional management | Morgan & Westfield, *Should I Use SDE or EBITDA to Value a Business?* |
| Profitability is #1 criterion buyers look for | Morgan & Westfield, *Business Valuation Knowledge Base* |
| SBA financing requires track record; most individual buyers use SBA loans | Morgan & Westfield, *M&A Team Knowledge Base* |
| IBBA (ibba.org) directory for certified business brokers | International Business Brokers Association |
| Pet industry spending grew through every recession of last 30 years | American Pet Products Association (APPA) |

---

## Files to Create or Modify

| File | Change |
|---|---|
| `lib/questions.js` | Add `taxStructure` question to Step 4; rewrite labels/help text to 5th-grade level; update owner role question |
| `lib/businessTypes.js` | Update `resolveMetric()` — executive role → EBITDA for all types |
| `lib/improvementTips.js` | Full rewrite — business-type filtering, 90/6/12 tiers, new tip bank |
| `app/results/page.js` | Add financial breakdown section, SDE/EBITDA education section, scorecard explanation panels |
| `components/ResultsCard.js` | Minor updates to support new layout |
| `components/ScoreCard.js` | Add "Why this score?" expandable panels per category |
| `components/ImprovementTips.js` | Restructure into tiered 90/6/12 roadmap layout |
| `components/FinancialBreakdown.js` | New component — income statement waterfall with % of revenue |
| `components/MetricExplainer.js` | New component — SDE vs EBITDA educational section with math |
| `components/WhatNext.js` | New component — exit path recommendations, easy/hard to sell analysis, closing statement |

---

## Out of Scope for This Build

- Changing the scoring weights or multiple ranges
- PDF generation beyond the existing browser print function
- Email delivery of the report
- Multi-year financial input
