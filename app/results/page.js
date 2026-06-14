'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import ResultsCard from '@/components/ResultsCard'
import ScoreCard from '@/components/ScoreCard'
import ImprovementTips from '@/components/ImprovementTips'
import ImprovementRoadmap from '@/components/ImprovementRoadmap'
import Disclaimer from '@/components/Disclaimer'
import SoloBizPathFork from '@/components/SoloBizPathFork'
import AnswerSummary from '@/components/AnswerSummary'
import { BUSINESS_TYPES } from '@/lib/businessTypes'
import { calculateValuation } from '@/lib/valuation'
import { calculateScores } from '@/lib/scoring'
import { getImprovementTips } from '@/lib/improvementTips'
import { generateRoadmap } from '@/lib/roadmap'
import { resolveMetric } from '@/lib/businessTypes'

// Demo scenarios — load with ?demo=boarding-daycare, ?demo=solopreneur, etc.
// ?demo=true defaults to boarding-daycare for backward compatibility.
const DEMO_SCENARIOS = {
  'boarding-daycare': {
    businessType: 'boarding-daycare',
    yearsInBusiness: 9,
    fullTimeEmployees: 8,
    partTimeEmployees: 4,
    contractors: 0,
    hasPhysicalLocation: true,
    facilityType: 'revenue-generating',
    annualRevenue: 900000,
    revenueTrend: 'growing-slightly',
    recurringRevenuePercent: 70,
    hasMembershipsOrContracts: true,
    directLaborCosts: 315000,
    directSupplies: 27000,
    otherDirectCosts: 9000,
    ownerPay: 72000,
    rentFacilityCosts: 60000,
    businessInsurance: 18000,
    softwareTools: 7200,
    marketingAdvertising: 18000,
    otherOperatingExpenses: 24000,
    addBackVehicle: 0,
    addBackPhoneInternet: 2400,
    addBackHealthInsurance: 9600,
    addBackTravelEntertainment: 3600,
    addBackOtherPersonal: 0,
    addBackNonRecurring: 12000,
    hasDocumentedSOPs: 'fully',
    onlineRating: 4.8,
    reviewCount: 124,
    ownerRole: 'executive',
    firstName: 'Karen',
    lastName: 'Holloway',
    email: 'karen@summitpetresort.com',
    phone: '5125550612',
    businessName: 'Summit Pet Resort',
    city: 'Austin',
    state: 'TX',
    zip: '78741',
  },
  'staffed-in-home': {
    businessType: 'staffed-in-home',
    yearsInBusiness: 7,
    fullTimeEmployees: 4,
    partTimeEmployees: 3,
    contractors: 0,
    hasPhysicalLocation: false,
    annualRevenue: 285000,
    revenueTrend: 'growing-slightly',
    recurringRevenuePercent: 72,
    hasMembershipsOrContracts: true,
    directLaborCosts: 98000,
    directSupplies: 2800,
    otherDirectCosts: 3600,
    ownerPay: 54000,
    rentFacilityCosts: 0,
    businessInsurance: 3800,
    softwareTools: 1800,
    marketingAdvertising: 4200,
    otherOperatingExpenses: 2800,
    addBackVehicle: 4200,
    addBackPhoneInternet: 1200,
    addBackHealthInsurance: 0,
    addBackTravelEntertainment: 0,
    addBackOtherPersonal: 0,
    addBackNonRecurring: 0,
    hasDocumentedSOPs: 'partially',
    onlineRating: 4.8,
    reviewCount: 67,
    ownerRole: 'manager',
    firstName: 'Jennifer',
    lastName: 'Okafor',
    email: 'jennifer@austinpackwalking.com',
    phone: '5125550143',
    businessName: 'Austin Pack Dog Walking',
    city: 'Austin',
    state: 'TX',
    zip: '78745',
  },
  'grooming-shop': {
    businessType: 'grooming-shop',
    yearsInBusiness: 8,
    fullTimeEmployees: 2,
    partTimeEmployees: 1,
    contractors: 0,
    hasPhysicalLocation: true,
    facilityType: 'revenue-generating',
    annualRevenue: 320000,
    revenueTrend: 'growing-slightly',
    recurringRevenuePercent: 60,
    hasMembershipsOrContracts: true,
    directLaborCosts: 95000,
    directSupplies: 22000,
    otherDirectCosts: 4800,
    ownerPay: 58000,
    rentFacilityCosts: 28800,
    businessInsurance: 4800,
    softwareTools: 1800,
    marketingAdvertising: 4800,
    otherOperatingExpenses: 3600,
    addBackVehicle: 0,
    addBackPhoneInternet: 1200,
    addBackHealthInsurance: 7200,
    addBackTravelEntertainment: 0,
    addBackOtherPersonal: 0,
    addBackNonRecurring: 8000,
    hasDocumentedSOPs: 'partially',
    onlineRating: 4.9,
    reviewCount: 94,
    ownerRole: 'manager',
    firstName: 'Priya',
    lastName: 'Nair',
    email: 'priya@shaggycogrooming.com',
    phone: '5125550287',
    businessName: 'Shaggy & Co. Grooming',
    city: 'Austin',
    state: 'TX',
    zip: '78704',
  },
  'dog-training': {
    businessType: 'dog-training',
    yearsInBusiness: 6,
    fullTimeEmployees: 0,
    partTimeEmployees: 2,
    contractors: 0,
    hasPhysicalLocation: false,
    annualRevenue: 182000,
    revenueTrend: 'growing-slightly',
    recurringRevenuePercent: 55,
    hasMembershipsOrContracts: true,
    directLaborCosts: 44000,
    directSupplies: 4800,
    otherDirectCosts: 2400,
    ownerPay: 52000,
    rentFacilityCosts: 9600,
    businessInsurance: 2400,
    softwareTools: 1200,
    marketingAdvertising: 3600,
    otherOperatingExpenses: 2400,
    addBackVehicle: 3600,
    addBackPhoneInternet: 600,
    addBackHealthInsurance: 0,
    addBackTravelEntertainment: 0,
    addBackOtherPersonal: 0,
    addBackNonRecurring: 3600,
    hasDocumentedSOPs: 'partially',
    onlineRating: 4.8,
    reviewCount: 52,
    ownerRole: 'manager',
    firstName: 'Marcus',
    lastName: 'Chen',
    email: 'marcus@positivepawstraining.com',
    phone: '5125550394',
    businessName: 'Positive Paws Training',
    city: 'Austin',
    state: 'TX',
    zip: '78731',
  },
  combination: {
    businessType: 'combination',
    yearsInBusiness: 9,
    fullTimeEmployees: 6,
    partTimeEmployees: 3,
    contractors: 0,
    hasPhysicalLocation: true,
    facilityType: 'revenue-generating',
    annualRevenue: 620000,
    revenueTrend: 'growing-slightly',
    recurringRevenuePercent: 50,
    hasMembershipsOrContracts: true,
    directLaborCosts: 210000,
    directSupplies: 24000,
    otherDirectCosts: 8000,
    ownerPay: 65000,
    rentFacilityCosts: 36000,
    businessInsurance: 9600,
    softwareTools: 4800,
    marketingAdvertising: 12000,
    otherOperatingExpenses: 14600,
    addBackVehicle: 0,
    addBackPhoneInternet: 1800,
    addBackHealthInsurance: 9600,
    addBackTravelEntertainment: 2400,
    addBackOtherPersonal: 0,
    addBackNonRecurring: 7200,
    hasDocumentedSOPs: 'partially',
    onlineRating: 4.6,
    reviewCount: 72,
    ownerRole: 'manager',
    firstName: 'Melissa',
    lastName: 'Torres',
    email: 'melissa@allpawspetco.com',
    phone: '5125550748',
    businessName: 'All Paws Pet Co.',
    city: 'Austin',
    state: 'TX',
    zip: '78756',
  },
  solopreneur: {
    businessType: 'solopreneur',
    yearsInBusiness: 5,
    fullTimeEmployees: 0,
    partTimeEmployees: 0,
    contractors: 0,
    hasPhysicalLocation: false,
    annualRevenue: 82000,
    revenueTrend: 'growing-slightly',
    recurringRevenuePercent: 75,
    hasMembershipsOrContracts: false,
    directLaborCosts: 0,
    directSupplies: 1800,
    otherDirectCosts: 1200,
    ownerPay: 52000,
    rentFacilityCosts: 0,
    businessInsurance: 1200,
    softwareTools: 600,
    marketingAdvertising: 1500,
    otherOperatingExpenses: 900,
    addBackVehicle: 3600,
    addBackPhoneInternet: 600,
    addBackHealthInsurance: 0,
    addBackTravelEntertainment: 0,
    addBackOtherPersonal: 0,
    addBackNonRecurring: 0,
    hasDocumentedSOPs: 'none',
    onlineRating: 4.9,
    reviewCount: 41,
    ownerRole: 'operator',
    firstName: 'Marcus',
    lastName: 'Webb',
    email: 'marcus@pawsandgo.com',
    phone: '5125559876',
    businessName: 'Paws & Go Pet Services',
    city: 'Austin',
    state: 'TX',
    zip: '78704',
  },
}

