# spec/plan.md — Pet Business Valuation Tool

> **Read this before writing any code.** This document defines HOW we're building it.

---

## Architecture Overview

Next.js App Router handles all frontend and backend logic. The form is client-side with all valuation calculations running in the browser — no database needed. On submission, an API route fires three things: a webhook to GoHighLevel (lead + key financial fields), a branded results email to the user via Resend, and a lead notification email to Janie via Resend. The app is deployed to Vercel and served at value.petbizu.com via subdomain DNS record.

---

## Tech Stack

| Layer | Tool | Version | Notes |
|-------|------|---------|-------|
| Frontend + API | Next.js App Router | 14.x | JS (not TypeScript) for v1 |
| Hosting | Vercel | — | Free tier; subdomain via CNAME |
| CRM + Email | GoHighLevel | — | Webhook POST on submission; GHL workflow sends email |
| Styling | Tailwind CSS | 3.x | Ask before adding any UI component libraries |

---

## User Flow

```
/ (landing page)
  ↓ "Get Your Free Valuation" CTA
/valuation (multi-step form)
  Step 1: Business Profile       (Q1–4)
  Step 2: Revenue                (Q5–8)
  Step 3: Cost of Services       (Q9–11)
  Step 4: Operating Expenses     (Q12–17)
  Step 5: Owner Add-Backs        (Q18–23)
  Step 6: Business Strength      (Q24–26)
  Step 7: Your Information       (contact gate: name, email, business name, phone, city, state, zip)
  ↓ Submit → POST /api/submit
/results (results page)
  - SDE or EBITDA calculation with formula shown
  - Add-back line-item breakdown
  - Valuation range (low / likely / high)
  - Category scorecard (5 categories)
  - Improvement tips (dynamic, based on answers)
  - Legal disclaimer
  - CTA: Book a Strategy Call with Pet Bizu
```

---

## Complete Question List

### Step 1 — Business Profile
1. What type of pet business do you operate? (solopreneur dog walker/pet sitter | staffed in-home dog walking/pet sitting | dog grooming — shop | dog grooming — mobile | dog training | dog boarding and daycare | pet retail | combination/multi-service)
2. How many years has your business been operating?
3. How many employees or contractors work in your business? (full-time, part-time, contractors — separate inputs)
4. Do you operate out of a physical location (facility, shop, storefront)?

### Step 2 — Revenue
5. What was your total gross revenue for the last 12 months? ($)
6. How would you describe your revenue trend over the last 2 years? (Growing 10%+ / Growing slightly / Flat / Declining)
7. What percentage of your revenue comes from recurring clients? (%)
8. Do you offer memberships, service packages, subscriptions, or service contracts?

### Step 3 — Cost of Services (COGS)
9. What did you pay in direct labor costs last year? (employee wages, contractor payments — not owner pay) ($)
10. What did you spend on direct supplies and materials? (grooming supplies, boarding supplies, food, etc.) ($)
11. Any other direct costs of delivering your services? (credit card processing fees, software fees directly tied to service delivery) ($)

### Step 4 — Operating Expenses
12. What did you pay yourself (salary, draws, distributions) last year? ($)
13. What did you pay in rent, mortgage, or facility costs? ($0 if home-based)
14. What did you pay in business insurance? (liability, workers comp, commercial auto) ($)
15. What did you spend on business software and tools? (scheduling, booking, payroll, etc.) ($)
16. What did you spend on marketing and advertising? ($)
17. What are your remaining operating expenses? (utilities, phone plan, professional fees, miscellaneous) ($)

### Step 5 — Owner Add-Backs
18. Did you run any personal vehicle expenses through the business? ($0 if none)
19. Did you run a personal cell phone or internet through the business? ($0 if none)
20. Did you run health, dental, or life insurance for yourself through the business? ($0 if none)
21. Did you run any personal travel or entertainment through the business? ($0 if none)
22. Any other personal expenses you ran through the business? ($0 if none)
23. Did you have any one-time or non-recurring expenses last year? (equipment purchase, legal settlement, renovation) ($0 if none)

### Step 6 — Business Strength
24. Do you have documented systems and SOPs (standard operating procedures)?  (Yes, fully documented | Partially — some things written down | No, mostly in my head)
25. What is your average online review rating, and approximately how many reviews do you have? (rating 1–5, count)
26. Which best describes your role in the business? (I personally deliver most services | I manage staff but still work in it | I primarily manage — staff handles delivery)

### Step 7 — Your Information (Lead Gate)
- First and last name
- Email address
- Business name
- Phone number
- City, State, ZIP

---

## Calculation Logic (lib/valuation.js)

```
Gross Profit = Gross Revenue - COGS (Q9 + Q10 + Q11)

Operating Expenses = Q13 + Q14 + Q15 + Q16 + Q17
  (excludes owner pay — that's added back into SDE)

Net Operating Income = Gross Profit - Operating Expenses

Add-Backs Total = Q18 + Q19 + Q20 + Q21 + Q22 + Q23

SDE = Net Operating Income + Owner Pay (Q12) + Add-Backs Total
  (use SDE for: solopreneur, grooming, training, staffed in-home, retail, combination under $1M)

EBITDA = Net Operating Income + Add-Backs Total
  (use EBITDA for: boarding/daycare, combination over $1M, any business where owner is out of daily ops per Q26)

Valuation Range:
  Low  = SDE (or EBITDA) × multiple_low
  Mid  = SDE (or EBITDA) × multiple_mid
  High = SDE (or EBITDA) × multiple_high
```

