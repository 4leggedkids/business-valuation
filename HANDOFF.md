# Handoff — Pet Business Valuation Tool

## Where We Are

The app is fully built and running locally at **http://localhost:3000** (dev server PID 740).

We were in the middle of a **live preview walkthrough** of the full 7-step form. The goal is to fill all 7 steps, submit the form, and confirm the results page loads correctly with real calculated data.

---

## What's Done

- All 7 form steps built and functional
- Results page working (confirmed via injected sessionStorage test data)
- Landing page complete with branding, hero, business type cards, CTA
- GHL webhook integration wired up in `/api/submit/route.js`
- Calculation engine: `lib/valuation.js`, `lib/scoring.js`, `lib/improvementTips.js`
- Fonts: Poppins (Google Fonts) + Feeling Passionate (self-hosted .otf)
- Brand colors: `#fcd842` (primary), `#000000`, `#e66e51`, `#e5e4e3`, `#2b9d83`, `#ff9e30`

### Bug Fixed This Session (IMPORTANT)
`components/StepForm.js` had a bug where `multi-number`, `dual-number`, and `contact` question sub-fields were stored **nested** in state (`answers.employees.fullTimeEmployees`) but the calculation engine reads them **flat** (`answers.fullTimeEmployees`). This was fixed by adding a flattening step in `handleSubmit` before calling `calculateValuation`, `calculateScores`, etc.

---

## What Still Needs to Happen

### 1. Complete the live preview
Walk through all 7 form steps in the browser, submit, and confirm the results page shows real data.

**Known issue with form automation:** The Playwright browser has `devicePixelRatio: 2` which makes the CSS viewport 640×450 even when set to 1280×900. The `md:grid-cols-3` Tailwind breakpoint (768px) doesn't apply, so the employee fields on Step 1 stack vertically. This is a Playwright artifact — real users on desktop will see 3 columns fine.

**Recommended approach for filling the form:** Use `browser_type` with a CSS selector. Before typing, use `browser_evaluate` to assign temporary IDs to inputs, then target them with `#vi0`, `#vi1`, etc.

**Test data to enter:**
- Step 1: Dog Boarding & Daycare, 6 years, FT=3, PT=2, contractors=1, physical location=Yes
- Step 2: Revenue=$450,000, trend=growing fast, recurring=65%, memberships=Yes
- Step 3: directLabor=$120,000, supplies=$15,000, other=$5,000
- Step 4: ownerPay=$60,000, rent=$24,000, insurance=$6,000, software=$3,600, marketing=$9,000, other=$8,000
- Step 5: vehicle=$4,800, phone=$1,800, health=$7,200, travel=$2,400, other=$0, nonRecurring=$5,000
- Step 6: SOPs=partially, rating=4.7, reviews=83, ownerRole=manager
- Step 7: firstName=Sarah, lastName=Thompson, email=sarah@happytailsboarding.com, phone=5125551234, business=Happy Tails Boarding & Daycare, city=Austin, state=TX, zip=78701

**Expected results after submit:**
- EBITDA: ~$220,600
- Multiple range: 4x–5x–6x
- Valuation: Low $882,400 / Mid $1,103,000 / High $1,323,600

### 2. Fix multi-number grid layout (optional polish)
In `components/QuestionCard.js` line 148, change `md:grid-cols-3` to `sm:grid-cols-3` so the employee grid goes 3-column at 640px (the actual usable breakpoint for the form container). Same for dual-number at line 183: change `sm:grid-cols-2` — already correct.

### 3. Deploy to Vercel
After preview is approved:
1. Push to GitHub (create repo if needed)
2. Import to Vercel
3. Add env vars in Vercel dashboard:
   - `GHL_WEBHOOK_URL` = (from .env.local)
   - `NEXT_PUBLIC_APP_URL` = https://value.petbizu.com
   - `NEXT_PUBLIC_BOOKING_URL` = https://my.4leggedkids.com/widget/bookings/janie-strategy
4. Add CNAME `value` → `cname.vercel-dns.com` in DNS provider

### 4. Update .env.local after deploy
Change `NEXT_PUBLIC_APP_URL` from `http://localhost:3000` to `https://value.petbizu.com`

---

## Key Files

| File | Purpose |
|------|---------|
| `app/page.js` | Landing page |
| `app/valuation/page.js` | Thin wrapper for StepForm |
| `app/results/page.js` | Results display (reads sessionStorage) |
| `app/api/submit/route.js` | POST to GHL webhook |
| `components/StepForm.js` | 7-step form with state + submit logic |
| `components/QuestionCard.js` | Renders each question type |
| `lib/valuation.js` | SDE/EBITDA calculation engine |
| `lib/questions.js` | All 26 question definitions |
| `lib/scoring.js` | 5-category scorecard |
| `lib/improvementTips.js` | Tip bank |
| `.env.local` | Secrets (never commit) |

---

## Environment

- **Working directory:** `c:\Users\my4le\Desktop\NUNO AI\Business_Valuation`
- **Dev server:** `npm run dev` — runs on http://localhost:3000
- **Framework:** Next.js 14 App Router, JavaScript (no TypeScript)
- **Styling:** Tailwind CSS 3.x
- **Node:** standard npm project

---

## Prompt to Paste in New Chat

> I'm working on a pet business valuation tool built in Next.js 14. The app is fully built and the dev server is running at http://localhost:3000. Please read `HANDOFF.md` in `c:\Users\my4le\Desktop\NUNO AI\Business_Valuation` for full context on where we left off and what needs to happen next. Start by continuing the live preview walkthrough — fill all 7 form steps using the test data in the handoff doc and confirm the results page shows the correct valuation.
