import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Free Pet Business Valuation Tool | PetBiz University',
  description: 'Find out what your pet business is worth. Get a free, personalized valuation estimate based on your financials, business type, and growth factors — in under 10 minutes.',
}

const BUSINESS_TYPE_CARDS = [
  { icon: '🐾', label: 'Dog Walking & Pet Sitting' },
  { icon: '✂️', label: 'Dog Grooming' },
  { icon: '🏠', label: 'Boarding & Daycare' },
  { icon: '🎓', label: 'Dog Training' },
  { icon: '🛍️', label: 'Pet Retail' },
  { icon: '⭐', label: 'Multi-Service' },
]

const HOW_IT_WORKS = [
  { number: '1', label: 'Answer 26 questions about your business, revenue, and expenses' },
  { number: '2', label: 'Enter your contact info to receive your personalized report' },
  { number: '3', label: 'See your SDE or EBITDA, valuation range, and improvement tips' },
]

const WHAT_YOU_GET = [
  { title: 'SDE or EBITDA Estimate', desc: 'The earnings metric buyers actually use — calculated from your real numbers.' },
  { title: 'Valuation Range', desc: 'Low, likely, and high estimates based on 2025 pet industry transaction data.' },
  { title: 'Add-Back Breakdown', desc: 'See exactly which personal expenses boost your value and how to document them.' },
  { title: 'Business Scorecard', desc: '5-category score across Revenue Quality, Profitability, Transferability, Operations, and Market Presence.' },
  { title: 'Improvement Roadmap', desc: 'Specific, ranked actions you can take to increase your multiple before going to market.' },
  { title: 'Industry Context', desc: 'Understand how your business compares to current pet industry sale multiples.' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Nav */}
      <nav className="border-b border-gray-100 px-4 py-4">
        <div className="max-w-4xl mx-auto flex justify-center">
          <Image
            src="/brand/PBU logo revised (1).png"
            alt="PetBiz University"
            width={300}
            height={112}
            className="object-contain"
          />
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-primary px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="font-accent text-2xl text-black/60 mb-2">Free Tool for Pet Business Owners</p>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-secondary mb-4 leading-tight">
            What Is Your Pet Business Worth?
          </h1>
          <p className="text-black/70 text-lg mb-8 max-w-xl mx-auto">
            Get a personalized valuation estimate in under 10 minutes — no accountant required.
            Understand your SDE or EBITDA, your multiple range, and exactly what to fix before you sell.
          </p>
          <Link
            href="/valuation"
            className="inline-block bg-secondary text-white font-heading font-bold text-lg py-4 px-10 rounded-xl hover:bg-gray-800 transition-colors shadow-lg"
          >
            Get Your Free Valuation →
          </Link>
          <p className="text-xs text-black/50 mt-3">Takes about 8–10 minutes · No cost · No obligation</p>
        </div>
      </section>

      {/* Business types */}
      <section className="px-4 py-14 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading font-bold text-2xl text-secondary mb-2">
            Built for Every Type of Pet Business
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            From solo dog walkers to seven-figure boarding facilities — the tool adapts to your model.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {BUSINESS_TYPE_CARDS.map(({ icon, label }) => (
              <div key={label} className="bg-brand-gray rounded-xl p-4 text-center">
                <span className="text-3xl block mb-2">{icon}</span>
                <span className="text-sm font-heading font-bold text-secondary">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-14 bg-brand-gray">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading font-bold text-2xl text-secondary text-center mb-8">
            How It Works
          </h2>
          <div className="space-y-4">
            {HOW_IT_WORKS.map(({ number, label }) => (
              <div key={number} className="flex items-start gap-4 bg-white rounded-xl p-5">
                <span className="bg-primary font-heading font-bold text-secondary text-lg w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                  {number}
                </span>
                <p className="text-gray-600 text-sm pt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you'll receive */}
      <section className="px-4 py-14 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading font-bold text-2xl text-secondary mb-8">
            What You'll Receive
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {WHAT_YOU_GET.map(({ title, desc }) => (
              <div key={title} className="bg-brand-gray rounded-xl p-5">
                <p className="font-heading font-bold text-secondary mb-1">{title}</p>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-16 bg-secondary text-center">
        <div className="max-w-xl mx-auto">
          <p className="font-accent text-3xl text-primary mb-3">Your exit starts today.</p>
          <p className="text-white/70 text-sm mb-8">
            Most pet business owners have no idea what their business is worth until it's time to sell.
            Get ahead of it now.
          </p>
          <Link
            href="/valuation"
            className="inline-block bg-primary text-black font-heading font-bold text-lg py-4 px-10 rounded-xl hover:bg-yellow-400 transition-colors"
          >
            Start Your Free Valuation →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-6 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} PetBiz University · value.petbizu.com ·{' '}
          <a href="https://petbizu.com" className="hover:underline">petbizu.com</a>
        </p>
      </footer>

    </main>
  )
}
