'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import QuestionCard from '@/components/QuestionCard'
import { STEPS, TOTAL_STEPS } from '@/lib/questions'
import { BUSINESS_TYPES, resolveMetric } from '@/lib/businessTypes'
import { calculateValuation } from '@/lib/valuation'
import { calculateScores } from '@/lib/scoring'
import { getImprovementTips } from '@/lib/improvementTips'
import { generateRoadmap } from '@/lib/roadmap'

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

  // Returns true if a question's dependsOn condition is met (or it has no dependency).
  function shouldShowQuestion(question) {
    if (question.hideFor?.includes(answers.businessType)) return false
    if (!question.dependsOn) return true
    const { questionId, value } = question.dependsOn
    return answers[questionId] === value
  }

  // Validates all visible questions on the current step before advancing.
  function validateCurrentStep() {
    for (const question of step.questions) {
      if (!shouldShowQuestion(question)) continue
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
      // Flatten nested sub-field objects (multi-number, dual-number, contact)
      // so calc functions can read answers.fullTimeEmployees, answers.onlineRating, etc.
      const flatAnswers = {}
      for (const [key, val] of Object.entries(answers)) {
        if (val !== null && typeof val === 'object' && !Array.isArray(val)) {
          Object.assign(flatAnswers, val)
        } else {
          flatAnswers[key] = val
        }
      }

      const businessTypeData = BUSINESS_TYPES[flatAnswers.businessType]
      const resolvedMetric = resolveMetric(businessTypeData, flatAnswers)
      const valuationResult = calculateValuation(flatAnswers, businessTypeData, resolvedMetric)
      const scores = calculateScores(flatAnswers, valuationResult)
      const tips = getImprovementTips(scores, flatAnswers, businessTypeData)
      const roadmap = generateRoadmap(scores, flatAnswers, businessTypeData)

      const payload = {
        answers: flatAnswers,
        valuationResult,
        scores,
        tips,
        roadmap,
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
      <p className="text-gray-500 text-sm mb-8">
        {step.subtitleVariants?.[answers.businessType] ?? step.subtitle}
      </p>

      {/* Questions */}
      <div>
        {step.questions.filter(shouldShowQuestion).map((question) => {
          const resolved = answers.businessType && question.variants?.[answers.businessType]
            ? { ...question, ...question.variants[answers.businessType] }
            : question
          return (
            <QuestionCard
              key={question.id}
              question={resolved}
              value={getAnswerForQuestion(question)}
              onChange={(val) => setAnswer(question.id, val)}
            />
          )
        })}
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
