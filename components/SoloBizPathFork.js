'use client'

import { useState } from 'react'

const PATHS = {
  solo: {
    key: 'solo',
    label: 'Sell as a Solo Business',
    tagline: 'Maximize the value of what you\'ve built and transition your client list to a new owner who will carry it forward.',
    outcomeLabel: 'What this exit looks like',
    outcome: 'A flat fee or earnout paid by a buyer who takes over your client relationships with your help. Deal size is typically 3–6 months of net revenue. No SBA loan required — the deal is seller-financed or structured as a revenue share.',
    tips: [
      {
        title: 'Document Your Client List Like an Asset',
        body: 'Create a spreadsheet with every active client: name, contact info, pets, service history, average monthly spend, how long they\'ve been with you, and any notes a new owner would need. This is what you\'re selling — treat it accordingly.',
      },
      {
        title: 'Separate Business and Personal Finances',
        body: 'If income and expenses run through personal accounts, open a dedicated business checking account now. A buyer needs to verify your numbers, and commingled finances are a major red flag in due diligence. Two years of clean bank statements is the standard.',
      },
      {
        title: 'Convert One-Off Clients to Recurring Schedules',
        body: 'Clients on committed weekly or bi-weekly schedules are worth more than occasional bookers. Reach out to your best clients and offer a small discount in exchange for a recurring commitment. Predictable revenue reduces buyer risk — and supports a higher asking price.',
      },
      {
        title: 'Build Your Online Reputation Now',
        body: 'Ask your top 10 clients for a Google review this month. A buyer will check your online presence before making any offer. A 4.8+ rating with 30 or more reviews signals a trusted, established business — not just a person with a phone number.',
      },
      {
        title: 'Design Your Transition Plan Before You Need It',
        body: 'Think through how you\'d introduce a buyer to each client. A warm handoff — where you personally introduce them and co-service for 2–4 weeks — is the most powerful thing you can offer. It directly reduces buyer risk and is the difference between a reluctant client list and one that actually transfers.',
      },
    ],
    roadmap: [
      {
        phase: 'This Week',
        color: 'bg-teal',
        textColor: 'text-white',
        items: [
          { category: 'PREPARATION', action: 'Export your full client list with names, contact info, service history, and average monthly revenue per client.' },
          { category: 'FINANCES', action: 'Open a dedicated business checking account if you don\'t already have one. All income and expenses run through it from here forward.' },
        ],
      },
      {
        phase: '30–90 Days',
        color: 'bg-primary',
        textColor: 'text-secondary',
        items: [
          { category: 'REVENUE', action: 'Convert your top 5–10 clients to a recurring weekly or bi-weekly committed schedule. A small discount for a signed agreement is a fair trade.' },
          { category: 'REPUTATION', action: 'Collect 10 or more Google reviews from satisfied clients. Text them directly — most people are happy to help if you ask personally.' },
        ],
      },
      {
        phase: '3–6 Months',
        color: 'bg-coral',
        textColor: 'text-white',
        items: [
          { category: 'DOCUMENTATION', action: 'Gather 2 years of income documentation: bank statements, invoices, and tax returns. Organize them so a buyer or their accountant can verify your numbers quickly.' },
          { category: 'POSITIONING', action: 'Write a one-page business overview: what the business is, who your clients are, what your revenue looks like, and what a transition would involve. This is your sales document.' },
          { category: 'PRICING', action: 'Define your asking price. For a solo business, 3–6 months of annual net revenue is the typical range. Factor in your recurring client base — the stickier your clients, the higher end of that range you can justify.' },
        ],
      },
      {
        phase: '6–12 Months',
        color: 'bg-secondary',
        textColor: 'text-white',
        items: [
          { category: 'EXIT', action: 'Begin quiet outreach through pet professional networks, local Facebook groups, or a business broker familiar with service businesses. The right buyer is often a current employee, a dog trainer looking to expand, or a new entrant to the industry.' },
          { category: 'TRANSITION', action: 'Prepare for a 2–4 week paid transition period. You will personally introduce the buyer to each client, co-service alongside them, and vouch for the handoff. This is the single biggest lever on buyer confidence.' },
        ],
      },
    ],
  },

  team: {
    key: 'team',
    label: 'Grow Into a Team Business',
    tagline: 'Hire your first employee, remove yourself from service delivery, and unlock a traditional business sale with SBA financing and 2x–3x SDE multiples.',
    outcomeLabel: 'What this exit looks like',
    outcome: 'A traditional business sale at 2x–3x SDE, financed by an SBA 7(a) loan. Your buyer is an individual operator or second-location acquirer. The business runs without you before you sell — that\'s the prerequisite. Timeline to reach this outcome: 18–36 months of focused execution.',
    tips: [
      {
        title: 'Document Your Service Standards Before You Hire',
        body: 'Write down exactly how you do a dog walk or pet sit visit. What do you check? How do you communicate with clients after each visit? What happens if a dog is sick or refuses to eat? Your process is your brand. A new hire should be able to deliver the same experience you do — but only if you\'ve written it down first.',
      },
      {
        title: 'Get Staffed Business Insurance Before Day One',
        body: 'A solo pet sitter policy does not cover employees or contractors working on your behalf. Call your insurance provider before your first hire and upgrade your coverage. This is not optional — one incident with an uninsured staff member can end the business.',
      },
      {
        title: 'Hire Your First Walker or Sitter',
        body: 'Start with one part-time contractor or W-2 employee. Shadow them on their first visits, give real-time feedback, and build a quality feedback loop. This is the hardest step in the entire process — the business you build from here is entirely different from the one you have today.',
      },
      {
        title: 'Move to Team-Ready Software',
        body: 'Apps like Time To Pet, Leashtime, or Precise Petcare are built for multi-staff operations. They handle scheduling, GPS tracking, client communication, and invoicing at scale. Set this up before you hire — not after. Migrating a live team to new software is painful.',
      },
      {
        title: 'Remove Yourself From Service Delivery Systematically',
        body: 'Start by handing off your lowest-tenure clients to your first hire. As you add staff, hand off the next tier. Keep your highest-value, longest-tenured clients until last — then transition those too. Your 12-month goal is zero personal service delivery. A buyer cannot value a business that depends on you being there.',
      },
    ],
    roadmap: [
      {
        phase: 'This Week',
        color: 'bg-teal',
        textColor: 'text-white',
        items: [
          { category: 'HIRING', action: 'Write a job description for a part-time dog walker or pet sitter. Post it on Indeed, local Facebook groups, and your existing client network. Your clients often know great candidates.' },
          { category: 'INSURANCE', action: 'Call your insurance provider and ask specifically about coverage for contractors and employees performing services on your behalf. Get a quote for staffed business coverage.' },
        ],
      },
      {
        phase: '30–90 Days',
        color: 'bg-primary',
        textColor: 'text-secondary',
        items: [
          { category: 'OPERATIONS', action: 'Make your first hire. Document your top 5 service protocols in writing before their first day: visit checklist, client communication standard, incident procedure, feeding and medication protocol, key and access policy.' },
          { category: 'SYSTEMS', action: 'Migrate to team-ready booking software. Set up client profiles, recurring schedules, and staff assignments. The system should run the schedule — not your brain.' },
        ],
      },
      {
        phase: '3–6 Months',
        color: 'bg-coral',
        textColor: 'text-white',
        items: [
          { category: 'DELEGATION', action: 'Hand off 30–50% of your service delivery to staff. Track client retention through the transition — this data will matter to a future buyer.' },
          { category: 'BRAND', action: 'Update your website, Google Business Profile, and social media to reflect the team — not just you. A buyer needs to see a business, not a personal brand.' },
          { category: 'FINANCES', action: 'Transition all client billing and communication to the business. Your personal phone number and Venmo should not be how clients pay.' },
        ],
      },
      {
        phase: '12–18 Months',
        color: 'bg-secondary',
        textColor: 'text-white',
        items: [
          { category: 'OWNER INDEPENDENCE', action: 'Remove yourself from service delivery entirely. If you take a two-week vacation and the business runs normally, you\'re ready to be valued as a staffed operation.' },
          { category: 'RE-VALUATION', action: 'At this point, you are no longer a solo dog walker — you are a staffed in-home dog walking and pet sitting company. Your applicable multiple has moved from 0.5x–1.5x SDE to 2x–3x SDE. Run a new valuation to see your updated number.' },
          { category: 'EXIT', action: 'Begin preparing for a traditional sale. Your buyer can now use SBA financing, which dramatically expands your buyer pool and supports a higher price. Engage a business broker familiar with service businesses or begin quiet outreach to qualified buyers.' },
        ],
      },
    ],
  },
}

