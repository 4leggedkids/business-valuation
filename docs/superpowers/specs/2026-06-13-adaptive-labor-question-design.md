# Adaptive Labor Cost Question — Design Spec
Date: 2026-06-13

## Problem

The "direct labor costs" question on Step 3 (Cost of Delivering Your Services) shows the same label and help text to every business type. This is incorrect in two ways:

1. **Solo dog walkers / pet sitters** should not see this question at all — there are no employees, and showing it implies a cost that doesn't exist.
2. **Boarding/daycare and retail** should be asked about *total labor costs* (all staff), not *direct labor costs* (service delivery only). The P&L distinction matters: direct labor is above the line (cost of goods/service), while kennel attendants and retail floor staff are more accurately captured as operational labor — but for these business types, the form should collect all of it in one place.
3. **Grooming, training, and staffed dog walking** correctly use "direct labor" but need qualifying copy that makes clear admin/office staff do NOT belong here — those wages are operating expenses captured in Step 4.
4. **Combination businesses** need a question that explicitly bridges both direct and operational labor.

The step subtitle ("These are your direct costs — what it costs you to deliver each service") also misrepresents the cost structure for boarding/daycare, retail, and combination.

## Goal

- Hide the labor question entirely for solopreneur
- Show adapted label and helpText per business type
- Adapt the Step 3 subtitle for boarding/daycare, retail, and combination
- Make zero changes to the calculation engine or answer key structure

---

## Architecture

**Approach: Content-driven variants in `questions.js` (Option A)**

All form structure and content lives in `questions.js`. Two new optional fields on the `directLaborCosts` question:
- `hideFor: string[]` — business types for which this question is hidden
- `variants: { [businessType]: { label, helpText } }` — per-type copy overrides

The COGS step object gets a `subtitleVariants` map for types where the default subtitle doesn't fit.

`StepForm.js` resolves the active variant at render time. `QuestionCard` is unchanged.

---

## Files Changed

| File | Change |
|------|--------|
| `lib/questions.js` | Add `hideFor`, `variants`, `subtitleVariants` to `directLaborCosts` and COGS step |
| `components/StepForm.js` | Resolve `hideFor`, active variant, and subtitle variant at render |

**Not changed:** `components/QuestionCard.js`, `lib/valuation.js`, `lib/businessTypes.js`, `lib/scoring.js`, `app/results/page.js`

---

## Detailed Changes

### `lib/questions.js` — COGS Step

#### Step-level: add `subtitleVariants`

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
  questions: [ ... ]
}
```

#### `directLaborCosts` question: add `hideFor` and `variants`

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

---

### `components/StepForm.js` — Three Small Changes

#### 1. `shouldShowQuestion` — add `hideFor` check

```js
function shouldShowQuestion(question) {
  if (question.hideFor?.includes(answers.businessType)) return false
  if (!question.dependsOn) return true
  const { questionId, value } = question.dependsOn
  return answers[questionId] === value
}
```

#### 2. Question variant resolution in render

In the `step.questions.filter(shouldShowQuestion).map(...)` block:

```js
{step.questions.filter(shouldShowQuestion).map((question) => {
  const businessType = answers.businessType
  const resolved = businessType && question.variants?.[businessType]
    ? { ...question, ...question.variants[businessType] }
    : question
  return (
    <QuestionCard
      key={resolved.id}
      question={resolved}
      value={getAnswerForQuestion(question)}
      onChange={(val) => setAnswer(question.id, val)}
    />
  )
})}
```

Note: `getAnswerForQuestion` and `setAnswer` still use the original `question` (not `resolved`) so the answer key `directLaborCosts` is always preserved.

#### 3. Step subtitle resolution

```js
// Replace:
<p className="text-gray-500 text-sm mb-8">{step.subtitle}</p>

// With:
<p className="text-gray-500 text-sm mb-8">
  {step.subtitleVariants?.[answers.businessType] ?? step.subtitle}
</p>
```

---

## Behavior by Business Type

| Business Type | Question Shown? | Label |
|---------------|----------------|-------|
| Solo Dog Walker / Pet Sitter | No | — |
| Staffed In-Home Dog Walking / Pet Sitting | Yes | Direct labor costs |
| Dog Grooming — Shop | Yes | Direct labor costs |
| Dog Grooming — Mobile | Yes | Direct labor costs |
| Dog Training | Yes | Direct labor costs |
| Dog Boarding & Daycare | Yes | Total labor costs |
| Pet Retail | Yes | Total labor costs |
| Combination / Multi-Service | Yes | Total labor and direct service costs |

## Key Invariants

- The answer key `directLaborCosts` is preserved in all cases — `valuation.js` reads it unchanged
- For solopreneur, `answers.directLaborCosts` will be `undefined`, which `valuation.js` already handles via `Number(answers.directLaborCosts ?? 0)` — evaluates to 0
- `QuestionCard` requires no changes
- No new dependencies or packages