function buildDemoData(scenario) {
  const answers = DEMO_SCENARIOS[scenario] ?? DEMO_SCENARIOS['boarding-daycare']
  const businessTypeData = BUSINESS_TYPES[answers.businessType]
  const resolvedMetric = resolveMetric(businessTypeData, answers)
  const valuationResult = calculateValuation(answers, businessTypeData, resolvedMetric)
  const scores = calculateScores(answers, valuationResult)
  const tips = getImprovementTips(scores, answers, businessTypeData)
  const roadmap = generateRoadmap(scores, answers, businessTypeData)
  return { answers, valuationResult, scores, tips, roadmap }
}

const fmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export default function ResultsPage() {
  const router = useRouter()
  const [data, setData] = useState(null)

  useEffect(() => {
    const demoParam = new URLSearchParams(window.location.search).get('demo')
    if (demoParam) {
      const scenario = demoParam === 'true' ? 'boarding-daycare' : demoParam
      setData(buildDemoData(scenario))
      return
    }
    const raw = sessionStorage.getItem('petbiz_results')
    if (!raw) {
      router.replace('/valuation')
      return
    }
    try {
      setData(JSON.parse(raw))
    } catch {
      router.replace('/valuation')
    }
  }, [router])

  if (!data) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-400 font-body">Loading your results…</p>
      </main>
    )
  }

  const { answers, valuationResult, scores, tips, roadmap } = data
  const businessTypeData = BUSINESS_TYPES[answers.businessType]

  return (
    <main className="min-h-screen bg-white py-8 px-4 print:py-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Image
            src="/brand/PBU logo revised (1).png"
            alt="PetBiz University"
            width={160}
            height={60}
            className="object-contain"
          />
          <button
            onClick={() => window.print()}
            className="text-sm text-gray-500 hover:text-secondary border border-gray-300 rounded-lg px-4 py-2 transition-colors print:hidden"
          >
            Save as PDF
          </button>
        </div>

        {/* Greeting */}
        <p className="font-accent text-2xl text-teal mb-1">
          Hello, {answers.firstName}!
        </p>
        <p className="text-gray-500 text-sm mb-8">
          Here is your personalized valuation report for{' '}
          <span className="font-bold text-secondary">{answers.businessName}</span>.
          All figures are based on the last 12 months of data you provided.
          A full valuation would incorporate 3 years of financials and verified tax returns.
        </p>

        {/* Answer summary */}
        <AnswerSummary answers={answers} />

        {/* Valuation range */}
        <ResultsCard
          valuationResult={valuationResult}
          businessTypeData={businessTypeData}
          businessType={answers.businessType}
        />

        {/* Add-back breakdown */}
        {valuationResult.addBackBreakdown?.length > 0 && (
          <div className="mb-8">
            <h3 className="font-heading font-bold text-xl text-secondary mb-3">
              Your Add-Back Breakdown
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Add-backs are personal or one-time expenses that get added back to your net
              income to show a buyer the true earning power of the business.
            </p>
            <div className="bg-brand-gray rounded-xl p-4 space-y-2">
              {valuationResult.addBackBreakdown.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.label}</span>
                  <span className="font-bold text-secondary">{fmt.format(item.amount)}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm border-t border-gray-300 pt-2 mt-2">
                <span className="font-bold text-secondary">Total Add-Backs</span>
                <span className="font-bold text-secondary">{fmt.format(valuationResult.totalAddBacks)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Scorecard */}
        <ScoreCard scores={scores} />

        {/* Solo path fork replaces standard tips/roadmap for solopreneur */}
        {answers.businessType === 'solopreneur' ? (
          <SoloBizPathFork />
        ) : (
          <>
            <ImprovementTips tips={tips} />
            {roadmap && <ImprovementRoadmap roadmap={roadmap} />}
          </>
        )}

        {/* CTA */}
        <div className="bg-primary rounded-xl p-6 mb-8 text-center print:hidden">
          <p className="font-accent text-3xl text-secondary mb-2">You've seen the numbers. Now let's move them.</p>
          <p className="text-sm text-black/70 mb-4">
            PetBiz Connect is a community built for pet business owners serious about growing a
            business worth owning — and worth selling. Join the waitlist and be first in when we launch.
          </p>
          <a
            href="https://www.petbizuniversity.com/home"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary text-white font-heading font-bold py-3 px-8 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Learn More About PetBiz Connect
          </a>
        </div>

        <Disclaimer />
      </div>
    </main>
  )
}
