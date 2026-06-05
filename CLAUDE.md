# CLAUDE.md — Pet Business Valuation Tool

## About This Project

- **Name**: Pet Business Valuation Tool
- **Type**: Web App — Lead Magnet
- **Primary Tech**: Next.js 14 App Router + Resend + Vercel
- **Key Purpose**: A publicly accessible valuation calculator for pet business owners that captures qualified leads for the Pet Bizu strategy agency
- **Live URL**: value.petbizu.com (Vercel + CNAME subdomain)

## Tech Stack

| Layer | Tool | Why |
|-------|------|-----|
| Frontend + Backend | Next.js 14 App Router | One framework handles both; no separate server needed |
| Hosting | Vercel | One-click deploys; native Next.js support; free tier |
| CRM + Email | GoHighLevel | Webhook receives lead + all calculated fields; GHL workflow sends email |
| Styling | Tailwind CSS | Utility-first; no heavy component library for v1 |

## Code Style

- Language: JavaScript (not TypeScript for v1)
- Framework: Next.js 14 App Router
- Indentation: 2 spaces
- Modules: ES modules (import/export) — no require()
- Async: async/await only — no .then() chains
- Naming: PascalCase components, camelCase functions, UPPER_SNAKE constants
- Comments: explain WHY, not WHAT — skip obvious comments

## Project Rules for Claude

- Read existing code before making any changes
- Explain approach in 1–2 sentences before implementing
- Make small, focused changes — no big rewrites
- Never hardcode secrets — use .env.local only
- .env.local must be in .gitignore before any commit
- Ask before adding any npm dependency
- Run lint/typecheck after changes before saying done
- If something seems wrong with a request, ask before proceeding

## Key Files

- `app/page.js` — landing page
- `app/valuation/page.js` — 7-step intake form (client component)
- `app/results/page.js` — results display
- `app/api/submit/route.js` — POST: GHL webhook + Resend emails
- `lib/valuation.js` — SDE/EBITDA calculation engine
- `lib/questions.js` — all 26 question definitions
- `lib/businessTypes.js` — multiple ranges per business type
- `lib/scoring.js` — 5-category scorecard logic
- `lib/improvementTips.js` — tip bank mapped to categories
- `public/brand/` — logo and favicon
- `.env.local` — secrets (never commit)
- `.env.example` — placeholder keys (safe to commit)

## Critical Files — Ask Before Modifying

- `package.json` — ask before adding or removing dependencies
- `lib/valuation.js` — core calculation logic, changes affect all outputs
- `app/api/submit/route.js` — touches live email and CRM integrations

## Environment Variables

```
GHL_WEBHOOK_URL=               # GoHighLevel inbound webhook URL (from Automations → Workflows)
NEXT_PUBLIC_APP_URL=           # https://value.petbizu.com
NEXT_PUBLIC_BOOKING_URL=       # https://my.4leggedkids.com/widget/bookings/janie-strategy
```

## Security

Full rules in `SECURITY.md`. Non-negotiable: never hardcode secrets. No PII logged.
The contact gate (name, email, phone) is sensitive — treat it as user data, not debug data.

## Before Any Feature Work

Read `PRD.md` first — defines scope and "done." Check `spec/plan.md` for build order and full question list.

## Key Contacts

- **Product Owner**: Janie Budnick — janie@4leggedkids.com
- **Live URL**: value.petbizu.com
