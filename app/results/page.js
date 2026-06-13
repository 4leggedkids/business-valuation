'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import ResultsCard from '@/components/ResultsCard'
import ScoreCard from '@/components/ScoreCard'
import ImprovementTips from '@/components/ImprovementTips'
import ImprovementRoadmap from '@/components/ImprovementRoadmap'
import Disclaimer from '@/components/Disclaimer'
import { BUSINESS_TYPES } from '@/lib/businessTypes'

const fmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export default function ResultsPage() {
  const router = useRouter()
  const [data, setData] = useState(null)

  useEffect(() => {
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

        {/* Improvement tips */}
        <ImprovementTips tips={tips} />

        {/* Action roadmap */}
        {roadmap && <ImprovementRoadmap roadmap={roadmap} />}

        {/* CTA */}
        <div className="bg-primary rounded-xl p-6 mb-8 text-center print:hidden">
          <p className="font-accent text-3xl text-secondary mb-2">Ready to maximize your exit?</p>
          <p className="text-sm text-black/70 mb-4">
            Book a free strategy session with Janie to build a plan that improves your multiple
            before you go to market.
          </p>
          <a
            href={process.env.NEXT_PUBLIC_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary text-white font-heading font-bold py-3 px-8 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Book Your Free Strategy Call
          </a>
        </div>

        <Disclaimer />
      </div>
    </main>
  )
}
