/**
 * Improvement tips engine for Pet Business Valuation Tool.
 * Evaluates scores and answers to return a prioritized list of actionable tips
 * specific to the pet industry and the user's business type.
 */

// Maps each tip's category to the score key in the scores object,
// so we can sort within the same impact tier by lowest score first.
const CATEGORY_SCORE_KEY = {
  'Revenue Quality': 'revenueQuality',
  'Profitability': 'profitability',
  'Transferability': 'transferability',
  'Operations': 'operations',
  'Market Presence': 'marketPresence',
};

const IMPACT_ORDER = { High: 0, Medium: 1, Low: 2 };

/**
 * Build the full list of candidate tips based on current answers and scores.
 * Each tip is only included when its condition is true.
 *
 * @param {Object} scores          - Output of calculateScores()
 * @param {Object} answers         - All form answers keyed by question ID
 * @param {Object} businessTypeData - Entry from businessTypes.js for the selected type
 * @returns {Array} Unsorted array of tip objects
 */
function buildCandidateTips(scores, answers, businessTypeData) {
  const tips = [];

  const recurringRevenuePercent = answers.recurringRevenuePercent ?? 0;
  const hasMembershipsOrContracts = answers.hasMembershipsOrContracts ?? false;
  const revenueTrend = answers.revenueTrend ?? '';
  const ownerRole = answers.ownerRole ?? 'operator';
  const hasDocumentedSOPs = answers.hasDocumentedSOPs ?? 'none';
  const fullTimeEmployees = answers.fullTimeEmployees ?? 0;
  const partTimeEmployees = answers.partTimeEmployees ?? 0;
  const contractors = answers.contractors ?? 0;
  const yearsInBusiness = answers.yearsInBusiness ?? 0;
  const hasPhysicalLocation = answers.hasPhysicalLocation ?? false;
  const businessType = answers.businessType ?? '';
  const onlineRating = answers.onlineRating ?? 0;
  const reviewCount = answers.reviewCount ?? 0;
  const addBackNonRecurring = answers.addBackNonRecurring ?? 0;

  const profitabilityScore = scores.profitability?.score ?? 0;

  // --- Revenue Quality ---

  if (recurringRevenuePercent < 30) {
    tips.push({
      category: 'Revenue Quality',
      title: 'Build a Recurring Revenue Base',
      description:
        "Buyers pay a premium for predictable income. Launch a monthly membership or service package — even a simple 'walk package' or 'monthly groom club' can shift 20–30% of revenue to recurring. Recurring revenue reduces buyer risk and directly increases your multiple.",
      impact: 'High',
      multipleImpact: '+0.25x to +0.5x on your multiple',
    });
  }

  if (!hasMembershipsOrContracts) {
    tips.push({
      category: 'Revenue Quality',
      title: 'Introduce Memberships or Service Contracts',
      description:
        "Structured commitments — whether a boarding membership, grooming contract, or training package — signal stability to buyers. Start with your top 20% of clients. Even informal agreements on paper improve your story at sale time.",
      impact: 'High',
      multipleImpact: '+0.25x on your multiple',
    });
  }

  if (revenueTrend === 'declining') {
    tips.push({
      category: 'Revenue Quality',
      title: 'Address Declining Revenue Before Going to Market',
      description:
        "Declining revenue is the single biggest red flag for buyers and lenders. Identify whether the decline is pricing, client attrition, or market shift — and fix it. Most advisors recommend showing at least 12 months of recovery or growth before listing.",
      impact: 'High',
      multipleImpact: 'Could add +1.0x or more if reversed on your multiple',
    });
  }

  if (revenueTrend === 'flat') {
    tips.push({
      category: 'Revenue Quality',
      title: 'Create a Growth Narrative',
      description:
        "Flat revenue suggests a ceiling. Buyers want growth potential. Add a new service line, raise prices on existing services, or launch a referral program. Even modest growth (5–10%) changes the buyer conversation significantly.",
      impact: 'Medium',
      multipleImpact: '+0.15x to +0.25x on your multiple',
    });
  }

  // --- Profitability ---

  if (profitabilityScore < 60) {
    tips.push({
      category: 'Profitability',
      title: 'Improve Your SDE Margin',
      description:
        "Your Seller's Discretionary Earnings margin is below average for pet businesses. Review direct labor costs (are contractors vs. employees costed correctly?), renegotiate vendor contracts, and audit your software subscriptions. A 5% margin improvement on $300K revenue adds $15K to your SDE — and multiplies that at sale.",
      impact: 'High',
      multipleImpact: 'Every $10K in SDE = $20K–$40K in valuation',
    });
  }

  if (addBackNonRecurring > 0) {
    tips.push({
      category: 'Profitability',
      title: 'Document Your Add-Backs Thoroughly',
      description:
        "You have non-recurring expenses that boost your SDE. Make sure every add-back is backed by documentation — bank statements, receipts, or accountant notes. Unsupported add-backs are routinely rejected by buyers and their lenders, which lowers your effective SDE.",
      impact: 'Medium',
      multipleImpact: 'Protects existing multiple',
    });
  }

  // --- Transferability ---

  if (ownerRole === 'operator') {
    tips.push({
      category: 'Transferability',
      title: 'Start Removing Yourself from Daily Operations',
      description:
        "Owner-dependent businesses are the hardest to sell and command the lowest multiples. Begin by hiring or developing one key team member who can run the day-to-day without you. Even shifting 30% of your client interactions to staff materially changes your valuation story.",
      impact: 'High',
      multipleImpact: '+0.5x to +1.0x over 12–18 months on your multiple',
    });
  }

  if (hasDocumentedSOPs === 'none') {
    tips.push({
      category: 'Transferability',
      title: 'Document How Your Business Runs',
      description:
        "Buyers are buying a system, not just a client list. Write down how you onboard a new client, how you handle a service incident, how you schedule and pay staff. One binder of core SOPs can meaningfully increase buyer confidence and reduce the risk discount they apply to your price.",
      impact: 'High',
      multipleImpact: '+0.25x on your multiple',
    });
  }

  if (hasDocumentedSOPs === 'partially') {
    tips.push({
      category: 'Transferability',
      title: 'Complete Your Operations Documentation',
      description:
        "You have some documentation — finish the job. Focus on your top 5 operational processes: client onboarding, service delivery standards, staff management, incident response, and financial reconciliation. Documented systems signal that the business can run without the owner.",
      impact: 'Medium',
      multipleImpact: '+0.10x to +0.25x on your multiple',
    });
  }

  if (fullTimeEmployees + partTimeEmployees + contractors < 2 && ownerRole !== 'executive') {
    tips.push({
      category: 'Transferability',
      title: 'Build Your Team Before You Sell',
      description:
        "A business with no staff beyond the owner is extremely difficult to transfer. Adding even one reliable employee or contractor — and keeping them for 12+ months — changes how buyers evaluate the business. Staff depth signals that the business can survive ownership transition.",
      impact: 'High',
      multipleImpact: '+0.5x or more on your multiple',
    });
  }

  // --- Operations ---

  if (yearsInBusiness < 3) {
    tips.push({
      category: 'Operations',
      title: 'Consider Waiting to Build Track Record',
      description:
        "Businesses under 3 years old receive a significant valuation discount — buyers see limited proof of sustainability. If you're not in a rush, operating for another 1–2 years while growing revenue and building systems will materially improve your exit price.",
      impact: 'Medium',
      multipleImpact: '+0.25x to +0.5x after year 3 on your multiple',
    });
  }

  if (businessType === 'boarding-daycare' && !hasPhysicalLocation) {
    tips.push({
      category: 'Operations',
      title: 'Secure Your Facility Before Going to Market',
      description:
        "Boarding and daycare valuations assume a stable physical location. If you're in a short-term lease or at-will arrangement, extend it before going to market. Buyers — especially SBA-backed buyers — need to see lease terms that survive ownership transfer.",
      impact: 'High',
      multipleImpact: 'Required for top-of-range multiples',
    });
  }

  // --- Market Presence ---

  // Only show the "sub-4.0" tip when rating is critically low — it supersedes the general tip
  if (onlineRating < 4.0 && onlineRating > 0) {
    tips.push({
      category: 'Market Presence',
      title: 'Address Negative Reviews Actively',
      description:
        "A sub-4.0 rating signals operational problems to buyers. Respond professionally to all negative reviews, resolve the underlying issues, and actively generate positive reviews from your best clients. Recovering to 4.2+ changes the buyer perception significantly.",
      impact: 'High',
      multipleImpact: 'Removes a discount factor on your multiple',
    });
  } else if (onlineRating < 4.5 || reviewCount < 25) {
    // Only add the general build-reviews tip when the critical one wasn't triggered
    tips.push({
      category: 'Market Presence',
      title: 'Build Your Online Review Base',
      description:
        "Online reviews are one of the first things buyers and their advisors check. Aim for 4.5+ stars with 50+ reviews on Google. Create a simple post-service follow-up text or email asking happy clients to leave a review. Reviews are free to build and directly support a higher valuation.",
      impact: 'Medium',
      multipleImpact: '+0.25x at 4.5★ / 50+ reviews on your multiple',
    });
  }

  return tips;
}

