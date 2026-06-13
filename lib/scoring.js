/**
 * 5-category scorecard logic for Pet Business Valuation Tool.
 * Each category is scored 0–100 and assigned a plain-English label.
 * All scores are clamped so they never exceed 100 or drop below 0.
 */

/**
 * Clamp a numeric score to the range [0, 100].
 */
function clampScore(score) {
  return Math.max(0, Math.min(100, score));
}

/**
 * Convert a numeric score to a plain-English label.
 * @param {number} score - clamped 0–100
 * @returns {string}
 */
function getLabel(score) {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Needs Work';
  return 'Critical';
}

// --- Individual category scorers ---

function scoreRevenueQuality(answers) {
  let score = 40; // base

  const recurring = Number(answers.recurringRevenuePercent ?? 0);
  if (recurring >= 60) score += 20;
  else if (recurring >= 30) score += 10;

  if (answers.hasMembershipsOrContracts === true) score += 15;

  const trend = answers.revenueTrend;
  if (trend === 'growing-fast') score += 25;
  else if (trend === 'growing-slightly') score += 15;
  else if (trend === 'declining') score -= 20;

  return clampScore(score);
}

function scoreProfitability(answers, valuationResult) {
  const annualRevenue = Number(answers.annualRevenue ?? 0);
  const { sde, totalAddBacks } = valuationResult;

  // Determine SDE margin — avoid divide-by-zero
  const margin = annualRevenue > 0 ? sde / annualRevenue : 0;

  let score;
  if (margin >= 0.30) score = 90;
  else if (margin >= 0.20) score = 70;
  else if (margin >= 0.10) score = 50;
  else if (margin >= 0.05) score = 30;
  else score = 15;

  // Clean books bonus: personal expenses are a small slice of revenue
  const addBackRatio = annualRevenue > 0 ? totalAddBacks / annualRevenue : 0;
  if (addBackRatio < 0.10) score += 10;

  return clampScore(score);
}

function scoreTransferability(answers) {
  let score;

  // Owner role sets the starting score for transferability
  const ownerRole = answers.ownerRole;
  if (ownerRole === 'executive') score = 80;
  else if (ownerRole === 'manager') score = 50;
  else score = 20; // operator / default

  const sops = answers.hasDocumentedSOPs;
  if (sops === 'fully') score += 20;
  else if (sops === 'partially') score += 10;

  // Staff depth reduces key-person risk
  const fullTime = Number(answers.fullTimeEmployees ?? 0);
  const partTime = Number(answers.partTimeEmployees ?? 0);
  const contractors = Number(answers.contractors ?? 0);
  if (fullTime + partTime + contractors >= 3) score += 10;

  return clampScore(score);
}

function scoreOperations(answers) {
  let score = 40; // base

  // Only a revenue-generating facility (salon, daycare, retail, training space)
  // adds full points. An admin-only office adds a modest bonus.
  if (answers.facilityType === 'revenue-generating') score += 15
  else if (answers.facilityType === 'admin-only') score += 5
  else if (answers.hasPhysicalLocation === true) score += 15 // legacy / no follow-up answered

  const years = Number(answers.yearsInBusiness ?? 0);
  if (years >= 5) score += 25;
  else if (years >= 2) score += 15;
  else score -= 10; // under 2 years is a risk factor

  const sops = answers.hasDocumentedSOPs;
  if (sops === 'fully') score += 20;
  else if (sops === 'partially') score += 10;

  return clampScore(score);
}

function scoreMarketPresence(answers) {
  const rating = Number(answers.onlineRating ?? 0);
  const reviews = Number(answers.reviewCount ?? 0);

  // Tiered scoring — higher rating AND more reviews = higher trust signal
  if (rating >= 4.5 && reviews >= 50) return 90;
  if (rating >= 4.0 && reviews >= 25) return 70;
  if (rating >= 4.0 && reviews >= 10) return 55;
  if (rating >= 3.5) return 40;
  return 20; // low rating or no reviews
}

// --- Public API ---

/**
 * Calculate all five category scores.
 *
 * @param {Object} answers          - All form answers keyed by question ID
 * @param {Object} valuationResult  - Return value from calculateValuation()
 * @returns {Object} Scores and labels for all five categories
 */
export function calculateScores(answers, valuationResult) {
  const revenueQualityScore = scoreRevenueQuality(answers);
  const profitabilityScore = scoreProfitability(answers, valuationResult);
  const transferabilityScore = scoreTransferability(answers);
  const operationsScore = scoreOperations(answers);
  const marketPresenceScore = scoreMarketPresence(answers);

  return {
    revenueQuality: {
      score: revenueQualityScore,
      label: getLabel(revenueQualityScore),
    },
    profitability: {
      score: profitabilityScore,
      label: getLabel(profitabilityScore),
    },
    transferability: {
      score: transferabilityScore,
      label: getLabel(transferabilityScore),
    },
    operations: {
      score: operationsScore,
      label: getLabel(operationsScore),
    },
    marketPresence: {
      score: marketPresenceScore,
      label: getLabel(marketPresenceScore),
    },
  };
}