export default function SoloBizPathFork() {
  const [selected, setSelected] = useState(null)

  const activePath = selected ? PATHS[selected] : null

  return (
    <div className="mb-8">
      <h3 className="font-heading font-bold text-xl text-secondary mb-2">
        Your Path Forward
      </h3>
      <p className="text-sm text-gray-500 mb-6">
        Solo pet service businesses have two very different exit strategies — and the right
        improvements depend entirely on which path you choose. Select the one that fits where
        you want to go.
      </p>

      {/* Path selector cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {Object.values(PATHS).map((path) => {
          const isSelected = selected === path.key
          return (
            <button
              key={path.key}
              onClick={() => setSelected(isSelected ? null : path.key)}
              className={`text-left rounded-xl p-5 border-2 transition-all duration-200 ${
                isSelected
                  ? path.key === 'solo'
                    ? 'border-teal bg-teal/10'
                    : 'border-primary bg-primary/20'
                  : 'border-gray-200 bg-brand-gray hover:border-gray-400'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className={`font-heading font-bold text-base mb-2 ${isSelected ? 'text-secondary' : 'text-secondary'}`}>
                  {path.label}
                </p>
                <span className={`text-xs mt-0.5 font-bold uppercase tracking-wide shrink-0 ${
                  isSelected
                    ? path.key === 'solo' ? 'text-teal' : 'text-black'
                    : 'text-gray-400'
                }`}>
                  {isSelected ? '▲ Selected' : '▼ Select'}
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{path.tagline}</p>
            </button>
          )
        })}
      </div>

      {/* Expanded path content */}
      {activePath && (
        <div className="space-y-8">

          {/* Outcome summary */}
          <div className={`rounded-xl p-4 border ${
            activePath.key === 'solo'
              ? 'bg-teal/5 border-teal/30'
              : 'bg-primary/10 border-primary/40'
          }`}>
            <p className={`text-xs font-heading font-bold uppercase tracking-wide mb-1 ${
              activePath.key === 'solo' ? 'text-teal' : 'text-black'
            }`}>
              {activePath.outcomeLabel}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">{activePath.outcome}</p>
          </div>

          {/* Improvement tips */}
          <div>
            <h4 className="font-heading font-bold text-lg text-secondary mb-4">
              How to Improve Your Position
            </h4>
            <div className="space-y-3">
              {activePath.tips.map((tip, i) => (
                <div key={i} className="bg-brand-gray rounded-xl p-4">
                  <p className="font-heading font-bold text-sm text-secondary mb-1">{tip.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{tip.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action roadmap */}
          <div>
            <h4 className="font-heading font-bold text-lg text-secondary mb-2">Your Action Plan</h4>
            <p className="text-sm text-gray-500 mb-4">
              Research from the <strong>Exit Planning Institute</strong> shows it typically takes
              3–5 years to fully prepare a business for a maximum-value exit. Every improvement
              below compounds toward your number.
            </p>
            <div className="space-y-4">
              {activePath.roadmap.map((phase, i) => (
                <div key={i}>
                  <div className={`${phase.color} rounded-t-xl px-4 py-2`}>
                    <p className={`font-heading font-bold text-sm ${phase.textColor}`}>
                      {phase.phase}
                    </p>
                  </div>
                  <div className="border border-t-0 border-gray-200 rounded-b-xl divide-y divide-gray-100">
                    {phase.items.map((item, j) => (
                      <div key={j} className="px-4 py-3">
                        <p className="text-xs font-heading font-bold text-gray-400 uppercase tracking-wide mb-1">
                          {item.category}
                        </p>
                        <p className="text-sm text-secondary leading-relaxed font-medium">{item.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  )
}
