'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import QuestionCard from '@/components/QuestionCard'
import { STEPS, TOTAL_STEPS } from '@/lib/questions'
import { BUSINESS_TYPES, resolveMetric } from '@/lib/businessTypes'
import { calculateValuation } from '@/lib/valuation'
import { calculateScores } from '@/lib/scoring'
import { getImprovementTips } from '@/lib/improvementTips'

// Returns a safe empty default for each question type so inputs are always controlled.
function getDefaultValue(question) {
  switch (question.type) {
    case 'number':
      return ''
    case 'boolean':
      return null
    case 'select':
      return ''
    case 'radio':
      return ''
    case 'multi-number':
    case 'dual-number': {
      const obj = {}
      for (const field of question.fields) {
        obj[field.id] = ''
      }
      return obj
    }
    case 'contact': {
      const obj = {}
      for (const field of question.fields) {
        obj[field.id] = ''
      }
      return obj
    }
    default:
      return ''
  }
}

// Checks whether a single question's current value is considered "answered".
function isQuestionAnswered(question, value) {
  if (question.type === 'boolean') {
    return value !== null && value !== undefined
  }

  if (question.type === 'multi-number' || question.type === 'dual-number') {
    // All sub-fields must be non-empty
    return question.fields.every(
      (field) => value && value[field.id] !== '' && value[field.id] !== undefined
    )
  }

  if (question.type === 'contact') {
    // Only required sub-fields must be filled
    return question.fields
      .filter((field) => field.required)
      .every(
        (field) => value && value[field.id] !== '' && value[field.id] !== undefined
      )
  }

  return value !== '' && value !== null && value !== undefined
}

export default function StepForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showError, setShowError] = useState(false)

  const step = STEPS[currentStep]
  const isLastStep = currentStep === TOTAL_STEPS - 1

  function getAnswerForQuestion(question) {
    return answers[question.id] ?? getDefaultValue(question)
  }

  function setAnswer(questionId, newValue) {
    setAnswers((prev) => ({ ...prev, [questionId]: newValue }))
    // Clear the validation error as soon as the user starts answering
    if (showError) setShowError(false)
  }

  // Validates all questions on the current step before advancing.
  function validateCurrentStep() {
    for (const question of step.questions) {
      const value = getAnswerForQuestion(question)
      if (!isQuestionAnswered(question, value)) {
        return false
      }
    }
    return true
  }

  function handleNext() {
    if (!validateCurrentStep()) {
      setShowError(true)
      return
    }
    setShowError(false)
    setCurrentStep((prev) => prev + 1)
  }

  function handleBack() {
    setShowError(false)
    setCurrentStep((prev) => prev - 1)
  }

  async function handleSubmit() {
    if (!validateCurrentStep()) {
      setShowError(true)
      return
    }

    setIsSubmitting(true)
    setShowError(false)

    try {
      const businessTypeData = BUSINESS_TYPES[answers.businessType]
      const resolvedMetric = resolveMetric(businessTypeData, answers)
      const valuationResult = calculateValuation(answers, businessTypeData, resolvedMetric)
      const scores = calculateScores(answers, valuationResult)
      const tips = getImprovementTips(scores, answers, businessTypeData)

      const payload = {
        answers,
        valuationResult,
        scores,
        tips,
      }

      // Fire-and-forget POST; don't block navigation on a network error
      try {
        await fetch('/api/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      } catch {
        // Submitting to the API is best-effort; results are stored client-side regardless
      }

      sessionStorage.setItem('petbiz_results', JSON.stringify(payload))
      router.push('/results')
    } catch (err) {
      console.error('Valuation calculation failed:', err)
      setIsSubmitting(false)
    }
  }

  const progressPercent = ((currentStep + 1) / TOTAL_STEPS) * 100

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="w-full bg-brand-gray rounded-full h-2">
          <div
            className="bg-primary rounded-full h-2 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-sm text-gray-400 mt-1 text-right">
          Step {currentStep + 1} of {TOTAL_STEPS}
        </p>
      </div>

      {/* Step header */}
      <h2 className="font-heading font-bold text-2xl text-secondary mb-2">
        {step.title}
      </h2>
      <p className="text-gray-500 text-sm mb-8">{step.subtitle}</p>

      {/* Questions */}
      <div>
        {step.questions.map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
            value={getAnswerForQuestion(question)}
            onChange={(val) => setAnswer(question.id, val)}
          />
        ))}
      </div>

      {/* Inline validation error */}
      {showError && (
        <p className="text-coral text-sm mt-2">
          Please answer all questions before continuing.
        </p>
      )}

      {/* Navigation buttons */}
      <div className="flex items-center justify-between mt-8">
        {currentStep > 0 ? (
          <button
            type="button"
            onClick={handleBack}
            className="text-gray-500 hover:text-secondary py-3 px-6 transition-colors"
          >
            Back
          </button>
        ) : (
          // Placeholder to keep Next button right-aligned on step 0
          <span />
        )}

        {isLastStep ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-primary text-black font-heading font-bold py-3 px-8 rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50"
          >
            {isSubmitting ? 'Calculating…' : 'Get My Valuation'}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="bg-primary text-black font-heading font-bold py-3 px-8 rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50"
          >
            Next
          </button>
        )}
      </div>
    </div>
  )
}
