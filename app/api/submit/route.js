export async function POST(request) {
  try {
    const body = await request.json()

    const {
      answers,
      valuationResult,
      scores,
    } = body

    const payload = {
      // Contact fields
      firstName: answers.firstName ?? '',
      lastName: answers.lastName ?? '',
      email: answers.email ?? '',
      phone: answers.phone ?? '',
      businessName: answers.businessName ?? '',
      city: answers.city ?? '',
      state: answers.state ?? '',
      zip: answers.zip ?? '',

      // Business profile
      businessType: answers.businessType ?? '',
      yearsInBusiness: answers.yearsInBusiness ?? 0,
      fullTimeEmployees: answers.fullTimeEmployees ?? 0,
      partTimeEmployees: answers.partTimeEmployees ?? 0,
      contractors: answers.contractors ?? 0,
      hasPhysicalLocation: answers.hasPhysicalLocation ?? false,

      // Revenue
      annualRevenue: answers.annualRevenue ?? 0,
      revenueTrend: answers.revenueTrend ?? '',
      recurringRevenuePercent: answers.recurringRevenuePercent ?? 0,
      hasMembershipsOrContracts: answers.hasMembershipsOrContracts ?? false,

      // Financials
      directLaborCosts: answers.directLaborCosts ?? 0,
      directSupplies: answers.directSupplies ?? 0,
      otherDirectCosts: answers.otherDirectCosts ?? 0,
      ownerPay: answers.ownerPay ?? 0,
      rentFacilityCosts: answers.rentFacilityCosts ?? 0,
      businessInsurance: answers.businessInsurance ?? 0,
      softwareTools: answers.softwareTools ?? 0,
      marketingAdvertising: answers.marketingAdvertising ?? 0,
      otherOperatingExpenses: answers.otherOperatingExpenses ?? 0,

      // Add-backs
      addBackVehicle: answers.addBackVehicle ?? 0,
      addBackPhoneInternet: answers.addBackPhoneInternet ?? 0,
      addBackHealthInsurance: answers.addBackHealthInsurance ?? 0,
      addBackTravelEntertainment: answers.addBackTravelEntertainment ?? 0,
      addBackOtherPersonal: answers.addBackOtherPersonal ?? 0,
      addBackNonRecurring: answers.addBackNonRecurring ?? 0,

      // Business strength
      hasDocumentedSOPs: answers.hasDocumentedSOPs ?? '',
      onlineRating: answers.onlineRating ?? 0,
      reviewCount: answers.reviewCount ?? 0,
      ownerRole: answers.ownerRole ?? '',

      // Calculated results
      grossProfit: valuationResult.grossProfit ?? 0,
      totalAddBacks: valuationResult.totalAddBacks ?? 0,
      sdeEstimate: valuationResult.sde ?? 0,
      ebitdaEstimate: valuationResult.ebitda ?? 0,
      metricUsed: valuationResult.metricUsed ?? '',
      multipleUsed: valuationResult.multipleRange
        ? `${valuationResult.multipleRange.mid}x`
        : '',
      valuationLow: valuationResult.valuationLow ?? 0,
      valuationMid: valuationResult.valuationMid ?? 0,
      valuationHigh: valuationResult.valuationHigh ?? 0,

      // Scores
      revenueQualityScore: scores.revenueQuality?.score ?? 0,
      profitabilityScore: scores.profitability?.score ?? 0,
      transferabilityScore: scores.transferability?.score ?? 0,
      operationsScore: scores.operations?.score ?? 0,
      marketPresenceScore: scores.marketPresence?.score ?? 0,

      // Source tracking
      source: 'PetBiz University Valuation Tool',
    }

    const webhookUrl = process.env.GHL_WEBHOOK_URL
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    // Log server-side only — never expose internals to client
    console.error('Submit error:', error)
    return Response.json({ success: false }, { status: 500 })
  }
}
