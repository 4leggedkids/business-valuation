/**
 * Core valuation calculation engine for Pet Business Valuation Tool.
 * All logic runs client-side — no server calls or external imports.
 *
 * Expects `answers` keys that match question IDs from questions.js,
 * `businessTypeData` from businessTypes.js (with .multiple.low/mid/high),
 * and `resolvedMetric` from a resolveMetric() call ('SDE' or 'EBITDA').
 */

// --- Add-back label map: answers key → human-readable label ---
const ADD_BACK_LABELS = {
  addBackVehicle: 'Personal vehicle expenses',
  addBackPhoneInternet: 'Personal phone / internet',
  addBackHealthInsurance: 'Owner health / dental / life insurance',
  addBackTravelEntertainment: 'Personal travel & entertainment',
  addBackOtherPersonal: 'Other personal expenses',
  addBackNonRecurring: 'One-time / non-recurring expenses',
};

// Cap boundaries for adjusted multiples
const MULTIPLE_MIN = 0.1;
const MULTIPLE_MAX = 8.0;

/**
 * Clamp a value to [min, max].
 */
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Calculate the total adjustment delta to apply to the base multiple range.
 * Positive modifiers push the range up; negative modifiers pull it down.
 * The same delta is applied to low, mid, and high so the whole range shifts.
 */
function calculateMultipleDelta(answers) {
  let delta = 0;

  // Positive modifiers
  if (answers.revenueTrend === 'growing-fast') delta += 0.25;
  if ((answers.recurringRevenuePercent ?? 0) >= 60) delta += 0.25;
  if (answers.hasMembershipsOrContracts === true) delta += 0.25;
  if (answers.hasDocumentedSOPs === 'fully') delta += 0.25;
  if (
    (answers.onlineRating ?? 0) >= 4.5 &&
    (answers.reviewCount ?? 0) >= 50
  ) delta += 0.25;
  if (answers.ownerRole === 'executive') delta += 0.5; // stronger modifier

  // Negative modifiers
  if (answers.revenueTrend === 'declining') delta -= 0.5;
  if ((answers.recurringRevenuePercent ?? 0) === 0) delta -= 0.25;
  if ((answers.yearsInBusiness ?? 0) < 2) delta -= 0.5;

  return delta;
}

/**
 * Main valuation calculation.
 *
 * @param {Object} answers          - All form answers keyed by question ID
 * @param {Object} businessTypeData - Entry from businessTypes.js for the selected type
 * @param {string} resolvedMetric   - 'SDE' or 'EBITDA'
 * @returns {Object} Full valuation result
 */
export function calculateValuation(answers, businessTypeData, resolvedMetric) {
  // --- Step 1: COGS ---
  const directLaborCosts = answers.directLaborCosts ?? 0;
  const directSupplies = answers.directSupplies ?? 0;
  const otherDirectCosts = answers.otherDirectCosts ?? 0;
  const cogs = directLaborCosts + directSupplies + otherDirectCosts;

  // --- Step 2: Gross Profit ---
  const annualRevenue = answers.annualRevenue ?? 0;
  const grossProfit = annualRevenue - cogs;

  // --- Step 3: Operating Expenses (owner pay included so NOI reflects true cost) ---
  const rentFacilityCosts = answers.rentFacilityCosts ?? 0;
  const businessInsurance = answers.businessInsurance ?? 0;
  const softwareTools = answers.softwareTools ?? 0;
  const marketingAdvertising = answers.marketingAdvertising ?? 0;
  const otherOperatingExpenses = answers.otherOperatingExpenses ?? 0;
  const ownerPay = answers.ownerPay ?? 0;
  const operatingExpenses =
    ownerPay +
    rentFacilityCosts +
    businessInsurance +
    softwareTools +
    marketingAdvertising +
    otherOperatingExpenses;

  // --- Step 4: Net Operating Income ---
  const netOperatingIncome = grossProfit - operatingExpenses;

  // --- Step 5: Add-backs ---
  const addBackVehicle = answers.addBackVehicle ?? 0;
  const addBackPhoneInternet = answers.addBackPhoneInternet ?? 0;
  const addBackHealthInsurance = answers.addBackHealthInsurance ?? 0;
  const addBackTravelEntertainment = answers.addBackTravelEntertainment ?? 0;
  const addBackOtherPersonal = answers.addBackOtherPersonal ?? 0;
  const addBackNonRecurring = answers.addBackNonRecurring ?? 0;

  const totalAddBacks =
    addBackVehicle +
    addBackPhoneInternet +
    addBackHealthInsurance +
    addBackTravelEntertainment +
    addBackOtherPersonal +
    addBackNonRecurring;

  // Build a line-item breakdown — only include non-zero entries
  const addBackBreakdown = Object.entries(ADD_BACK_LABELS)
    .map(([key, label]) => ({ label, amount: answers[key] ?? 0 }))
    .filter(({ amount }) => amount > 0);

  // --- Step 6: SDE and EBITDA ---
  // SDE adds back owner pay (owner IS the operator)
  const sde = netOperatingIncome + ownerPay + totalAddBacks;
  // EBITDA does NOT add back owner pay (assumes a hired manager replaces the owner)
  const ebitda = netOperatingIncome + totalAddBacks;

  // --- Step 7: Select earnings metric ---
  const metricUsed = resolvedMetric === 'EBITDA' ? 'EBITDA' : 'SDE';
  const earnings = metricUsed === 'EBITDA' ? ebitda : sde;

  // --- Step 8: Adjust multiple range ---
  const base = businessTypeData?.multiple ?? { low: 1.5, mid: 2.0, high: 2.5 };
  const delta = calculateMultipleDelta(answers);

  const multipleRange = {
    low: clamp(base.low + delta, MULTIPLE_MIN, MULTIPLE_MAX),
    mid: clamp(base.mid + delta, MULTIPLE_MIN, MULTIPLE_MAX),
    high: clamp(base.high + delta, MULTIPLE_MIN, MULTIPLE_MAX),
  };

  // --- Step 9: Valuation range ---
  // Clamp to zero so a loss-making business never shows a negative dollar figure
  const hasNegativeEarnings = earnings < 0;
  const valuationLow = Math.max(0, earnings * multipleRange.low);
  const valuationMid = Math.max(0, earnings * multipleRange.mid);
  const valuationHigh = Math.max(0, earnings * multipleRange.high);

  return {
    grossProfit,
    cogs,
    operatingExpenses,
    netOperatingIncome,
    totalAddBacks,
    sde,
    ebitda,
    metricUsed,
    earnings,
    hasNegativeEarnings,
    multipleRange,
    valuationLow,
    valuationMid,
    valuationHigh,
    addBackBreakdown,
  };
}