**Multiple modifiers (applied to base range):**
- Revenue growing 10%+: +0.25x
- 60%+ recurring clients: +0.25x
- Has memberships/contracts: +0.25x
- Fully documented SOPs: +0.25x
- 4.5+ stars AND 50+ reviews: +0.25x
- Owner out of daily ops: +0.5x
- Declining revenue: -0.5x
- No recurring clients: -0.25x
- Under 2 years in business: -0.5x

---

## Category Scorecard (5 categories, scored 0–100)

1. **Revenue Quality** — recurring %, trend, contracts/memberships
2. **Profitability** — SDE margin (SDE ÷ gross revenue), add-back ratio
3. **Transferability** — owner dependence score, SOPs, staff depth
4. **Operations** — systems, physical location, years in business
5. **Market Presence** — review rating, review count

Each category gets a score and a plain-English label: Excellent / Good / Needs Work / Critical.

---

## File Map

```
app/
  layout.js                — root layout, fonts, metadata, Tailwind
  page.js                  — landing page
  valuation/
    page.js                — multi-step form (client component)
  results/
    page.js                — results display (receives data via URL params or sessionStorage)
  api/
    submit/
      route.js             — POST: webhook to GHL + Resend emails
components/
  StepForm.js              — step wrapper with progress bar and navigation
  QuestionCard.js          — renders individual questions
  ResultsCard.js           — valuation range display
  ScoreCard.js             — 5-category scorecard
  ImprovementTips.js       — dynamic tips based on scores
  Disclaimer.js            — legal disclaimer block
lib/
  valuation.js             — SDE/EBITDA/multiple calculation engine
  businessTypes.js         — multiple ranges, metric type, labels per business type
  questions.js             — all question definitions and options
  scoring.js               — category scoring logic
  improvementTips.js       — tip content mapped to categories and business types
public/
  brand/                   — logo, favicon (upload here)
.env.local                 — RESEND_API_KEY, GHL_WEBHOOK_URL, NOTIFICATION_EMAIL
.env.example               — placeholder keys (safe to commit)
```

---

## Build Order

### Phase 1 — Project Foundation
- [ ] Run `npx create-next-app@latest` with App Router + Tailwind
- [ ] Set up `.env.local` with placeholder keys
- [ ] Deploy skeleton to Vercel — confirm CI pipeline works
- [ ] Add CNAME record at DNS for value.petbizu.com → vercel deployment URL
- [ ] Add brand assets to `public/brand/`

### Phase 2 — Calculation Engine
- [ ] Build `lib/questions.js` — all 26 questions with types and options
- [ ] Build `lib/businessTypes.js` — multiple ranges per type
- [ ] Build `lib/valuation.js` — SDE/EBITDA calculation with modifier logic
- [ ] Build `lib/scoring.js` — 5-category scoring
- [ ] Build `lib/improvementTips.js` — tip bank mapped to categories
- [ ] Unit test all calculations with sample inputs

### Phase 3 — Form UI
- [ ] Build `StepForm.js` with step state, progress bar, back/next navigation
- [ ] Build `QuestionCard.js` for all input types (number, select, radio, dual-input)
- [ ] Wire all 7 steps including contact gate
- [ ] Mobile layout tested on all steps

### Phase 4 — Results Page
- [ ] Build `ResultsCard.js` — valuation range with low/mid/high
- [ ] Build `ScoreCard.js` — 5-category display
- [ ] Build `ImprovementTips.js` — dynamic, prioritized tips
- [ ] Add `Disclaimer.js` — legal disclaimer
- [ ] Add Pet Bizu CTA (book a call)

### Phase 5 — Integrations
- [ ] Build `app/api/submit/route.js` — fires GHL webhook with all contact + calculated fields
- [ ] Test GHL webhook with real GoHighLevel sandbox/workflow
- [ ] Confirm contact is created in GHL with all custom fields within 60 seconds of submit
- [ ] Add CSS print stylesheet to results page for clean browser print-to-PDF
- [ ] Add "Save as PDF" button that triggers window.print()

### Phase 6 — Polish and Launch
- [ ] Apply brand colors, fonts, logo
- [ ] Add meta tags and Open Graph image for social sharing
- [ ] Smoke test full flow on desktop and mobile
- [ ] Final legal disclaimer review
- [ ] Go live at value.petbizu.com

---

## Open Decisions

| # | Decision | Status |
|---|----------|--------|
| 1 | GHL webhook URL — needed for Phase 5 | Waiting on Janie to create workflow |
| 2 | Brand assets | Done — logo + Feeling Passionate font in place |
| 3 | Brand colors | Done — #fcd842, #000000, plus 4 accent colors |
| 4 | Strategy call booking link | Done — https://my.4leggedkids.com/widget/bookings/janie-strategy |
| 5 | Do improvement tips link to specific Pet Bizu services/content? | Open |
| 6 | GHL custom fields — need to be created in GHL to receive calculated values | Waiting on webhook setup |

---

_Last updated: 2026-06-04 by Janie Budnick / Claude_
