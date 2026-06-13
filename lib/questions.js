// Question definitions for the 7-step pet business valuation form.
// All answers are collected into a single `answers` object keyed by question id.

export const STEPS = [
  {
    id: 'business-profile',
    title: 'Tell Us About Your Business',
    subtitle: 'This helps us apply the right valuation benchmarks for your specific type of pet business.',
    questions: [
      {
        id: 'businessType',
        label: 'What type of pet business do you operate?',
        type: 'select',
        options: [
          { value: 'solopreneur', label: 'Solo Dog Walker / Pet Sitter', description: 'Owner-operated, no staff' },
          { value: 'staffed-in-home', label: 'Staffed In-Home Dog Walking / Pet Sitting', description: 'Team-based, home territory model' },
          { value: 'grooming-shop', label: 'Dog Grooming — Shop', description: 'Brick-and-mortar grooming salon' },
          { value: 'grooming-mobile', label: 'Dog Grooming — Mobile', description: 'Van or trailer-based mobile grooming' },
          { value: 'dog-training', label: 'Dog Training', description: 'Private lessons, group classes, board & train' },
          { value: 'boarding-daycare', label: 'Dog Boarding & Daycare', description: 'Facility-based boarding, daycare, or both' },
          { value: 'pet-retail', label: 'Pet Retail', description: 'Pet supply store, boutique, or online retail' },
          { value: 'combination', label: 'Combination / Multi-Service', description: 'Multiple service types under one brand' },
        ],
      },
      {
        id: 'yearsInBusiness',
        label: 'How many years has your business been operating?',
        type: 'number',
        prefix: null,
        placeholder: 'e.g., 5',
      },
      {
        id: 'employees',
        label: 'How many people work in your business?',
        helpText: 'Enter 0 if none for any category.',
        type: 'multi-number',
        fields: [
          { id: 'fullTimeEmployees', label: 'Full-Time Employees', prefix: null, placeholder: '0' },
          { id: 'partTimeEmployees', label: 'Part-Time Employees', prefix: null, placeholder: '0' },
          { id: 'contractors', label: 'Independent Contractors', prefix: null, placeholder: '0' },
        ],
      },
      {
        id: 'hasPhysicalLocation',
        label: 'Do you operate from a physical location?',
        helpText: 'Any dedicated space outside your home — an office, salon, facility, or storefront.',
        type: 'boolean',
      },
      {
        id: 'facilityType',
        label: 'What is your physical space primarily used for?',
        helpText: 'This helps us apply the right valuation benchmark for your facility.',
        type: 'radio',
        dependsOn: { questionId: 'hasPhysicalLocation', value: true },
        options: [
          {
            value: 'admin-only',
            label: 'Office or administrative space only',
            description: 'Used for management, scheduling, and back-office work — not a customer-facing or revenue-generating location.',
          },
          {
            value: 'revenue-generating',
            label: 'Revenue-generating facility',
            description: 'A grooming salon, training space, boarding or daycare facility, retail floor, or any location where services are delivered or products are sold to clients.',
          },
        ],
      },
    ],
  },

  {
    id: 'revenue',
    title: 'Your Revenue',
    subtitle: "Use your last 12 months of actual revenue. If your books aren't finalized, use your best estimate.",
    questions: [
      {
        id: 'annualRevenue',
        label: 'What was your total gross revenue for the last 12 months?',
        helpText: 'Total money collected before any expenses. Include all service income, retail sales, and tips.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'revenueTrend',
        label: 'How has your revenue trended over the last 2 years?',
        type: 'radio',
        options: [
          { value: 'growing-fast', label: 'Growing 10% or more per year' },
          { value: 'growing-slightly', label: 'Growing slightly (under 10%)' },
          { value: 'flat', label: 'Flat — roughly the same each year' },
          { value: 'declining', label: 'Declining' },
        ],
      },
      {
        id: 'recurringRevenuePercent',
        label: 'What percentage of your revenue comes from recurring clients?',
        helpText: 'Clients who book regularly — weekly, monthly, or on a set schedule. Estimate is fine.',
        type: 'number',
        prefix: '%',
      },
      {
        id: 'hasMembershipsOrContracts',
        label: 'Do you offer memberships, service packages, subscriptions, or service contracts?',
        helpText: 'Any recurring revenue model where clients commit in advance.',
        type: 'boolean',
      },
    ],
  },

  {
    id: 'cogs',
    title: 'Cost of Delivering Your Services',
    subtitle: 'These are your direct costs — what it costs you to deliver each service. Do NOT include your own pay here.',
    subtitleVariants: {
      'boarding-daycare': 'These are your labor and operational costs — the staffing required to run your facility. Do NOT include your own pay here.',
      'pet-retail': 'These are your labor and cost-of-goods — what it costs to staff and stock your store. Do NOT include your own pay here.',
      'combination': 'These are your direct and operational labor costs — what it costs to deliver services and run your facility. Do NOT include your own pay here.',
    },
    questions: [
      {
        id: 'directLaborCosts',
        label: 'What did you pay in direct labor costs last year?',
        helpText: 'Wages and payments to employees and contractors who deliver services. Do not include your own salary or draws.',
        type: 'number',
        prefix: '$',
        hideFor: ['solopreneur'],
        variants: {
          'staffed-in-home': {
            label: 'What did you pay in direct labor costs last year?',
            helpText: 'Wages and payments to employees and contractors who walk dogs or sit with pets. Do not include your own pay, or wages for office or administrative staff — those are operating expenses.',
          },
          'grooming-shop': {
            label: 'What did you pay in direct labor costs last year?',
            helpText: 'Wages paid to the groomers or stylists who deliver grooming services to clients. Do not include your own pay, or wages for reception, admin, or management staff — those are operating expenses.',
          },
          'grooming-mobile': {
            label: 'What did you pay in direct labor costs last year?',
            helpText: 'Wages or contractor payments to the groomers who deliver grooming services. Do not include your own pay. If you are the sole groomer, enter 0 here.',
          },
          'dog-training': {
            label: 'What did you pay in direct labor costs last year?',
            helpText: 'Wages or contractor payments to the trainers who deliver training services to clients. Do not include your own pay, or wages for admin or scheduling staff — those are operating expenses.',
          },
          'boarding-daycare': {
            label: 'What did you pay in total labor costs last year?',
            helpText: 'All wages for kennel attendants, yard supervisors, and front desk or administrative staff. For boarding and daycare, all staff labor — including admin — is captured here as part of your cost structure. Do not include your own pay.',
          },
          'pet-retail': {
            label: 'What did you pay in total labor costs last year?',
            helpText: 'All wages for floor staff, counter staff, stockers, and store management. Do not include your own pay.',
          },
          'combination': {
            label: 'What did you pay in total labor and direct service costs last year?',
            helpText: 'Include both: (1) direct labor — wages for staff who personally deliver services (walkers, groomers, trainers, handlers), and (2) operational labor — wages for kennel attendants, retail floor staff, or administrative staff. Do not include your own pay. If unsure, include all employee and contractor wages except your own.',
          },
        },
      },
      {
        id: 'directSupplies',
        label: 'What did you spend on direct supplies and materials?',
        helpText: 'Grooming supplies, boarding food and bedding, training treats and equipment, retail inventory cost, etc.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'otherDirectCosts',
        label: 'Any other direct costs of delivering your services?',
        helpText: 'Credit card processing fees, platform fees (Rover, Wag), software tied directly to service delivery. Enter 0 if none.',
        type: 'number',
        prefix: '$',
      },
    ],
  },

  {
    id: 'operating-expenses',
    title: 'Your Operating Expenses',
    subtitle: 'These are the costs of running the business — separate from delivering services.',
    questions: [
      {
        id: 'ownerPay',
        label: 'What did you pay yourself last year?',
        helpText: 'Total of your salary, owner draws, and distributions. This is one of the most important numbers — it gets added back into your SDE.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'rentFacilityCosts',
        label: 'What did you pay in rent, mortgage, or facility costs?',
        helpText: 'Monthly rent or mortgage for your business location. Enter 0 if you work from home or a client\'s home.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'businessInsurance',
        label: 'What did you pay in business insurance?',
        helpText: 'General liability, workers comp, commercial auto, professional liability. Do not include personal health insurance — that\'s an add-back.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'softwareTools',
        label: 'What did you spend on business software and tools?',
        helpText: 'Scheduling software, booking platforms, payroll service, CRM, email marketing, etc.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'marketingAdvertising',
        label: 'What did you spend on marketing and advertising?',
        helpText: 'Google Ads, Facebook Ads, website, SEO, print materials, etc.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'otherOperatingExpenses',
        label: 'What are your remaining operating expenses?',
        helpText: 'Utilities, business phone plan, professional fees (accountant, attorney), bank fees, uniforms, miscellaneous. Enter 0 if already captured above.',
        type: 'number',
        prefix: '$',
      },
    ],
  },

  {
    id: 'add-backs',
    title: 'Owner Add-Backs',
    subtitle: "Add-backs are personal or one-time expenses you ran through the business. They're added back to show a buyer what the true cash flow really is. Be honest — buyers and their accountants will verify these.",
    questions: [
      {
        id: 'addBackVehicle',
        label: 'Personal vehicle expenses run through the business',
        helpText: 'Gas, insurance, payments, or mileage reimbursements for a personal vehicle expensed to the business. Enter 0 if none.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'addBackPhoneInternet',
        label: 'Personal cell phone or internet run through the business',
        helpText: 'Your personal portion of phone or home internet billed to the business. Enter 0 if none.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'addBackHealthInsurance',
        label: 'Health, dental, or life insurance paid by the business for you',
        helpText: 'Owner health/dental/vision/life insurance premiums paid by the business. Enter 0 if none.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'addBackTravelEntertainment',
        label: 'Personal travel or entertainment expensed to the business',
        helpText: 'Vacations, meals, or entertainment that were business-expensed but are personal in nature. Enter 0 if none.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'addBackOtherPersonal',
        label: 'Any other personal expenses run through the business',
        helpText: 'Subscriptions, clothing, home office not used for business, spouse or family member payroll, etc. Enter 0 if none.',
        type: 'number',
        prefix: '$',
      },
      {
        id: 'addBackNonRecurring',
        label: 'One-time or non-recurring expenses last year',
        helpText: "Major equipment purchase, legal settlement, renovation, or any expense that won't repeat. A buyer would add this back since it won't affect future cash flow. Enter 0 if none.",
        type: 'number',
        prefix: '$',
      },
    ],
  },

  {
    id: 'business-strength',
    title: 'Your Business Strength',
    subtitle: 'These factors directly impact your valuation multiple — they tell a buyer how easy the business is to run and grow without you.',
    questions: [
      {
        id: 'hasDocumentedSOPs',
        label: 'Do you have documented systems and standard operating procedures (SOPs)?',
        type: 'radio',
        options: [
          { value: 'fully', label: 'Yes — fully documented', description: 'Written processes for all key operations' },
          { value: 'partially', label: 'Partially — some things written down', description: 'Some documentation exists' },
          { value: 'none', label: 'No — mostly in my head', description: 'No formal documentation' },
        ],
      },
      {
        id: 'onlinePresence',
        label: 'What is your online reputation?',
        helpText: 'Use your Google, Facebook, or primary review platform.',
        type: 'dual-number',
        fields: [
          { id: 'onlineRating', label: 'Average Star Rating', prefix: null, placeholder: '4.8' },
          { id: 'reviewCount', label: 'Number of Reviews', prefix: null, placeholder: '47' },
        ],
      },
      {
        id: 'ownerRole',
        label: 'Which best describes your role in the business?',
        type: 'radio',
        options: [
          { value: 'operator', label: 'I personally deliver most services', description: 'The business depends on me being there' },
          { value: 'manager', label: 'I manage staff but still work in it', description: "I'm involved daily but have a team" },
          { value: 'executive', label: 'I primarily manage — staff handles delivery', description: 'I could step back and the business keeps running' },
        ],
      },
    ],
  },

  {
    id: 'contact',
    title: 'Get Your Valuation Report',
    subtitle: "Enter your details below to receive your personalized valuation report. We'll never share your information.",
    questions: [
      {
        id: 'contactInfo',
        type: 'contact',
        fields: [
          { id: 'firstName', label: 'First Name', type: 'text', placeholder: 'Jane', required: true },
          { id: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Smith', required: true },
          { id: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@mypetbusiness.com', required: true },
          { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '(555) 123-4567', required: true },
          { id: 'businessName', label: 'Business Name', type: 'text', placeholder: 'Happy Paws Pet Care', required: true },
          { id: 'city', label: 'City', type: 'text', placeholder: 'Austin', required: true },
          { id: 'state', label: 'State', type: 'text', placeholder: 'TX', required: true },
          { id: 'zip', label: 'ZIP Code', type: 'text', placeholder: '78701', required: true },
        ],
      },
    ],
  },
]

export const TOTAL_STEPS = 7
export const LAST_STEP_INDEX = STEPS.length - 1

export function getStep(index) {
  return STEPS[index]
}

// Returns a flat list of all answer keys across all steps and questions.
// For multi-number and dual-number types, includes the sub-field ids.
// For contact type, includes the sub-field ids directly.
export function getAllQuestionIds() {
  const ids = []

  for (const step of STEPS) {
    for (const question of step.questions) {
      if (question.type === 'multi-number' || question.type === 'dual-number') {
        // Sub-fields are stored individually in answers
        for (const field of question.fields) {
          ids.push(field.id)
        }
      } else if (question.type === 'contact') {
        // Contact sub-fields are stored individually in answers
        for (const field of question.fields) {
          ids.push(field.id)
        }
      } else {
        ids.push(question.id)
      }
    }
  }

  return ids
}
