import StepForm from '@/components/StepForm'

export const metadata = {
  title: 'Get Your Free Pet Business Valuation | PetBiz University',
  description: 'Answer 26 questions and get an instant estimate of what your pet business is worth.',
}

export default function ValuationPage() {
  return (
    <main className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <StepForm />
      </div>
    </main>
  )
}
