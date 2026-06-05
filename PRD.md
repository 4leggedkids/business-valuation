# PRD — Pet Business Valuation Tool (petbizu.com)

> **Read this before writing any code.** This document defines WHAT we're building and WHY.

---

## Problem

Pet business owners have no simple, industry-specific way to understand what their business is worth before going to market. Generic business valuation tools don't account for the unique dynamics of pet services — owner-dependence, recurring client base, labor models, or the difference between a solopreneur and a staffed operation. As a result, owners either undervalue their business or walk into broker conversations unprepared.

---

## Goals (v1)

1. Give any pet business owner a credible baseline valuation estimate in under 10 minutes
2. Educate them on SDE vs. EBITDA, add-backs, and the factors that move their multiple
3. Capture qualified leads for the Pet Bizu strategy agency with full CRM integration

**Explicitly out of scope for v1:**
- Multi-year (3-year average) financial inputs — last 12 months only, with a disclaimer
- Saved accounts or returning user sessions
- PDF download of the report (email delivery is sufficient)
- Broker matching or referral network

---

## Users

| User type | What they need | How often |
|-----------|---------------|-----------|
| Solopreneur pet business owner | Understand if/how their business is sellable and what it might fetch | One-time research |
| Growing pet business owner ($250K–$1M+ revenue) | Benchmark their valuation, identify gaps before a future sale | One-time with intention to return |
| Pet Bizu (Janie) | Qualified leads with financial context to start a strategy conversation | Ongoing |

---

## Core Features (v1 scope)

### Multi-Step Valuation Form
A 26-question intake organized into 7 steps: Business Profile, Revenue, Cost of Services, Operating Expenses, Add-Backs, Business Strength, and Contact Info. A progress bar keeps users oriented. Each section has a brief plain-English explanation of why it matters.

### Lead Capture Gate
After completing all 26 questions, the user provides their name, email, business name, phone number, and city/state/zip before seeing results. This is the lead gate. A teaser ("Your estimated valuation range is being calculated...") motivates completion.

### Results Page + Email Report
The results page shows:
- Calculated SDE or EBITDA (with formula shown)
- Add-back breakdown (line by line, with plain-English explanation of each)
- Valuation range (low / likely / high based on applicable multiple)
- Category scorecard (Revenue Quality, Profitability, Transferability, Operations, Market Presence)
- Improvement tips specific to their business type and lowest-scoring categories
- Legal disclaimer
- CTA to book a strategy call with Pet Bizu

The user also receives a full email copy of the report via Resend.

### GoHighLevel CRM Integration
On form submission, a webhook pushes the lead's contact data plus key financial fields (business type, annual revenue, estimated SDE, city/state) into GoHighLevel to trigger automated follow-up workflows.

### Agency Notification
Janie receives an email notification on every submission with the lead's contact info and their top-line numbers.

---

## "Done" Checklist

A v1 release is complete when:

- [ ] Any pet business owner can complete the full 26-question form on desktop and mobile
- [ ] Contact info is required before results are revealed
- [ ] SDE or EBITDA is calculated correctly for each business type
- [ ] Add-backs are shown line by line with explanations
- [ ] Valuation range and multiple are displayed with business-type-specific context
- [ ] Improvement tips are dynamically generated based on answers
- [ ] Lead data posts to GoHighLevel via webhook on every submission
- [ ] User receives a branded results email via Resend
- [ ] Janie receives a lead notification email on every submission
- [ ] Legal disclaimer is visible on the results page and email
- [ ] App is deployed and live at value.petbizu.com
- [ ] Mobile layout is fully functional

---

## Valuation Multiples Reference (Research-Backed, 2025)

| Business Type | Metric | Multiple Range |
|---|---|---|
| Solopreneur dog walker / pet sitter | SDE | 0.5–1.5x |
| Staffed in-home dog walking / pet sitting | SDE | 2–3x |
| Dog grooming (shop or mobile) | SDE | 2–3x |
| Dog training | SDE | 1.5–2.5x |
| Dog boarding & daycare | EBITDA | 3–5x |
| Pet retail | SDE | 1.5–2.5x |
| Multi-service / combination | SDE or EBITDA | 2.5–4x |

**SDE is used** when the owner works in the business and annual earnings are under ~$1M.
**EBITDA is used** when management is in place and the owner is largely out of daily operations.

---

## Risks and Open Questions

| # | Question / Risk | Owner | Status |
|---|----------------|-------|--------|
| 1 | GHL webhook URL — needs to be provided before API route can be built | Janie | Open |
| 2 | Brand assets (logo, colors, fonts) — needed before UI build | Janie | Open — upload instructions provided |
| 3 | Resend sending domain — needs DNS setup at petbizu.com | Janie | Open |
| 4 | Do improvement tips need to link to specific Pet Bizu services/content? | Janie | Open |

---

## Success Metrics

- Lead capture rate: >40% of users who start the form complete it and submit contact info
- Email deliverability: 100% of submissions trigger both the user email and Janie's notification
- CRM sync: 100% of submissions appear in GoHighLevel within 60 seconds

---

_Last updated: 2026-06-04 by Janie Budnick / Claude_