/**
 * Return a prioritized list of improvement tips tailored to the user's scores,
 * answers, and pet business type.
 *
 * Tips are sorted High → Medium → Low impact. Within the same impact tier,
 * tips whose category has a lower score appear first (most urgent first).
 * At most 8 tips are returned.
 *
 * @param {Object} scores           - Output of calculateScores()
 * @param {Object} answers          - All form answers keyed by question ID
 * @param {Object} businessTypeData - Entry from businessTypes.js for the selected type
 * @returns {Array<{category, title, description, impact, multipleImpact}>}
 */
export function getImprovementTips(scores, answers, businessTypeData) {
  const candidates = buildCandidateTips(scores, answers, businessTypeData);

  candidates.sort((a, b) => {
    // Primary sort: impact tier (High=0, Medium=1, Low=2)
    const impactDiff = IMPACT_ORDER[a.impact] - IMPACT_ORDER[b.impact];
    if (impactDiff !== 0) return impactDiff;

    // Secondary sort: lowest category score first (most room to improve)
    const aScore = scores[CATEGORY_SCORE_KEY[a.category]]?.score ?? 50;
    const bScore = scores[CATEGORY_SCORE_KEY[b.category]]?.score ?? 50;
    return aScore - bScore;
  });

  return candidates.slice(0, 8);
}
