/**
 * Improvement tips engine — Pet Business Valuation Tool
 * 40 business-type-specific tips (5 per type × 8 types) plus universal
 * conditional tips for declining revenue, track record, and add-backs.
 *
 * Each tip:
 *   forTypes       — business types it applies to ([] = all types)
 *   condition      — function(answers, scores) → boolean
 *   category       — one of the 5 scorecard categories
 *   title          — short headline
 *   description    — 2-3 paragraph educational content
 *   impact         — 'High' | 'Medium' | 'Low'
 *   multipleImpact — plain-English multiple effect
 */

const CATEGORY_SCORE_KEY = {
  'Revenue Quality': 'revenueQuality',
  'Profitability': 'profitability',
  'Transferability': 'transferability',
  'Operations': 'operations',
  'Market Presence': 'marketPresence',
}
const IMPACT_ORDER = { High: 0, Medium: 1, Low: 2 }

// ─── Type Shorthand ───────────────────────────────────────────────────────────
const ALL   = []
const SOLO  = ['solopreneur']
const STAFF = ['staffed-in-home']
const GSHOP = ['grooming-shop']
const GMOB  = ['grooming-mobile']
const TRAIN = ['dog-training']
const BOARD = ['boarding-daycare']
const RETL  = ['pet-retail']
const COMBO = ['combination']

// ─── Helpers ──────────────────────────────────────────────────────────────────
const n = (v) => Number(v ?? 0)

// ─── TIP BANK ─────────────────────────────────────────────────────────────────
const TIP_BANK = [

  // ══════════════════════════════════════════════════════════════════════════════
  // 1. SOLO DOG WALKER / PET SITTER
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: SOLO,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    title: 'Build Recurring Revenue With Walk and Sit Packages',
    description: `Walk and sit packages with prepayment and auto-billing are one of the most important steps you can take to improve the quality of your revenue. A potential buyer does not want to inherit accounts receivable — they want to see that clients pay in advance and that cash flow is predictable. Offering recurring weekly or bi-weekly service schedules should come with a genuine benefit for clients — not necessarily a percentage discount, but priority scheduling, guaranteed time slots, or a rate lock that protects them from future price increases.

Equally important is having a clear, written cancellation policy that you actually enforce. Businesses that don't enforce their own policies train clients to cancel without consequence, which creates unpredictable revenue gaps. A buyer seeing strong cancellation policy enforcement alongside recurring scheduling agreements sees a business that respects its own value — and that consistency is worth more at sale.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: SOLO,
    condition: (_, scores) => (scores.profitability?.score ?? 0) < 80,
    category: 'Profitability',
    title: 'Maximize Profitability Through Route Efficiency',
    description: `Route efficiency is one of the most overlooked profitability levers for solo operators. Every unnecessary drive between clients costs you time and fuel — and both come directly out of your margin. Map your current client locations and calculate how many additional visits you could add per day by grouping appointments geographically. On a service priced at $20–30 per visit, adding even one additional visit per day translates to $5,000–$7,500 per year in additional SDE — and that SDE multiplies directly at sale.

Track your revenue per hour worked, including drive time. If you are spending two hours per day driving and four hours per day with clients, your actual revenue per working hour is much lower than it appears. Restructuring your route and client schedule can dramatically improve both your income today and your valuation number when you are ready to sell. Small operational improvements compound meaningfully over 12–24 months of consistent focus.`,
    impact: 'High',
    multipleImpact: 'Every $10K in SDE = $20K–$50K in valuation',
  },

  {
    forTypes: SOLO,
    condition: () => true,
    category: 'Transferability',
    title: 'Understand What You Are Actually Selling — And Who Will Buy It',
    description: `One of the most important things to understand as a solo operator is that when you sell your business, you are essentially selling a job to someone else. The buyer stepping into your shoes needs to perform the same services, serve the same clients, and run the same daily operations — which means the pool of qualified buyers is naturally limited. Unlike a staffed business with systems and employees, your business is unlikely to support traditional bank or SBA financing, which further narrows your buyer market significantly.

Your most realistic exit path is a strategic buyer — a larger local pet care company, a regional operator, or an established staffed business that would acquire your client list to expand their geographic territory. To maximize what you receive, ensure every client relationship is documented in a central platform with complete pet profiles, service history, access information, and emergency contacts. The cleaner and more portable your client data, the more attractive you are to a strategic acquirer who is purchasing your client base, not your personal operation.`,
    impact: 'High',
    multipleImpact: 'Determines whether a sale is possible at all',
  },

  {
    forTypes: SOLO,
    condition: (_, scores) => (scores.operations?.score ?? 0) < 85,
    category: 'Operations',
    title: 'Build a Tech-Enabled, Buyer-Ready Business',
    description: `Technology is the backbone of a sellable solo pet care business. If you are still managing your schedule, invoicing, and client communications manually — through texts, spreadsheets, or paper records — you are creating significant friction for any potential buyer and almost certainly leaving money on the table today. Professional scheduling and invoicing platforms like Time To Pet, Precise Petcare, or Pet Sitter Plus centralize everything a buyer needs: booking history, client retention rates, revenue trends, and complete service records organized in one place.

Equally important is clean, organized bookkeeping. Your profit and loss statement should be current and structured so that anyone reviewing your financials can immediately understand your revenue, your costs, and your net income. Client retention data — how long your average client has been with you, what percentage return month over month — is one of the most compelling metrics you can present to a buyer. These numbers tell the story of a loyal, stable client base that is worth paying for, and that story needs to be backed by organized, accessible data.`,
    impact: 'Medium',
    multipleImpact: 'Reduces buyer risk discount',
  },

  {
    forTypes: SOLO,
    condition: (_, scores) => (scores?.marketPresence?.score ?? 0) < 90,
    category: 'Market Presence',
    title: 'Build Your Reputation as a Local Pet Care Authority',
    description: `Your personal reputation is your most transferable asset as a solo operator, and Google reviews are the primary way potential clients — and potential buyers — evaluate that reputation. Send every client a direct link to your Google Business review page after their service each month, and make the request personal. Ask satisfied clients to include a photo of their pet in the review — photo reviews dramatically increase your profile's visibility and credibility in local search results and are far more persuasive than text-only reviews.

Beyond reviews, connect with local veterinarians, pet supply stores, trainers, and groomers as referral partners. These professional relationships not only drive new client acquisition today but represent a network of goodwill a buyer can tap into after the transition. A solo business with strong community professional ties is meaningfully more attractive to a strategic acquirer than one that operates in isolation — the professional network is part of what they are buying.`,
    impact: 'Medium',
    multipleImpact: '+0.25x at 4.5★ / 50+ reviews',
  },

  // ══════════════════════════════════════════════════════════════════════════════
  // 2. STAFFED IN-HOME DOG WALKING / PET SITTING
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: STAFF,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    title: 'Build Recurring Revenue With Organized Schedules and Memberships',
    description: `For staffed pet care companies, recurring revenue starts with getting clients onto consistent, organized schedules. Rather than accepting ad-hoc bookings, encourage your clients to commit to a set number of visits per week or specific recurring days — the same service, the same schedule, every week. This consistency benefits your clients, supports your team's route planning, and creates the predictable revenue base that buyers value most when evaluating your business.

A membership model takes this further. A monthly membership fee that provides clients with a committed number of visits plus tangible benefits — waived late reservation fees, priority booking, locked-in rates — creates predictable monthly revenue that is far more valuable to a buyer than on-demand scheduling. Pair every scheduling agreement with clear, written cancellation and late reservation policies that your team enforces without exception. Businesses that don't hold their own policies train clients to take advantage of them and signal operational looseness to any buyer reviewing your books.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: STAFF,
    condition: (_, scores) => (scores?.profitability?.score ?? 0) < 80,
    category: 'Profitability',
    title: 'Know Your Cost Per Visit and Protect Your Gross Margin',
    description: `Understanding your true cost per visit is the foundation of managing profitability in a staffed pet care company. Your cost of service — which includes employee wages, payroll taxes, and workers' compensation insurance for every team member who performs visits — should be tracked separately at the top of your profit and loss statement. This structure allows you to clearly see your gross profit before accounting for overhead, administrative costs, and owner compensation.

As a firm benchmark, your total cost of service should not exceed 50% of your total revenue. A maximum of 55% is possible but represents a tight margin that leaves very little room for overhead, unexpected expenses, or owner income. If your cost of service is above this threshold, you need to evaluate your pricing, your visits-per-shift efficiency, and your route structure before anything else. A buyer doing due diligence will calculate this ratio immediately — it is one of the first numbers that tells them whether your business is built to generate real profit or simply generate revenue.`,
    impact: 'High',
    multipleImpact: 'Every $10K in SDE = $20K–$50K in valuation',
  },

  {
    forTypes: STAFF,
    condition: () => true,
    category: 'Transferability',
    title: 'Build a Business That Belongs to Your Brand — Not Your Team Members',
    description: `Building a client-to-business model — rather than a client-to-individual-sitter model — is one of the most critical steps in making a staffed pet care business transferable. Every client relationship, every pet profile, every service record, and every communication must live in your company's platform, not in individual team members' phones or personal accounts. When a sitter leaves — and sitters do leave — the client must stay with your business because the relationship is with the brand, not the person.

Your operational platform — Time To Pet, Precise Petcare, or a comparable system — and a full-bodied marketing and automation software program like PetBizCRM should be the single source of truth for all client data. A team-based service model where any trained team member can serve any client at the same standard is the clearest signal to a buyer that your business is transferable and not dependent on specific individuals.`,
    impact: 'High',
    multipleImpact: 'Foundation of any transferable staffed business',
  },

  {
    forTypes: STAFF,
    condition: (a) => Number(a.contractors ?? 0) > 0,
    category: 'Transferability',
    title: 'Independent Contractors Are Reducing Your Valuation — Here Is Why',
    description: `Your reported use of independent contractors for service delivery is one of the most significant factors affecting your valuation. Businesses with W-2 employees are substantially more valuable than those staffed by independent contractors — and the gap can be 1.0x to 1.5x of SDE at sale. That is not a minor adjustment. On a business with $200,000 in SDE, the difference between a 2.5x employee-based multiple and a 1.5x contractor-based multiple is $200,000 in sale price.

The reason is multi-layered. In the dog walking and pet sitting industry, classifying service delivery staff as independent contractors is not legally compliant under most state labor laws — multiple states are actively pursuing enforcement actions, and established case law on this issue continues to expand. A buyer acquiring a contractor-based business inherits that legal exposure, along with unpredictable labor availability, higher operational churn, and a workforce with no enforceable standards or exclusivity. These risks are real, and sophisticated buyers and their attorneys will price every one of them into a lower offer.

Transitioning to a W-2 employee model before going to market is one of the highest-value operational investments you can make. It removes legal risk, strengthens your operational narrative, increases buyer confidence, and directly supports a higher multiple. The path requires payroll infrastructure, workers' compensation insurance, and adjusted pricing — but the return on that investment at sale is significant.`,
    impact: 'High',
    multipleImpact: 'Resolving IC risk = +1.0x to +1.5x at sale',
  },

  {
    forTypes: STAFF,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Operations',
    title: 'Build Complete SOPs Across Every Area of Your Business',
    description: `Your Standard Operating Procedures should cover every major area of the business — not just service delivery, but marketing, human resources, hiring and onboarding, client management, financial reconciliation, and emergency protocols. A complete operations manual demonstrates to a buyer that your business runs on documented systems rather than individual judgment calls — and that is the primary condition they are evaluating when deciding whether a business is worth acquiring.

Your cancellation and late reservation policies belong in writing, are communicated to every client at onboarding, and are enforced consistently without exception. These policies protect your team's income, your route efficiency, and your revenue predictability. A buyer inheriting a business with clear, well-established policies in place inherits an operation where the rules are already set — which is far more valuable than inheriting a client base accustomed to unlimited flexibility and a team that hasn't been held to standards.`,
    impact: 'Medium',
    multipleImpact: '+0.25x on your multiple',
  },

  {
    forTypes: STAFF,
    condition: (_, scores) => (scores?.marketPresence?.score ?? 0) < 90,
    category: 'Market Presence',
    title: 'Dominate Local Digital Presence — Including AI-Powered Search',
    description: `Your digital presence needs to perform in two dimensions: traditional search and AI-powered search. Standard SEO — local keywords, service area pages, structured website content about your services and team — remains important for Google organic rankings. But an increasing share of local service discovery now happens through AI tools like Google's AI Overview, ChatGPT, and Perplexity. Optimizing for these platforms — called Generative Engine Optimization (GEO) — means creating authoritative, well-structured, locally specific content that AI systems surface when potential clients search for pet care in your area.

Drive Google Business reviews actively by requesting them personally after every completed service. Ask clients to include a photo of their pet — photo reviews generate significantly more engagement and build a credible, visual profile that both new clients and prospective buyers look for when evaluating your business. A 4.5+ star profile with 50+ photo-rich reviews is a meaningful business asset that a buyer is inheriting, and it signals a loyal, satisfied client base worth acquiring.`,
    impact: 'Medium',
    multipleImpact: '+0.25x at 4.5★ / 50+ reviews',
  },

  // ══════════════════════════════════════════════════════════════════════════════
  // 3. DOG GROOMING — SHOP
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: GSHOP,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    title: 'Launch a Monthly Grooming Membership With Auto-Billing',
    description: `A monthly grooming membership is the single most impactful recurring revenue structure for a grooming shop. Rather than waiting for clients to call and schedule, a membership commits clients to a predictable grooming cadence — one full groom or a bath and brush per month — with automatic billing. This creates revenue certainty for your business and clear benefits for the client: consistent coat maintenance, priority scheduling, and a rate lock that protects them from future price increases.

Auto-billing is non-negotiable in this model. A buyer evaluating your business does not want to see accounts receivable — they want clean, predictable monthly revenue that requires no chasing. Start by offering membership to your top 20–30 most loyal clients and build from there. Track your membership retention rate monthly; high retention is one of the most compelling metrics you can present to a prospective buyer and a direct indicator of the client satisfaction driving your business.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: GSHOP,
    condition: (_, scores) => (scores.profitability?.score ?? 0) < 80,
    category: 'Profitability',
    title: 'Review Your Pricing and Track Revenue Per Grooming Hour',
    description: `Your pricing is your most direct profitability lever and one of the most commonly underutilized in the grooming industry. Review every service tier — by breed, size, coat type, and service level — and compare honestly against comparable grooming businesses in your market. Many grooming operations are meaningfully underpriced relative to the skill, time, and overhead their services require. A systematic price review and modest increase applied consistently across your service menu adds revenue without adding a single new client or hour of work.

Track your revenue per grooming hour and your average ticket per appointment. If you are spending the same time and energy on a heavily matted coat as a routine maintenance groom but charging the same rate, your margin is inconsistent and your pricing doesn't reflect the actual value you deliver. Pricing by actual service complexity, coat condition, and time required — and communicating that transparently to clients — supports both profitability and long-term client retention.`,
    impact: 'High',
    multipleImpact: 'Every $10K in SDE = $20K–$50K in valuation',
  },

  {
    forTypes: GSHOP,
    condition: () => true,
    category: 'Transferability',
    title: 'Build a Team-Based Salon — Or Understand What You Are Selling',
    description: `Reducing key-person dependency is the central transferability challenge for grooming shops. If you or your lead groomer personally handle most of the revenue-generating work, a buyer faces the real risk that clients follow the groomer when ownership changes — or that the quality drops enough that clients leave on their own. Cross-training two or more staff members to handle every service type you offer is the operational foundation of a genuinely transferable grooming business. Client loyalty must belong to the salon — not to a specific groomer who could leave at any time.

If you are the only groomer in your operation, it is important to understand directly that you are essentially selling a job. Your buyer pool narrows almost entirely to other dog groomers — and most established groomers already have their own clientele and business. A strategic sale to an existing grooming operation is possible, but you are effectively selling a client list at a modest premium rather than a business at a full multiple. The alternative path — investing two to three years in hiring and developing a team of employed groomers, transitioning yourself into a management role — is longer but positions you in an entirely different buyer market at a significantly higher valuation multiple.`,
    impact: 'High',
    multipleImpact: '+0.5x to +1.0x for team-based vs. solo model',
  },

  {
    forTypes: GSHOP,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Operations',
    title: 'Document Your Standards So the Business Runs Without You',
    description: `Your operations documentation should be thorough enough that a qualified new owner or staff member could maintain your service standards from day one. This means breed-specific handling notes, safety protocols for reactive dogs, chemical dilution ratios, equipment maintenance schedules, supplier contact lists, and your complete client onboarding process — all written down and organized in a format anyone can follow. A grooming shop is a technically complex operation involving specific skills, chemicals, and equipment, and buyers know it. Clean, complete documentation signals that quality is systemic — not personal — and removes a major risk discount from your valuation.`,
    impact: 'Medium',
    multipleImpact: '+0.25x on your multiple',
  },

  {
    forTypes: GSHOP,
    condition: (_, scores) => (scores?.marketPresence?.score ?? 0) < 90,
    category: 'Market Presence',
    title: 'Build Visual Social Proof and Drive Google Photo Reviews',
    description: `Before-and-after photos are the grooming industry's most powerful marketing asset. Post them consistently on Instagram and Facebook to showcase your technical skill, attract new clients, and build brand equity that transfers with the business. Ask clients directly at pickup if they would like to share a photo and request a Google review — and specifically ask them to include a photo of their freshly groomed dog in the review alongside their comments.

Photo reviews generate significantly more visibility and trust than text-only reviews. A 4.5+ star profile with 50+ photo-rich reviews tells any buyer that your clients are satisfied, vocal, and worth acquiring — and it tells potential new clients the same thing. This combination of visual content and authentic reviews is brand equity that costs you nothing to build and compounds permanently over time.`,
    impact: 'Medium',
    multipleImpact: '+0.25x at 4.5★ / 50+ reviews',
  },

  // ══════════════════════════════════════════════════════════════════════════════
  // 4. DOG GROOMING — MOBILE
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: GMOB,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    title: 'Build a Route-Based Recurring Appointment Model',
    description: `Route-based recurring appointment schedules are the most natural recurring revenue structure for mobile grooming. Rather than waiting for clients to call, build a book of clients who are automatically scheduled for the same day and time each month — reducing your scheduling overhead to near zero while creating predictable monthly revenue clients can plan around. Offer a genuine benefit for committing to a recurring schedule: guaranteed time-slot priority, rate protection against future price increases, or first access to new availability in their neighborhood.

Introduce auto-billing tied to each recurring schedule and a card-on-file or prepayment policy for new clients. Buyers do not want to inherit accounts receivable. A clear cancellation policy with defined notice requirements — enforced consistently — protects your revenue and your route efficiency, both of which directly affect the value of the business to any potential acquirer.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: GMOB,
    condition: (_, scores) => (scores.profitability?.score ?? 0) < 80,
    category: 'Profitability',
    title: 'Maximize Revenue Per Mile and Per Hour',
    description: `Mobile grooming profitability lives and dies on route efficiency. Every mile driven between appointments is a direct cost to your margin. Map your current client locations, calculate your revenue per hour including drive time, and identify opportunities to consolidate appointments geographically by day. A well-optimized route — where drive time between appointments is 15 minutes or less — is meaningfully more profitable than a scattered schedule, and that improvement shows up directly in your SDE.

Track fuel costs, vehicle maintenance, and equipment depreciation as defined inputs to your cost structure. These are real costs a buyer will factor into their ownership economics. Understanding them clearly — and being able to show a potential buyer that your pricing accounts for them — demonstrates financial sophistication and makes your business significantly easier to evaluate, finance, and purchase.`,
    impact: 'High',
    multipleImpact: 'Every $10K in SDE = $20K–$50K in valuation',
  },

  {
    forTypes: GMOB,
    condition: (a) => a.ownerRole !== 'executive',
    category: 'Transferability',
    title: 'Protect Your Client Relationships — They Are the Business',
    description: `Your van and equipment are the tangible assets in a mobile grooming acquisition, but your client relationships are the actual value. Ensure every client is documented in a central platform under your business name — not your personal phone contacts. A buyer should be able to access every client's full profile, service history, pet details, appointment record, and access instructions from day one without any dependence on you personally.

The same reality that applies to solo grooming shops applies to mobile: if you are the only groomer operating the business, you are essentially selling a job. To command a meaningful multiple rather than a client-list price, the path forward is adding a second van, hiring an employed groomer, and transitioning yourself from service delivery to route management. Even partial progress on that path — one additional employed groomer running a second route — significantly expands your buyer pool and your valuation range, because you are no longer selling a single-person operation.`,
    impact: 'High',
    multipleImpact: '+0.5x to +1.0x for team-based vs. solo model',
  },

  {
    forTypes: GMOB,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Operations',
    title: 'Document Your Vehicle, Equipment, and Supply Chain',
    description: `Document your equipment maintenance schedule, chemical and supply inventory process, and all supplier relationships in a format any new owner can reference immediately. A buyer acquiring a mobile grooming business needs confidence that the van is roadworthy and maintained, the equipment is in good working condition, and the supply chain is established and transferable. Include your vehicle maintenance log, equipment replacement history, and any supplier agreements or preferred pricing relationships you have developed. These details remove uncertainty from the buyer's evaluation and reduce the risk discount applied to your price.`,
    impact: 'Medium',
    multipleImpact: 'Reduces buyer risk discount',
  },

  {
    forTypes: GMOB,
    condition: (_, scores) => (scores?.marketPresence?.score ?? 0) < 90,
    category: 'Market Presence',
    title: 'Build Hyper-Local Visibility in Your Service Neighborhoods',
    description: `Nextdoor, neighborhood Facebook groups, and Google Business are the three most impactful channels for mobile groomers. Your existing clients are your most effective local advertisers — a personal review request with a direct link to your Google Business page, sent after every appointment and specifically asking for a photo of their freshly groomed dog, builds your visibility in exactly the neighborhoods where you want more clients.

Photo reviews are especially powerful for mobile groomers because they showcase your work in a specific neighborhood context, which is highly relevant for nearby pet owners searching for the same service. A strong concentration of reviews from clients in the same neighborhoods where you work also signals to buyers that your route is geographically dense and efficient — a direct indicator of profitability.`,
    impact: 'Medium',
    multipleImpact: '+0.25x at 4.5★ / 50+ reviews',
  },

  // ══════════════════════════════════════════════════════════════════════════════
  // 5. DOG TRAINING
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: TRAIN,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    title: 'Package Your Expertise — Charge for Consultations and Build Recurring Revenue',
    description: `Converting to package-only pricing is the most important revenue quality improvement a training business can make. Single-session bookings create unpredictable income, high cancellation rates, and a transactional client relationship that is difficult to value or transfer. A 4, 6, or 12-session package purchased upfront generates predictable cash flow, commits the client to the full training process — which also improves their dog's outcomes and generates more referrals — and creates a revenue base a buyer can model and value.

Charge for your initial consultations. You are not a professional visitor — your time, behavioral expertise, and assessment are valuable and should be treated as such. Structure the consultation as a paid service that delivers a clear training plan. Clients who invest in a consultation convert to packages at a much higher rate. Additionally, consider a post-program membership for training graduates: a monthly refresher session, Voxer or text access during business hours for quick behavioral questions, or a members-only group class. Clients who have completed your program have established trust and are ideal candidates for low-friction recurring revenue that converts a one-and-done relationship into an ongoing one.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: TRAIN,
    condition: (_, scores) => (scores.profitability?.score ?? 0) < 80,
    category: 'Profitability',
    title: 'Add Group Classes and Find Space Through Co-Op Partnerships',
    description: `Group classes are the most scalable revenue opportunity in the training business. A private session generates one hour of revenue at your private rate. A group class of six dogs generates $180–300 per hour — at a fraction of the emotional and physical energy of a private session. Group classes also build community around your brand, improve client outcomes through peer learning, and are a natural referral engine as clients share their progress with other dog owners.

If you do not have a physical facility to host group classes, explore co-op arrangements with a local veterinary clinic, grooming shop, boarding facility, or non-profit organization that has suitable space available at a reasonable hourly cost. Many of these businesses welcome the partnership because it brings their own client base into contact with a trusted trainer and adds value to their space. The facility cost is real but manageable, and the revenue opportunity of adding group classes to your menu is significant.`,
    impact: 'High',
    multipleImpact: 'Every $10K in SDE = $20K–$50K in valuation',
  },

  {
    forTypes: TRAIN,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Transferability',
    title: 'Document Your Curriculum — Stop Selling a Job and Start Selling a Business',
    description: `Your training curriculum is your most valuable business asset — and if it exists only in your head, it has no value to a buyer. A fully documented philosophy, methodology, progression framework, behavioral handling protocols, and client communication standards transforms your personal expertise into a transferable system that another certified trainer can deliver consistently. This documentation is the difference between a training business and a training freelancer — and buyers will not pay a business multiple for a freelancer.

The same honesty that applies to solo groomers applies in training: if you are the only trainer delivering services, you are selling a job. Your realistic exit options are to sell to a strategic buyer — another trainer or training organization that can absorb your client relationships — or to hire and develop a second certified trainer who can deliver your curriculum and has been doing so for at least 12 months before you go to market. The second path commands a significantly higher multiple because the buyer is acquiring a system and a team, not a client list dependent on one person.`,
    impact: 'High',
    multipleImpact: 'Determines whether a sale is possible at full value',
  },

  {
    forTypes: TRAIN,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Operations',
    title: 'Build Complete Operating Systems Across Every Business Function',
    description: `Your SOPs should cover every area of the business — how you market to new clients, how you onboard and assess a new dog, how you conduct and document sessions, how you handle behavioral escalations or client conflicts, how you hire and train additional trainers, and how you manage your financials. A training business with complete documentation and a deliverable curriculum is acquirable and growable by a buyer. Without that infrastructure, the value of the business leaves the building when you do.

The goal is for your operations manual to be detailed enough that a qualified trainer you hire — or a buyer who is a certified trainer themselves — could step into your business, read the manual, and deliver your standard of service without needing you present. That level of documentation is rare in the training industry and commands a meaningful premium when it exists.`,
    impact: 'Medium',
    multipleImpact: '+0.25x on your multiple',
  },

  {
    forTypes: TRAIN,
    condition: (_, scores) => (scores?.marketPresence?.score ?? 0) < 90,
    category: 'Market Presence',
    title: 'Establish Authority Through Education and Community Presence',
    description: `Educational content is the training industry's most powerful marketing tool. Short training tip videos, social posts demonstrating techniques, and content answering common behavioral questions position you as a trusted local authority — and that authority is brand equity a buyer inherits with the business. Join local pet owner Facebook groups and neighborhood communities not to solicit business but to offer genuine value: answer behavioral questions, share tips, and be the name people associate with expert, trusted training advice. That presence, built consistently over time, is worth far more than any paid advertising.

Request a Google review personally after every completed training program, and ask your clients to include a photo of their dog. A happy dog and a genuine account of the transformation your training delivered is the most compelling content possible for both new client acquisition and buyer due diligence. A 4.5+ star profile with photo-rich reviews from real clients is a business asset that compounds permanently.`,
    impact: 'Medium',
    multipleImpact: '+0.25x at 4.5★ / 50+ reviews',
  },

  // ══════════════════════════════════════════════════════════════════════════════
  // 6. DOG BOARDING & DAYCARE
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: BOARD,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    title: 'Convert Boarding Clients Into Recurring Members',
    description: `A membership model works on two client segments simultaneously for boarding and daycare facilities, and both are worth pursuing. For your regular daycare clients, a monthly membership with a set number of included days plus meaningful perks — priority booking, discounted add-ons, waived late fees — converts unpredictable attendance into committed monthly revenue. For your boarding clients who travel regularly, a membership that provides complimentary daycare visits between boarding stays keeps their dog in a familiar environment between trips and converts a seasonal touchpoint into a monthly recurring relationship.

Frequent travelers who board three to five times per year are some of your best membership candidates — they already trust you with their dog and they have a natural need for daycare access in between. Auto-bill membership fees with a minimum commitment period to ensure that revenue is captured regardless of how often the member uses the facility in any given month. Tracking your membership retention rate each month gives you one of the clearest indicators of client satisfaction and business stability that any buyer will want to see.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: BOARD,
    condition: (_, scores) => (scores.profitability?.score ?? 0) < 80,
    category: 'Profitability',
    title: 'Analyze Profitability by Service Line and Optimize Your Facility',
    description: `Build a detailed tracking system for occupancy, service utilization, and revenue by service type — boarding nights, daycare attendance, grooming, training, add-ons, and retail. Understanding exactly where your revenue comes from is the foundation of every meaningful profitability decision. More importantly, analyze each service line by its fixed cost allocation and its true variable cost — primarily labor — to determine what your actual profit margin is per service.

In many facilities, daycare is the highest-volume service but not the highest-margin one, because the staff-to-dog ratio requirement is significant. Boarding may deliver higher margin per night once your fixed facility costs are covered. Understanding this relationship — and whether your square footage and staff are allocated toward the services generating the most profit — is essential for both daily operational decisions and for presenting your financials clearly to any buyer evaluating the business.`,
    impact: 'High',
    multipleImpact: 'Every $10K in EBITDA = $30K–$50K in valuation',
  },

  {
    forTypes: BOARD,
    condition: (a) => a.ownerRole !== 'executive',
    category: 'Transferability',
    title: 'Address Key-Man Risk — Your Daily Presence Depresses Your Value',
    description: `Key-man risk is one of the most significant valuation discounts applied to boarding and daycare facilities. The more your daily presence is required to operate the facility — for staff management, client communications, emergency decisions, or general direction — the lower a buyer will value what you have built. Demonstrating that the facility can operate without your oversight is not something you can credibly establish in the six months before a sale. It requires years of intentional, documented delegation and consistent proof that operations run smoothly without you.

Build a management structure where a general manager or operations lead can run the facility through a full week — or a full month — without your involvement. Pair that management depth with comprehensive SOPs covering every shift-to-shift operational function: opening and closing procedures, feeding protocols, incident reporting, cleaning standards, and staff communication expectations. Consistency and repeatability, shift to shift and week to week, is what a buyer is fundamentally purchasing — and it must be demonstrably present long before you go to market.`,
    impact: 'High',
    multipleImpact: '+0.5x to +1.0x for executive-role owner vs. operator',
  },

  {
    forTypes: BOARD,
    condition: (a) => a.hasPhysicalLocation,
    category: 'Operations',
    title: 'Secure Your Lease and Verify All Licenses Are Transfer-Ready',
    description: `Verify that your zoning classification, operating licenses, and insurance are current and that all are transferable to a new owner without conditions that could complicate a sale. These are due diligence requirements — not optional items — and discovering a problem here late in a transaction can kill a deal that was otherwise ready to close.

Review your facility lease proactively. Buyers and lenders financing an acquisition require at least five years of remaining lease term, ideally with a transferable assignment clause. If your lease is approaching expiration or renewal, begin negotiations with your landlord now — before any indication that you are considering a sale. Landlords who know you are planning to sell have significant leverage in lease negotiations, so sequence these conversations carefully with your M&A advisor or attorney.`,
    impact: 'Medium',
    multipleImpact: 'Required for institutional buyers and SBA financing',
  },

  {
    forTypes: BOARD,
    condition: (_, scores) => (scores?.marketPresence?.score ?? 0) < 90,
    category: 'Market Presence',
    title: 'Drive Reviews, Build Local Partnerships, and Stay Visible',
    description: `Implement automated post-stay review requests sent within 24 hours of every boarding checkout. Boarding clients who have trusted you with their pet's care during travel are among your most loyal and vocal advocates — a timely, personal review request converts at a much higher rate than a generic follow-up. Ask clients to include a photo of their dog, and respond to every review you receive, positive or negative, to demonstrate active management of your reputation.

Build co-op referral relationships with local veterinarians, groomers, trainers, and pet supply retailers. These professional connections drive new client acquisition, build community credibility, and represent a network of goodwill and referral infrastructure that transfers with the business. Buyers who see an active professional network understand they are not just acquiring a facility — they are acquiring a community position that will continue generating clients after the transition.`,
    impact: 'Medium',
    multipleImpact: '+0.25x at 4.5★ / 100+ reviews',
  },

  // ══════════════════════════════════════════════════════════════════════════════
  // 7. PET RETAIL
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: RETL,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    title: 'Build Recurring Revenue Through Subscriptions and VIP Memberships',
    description: `Recurring revenue is the most significant gap in most pet retail businesses and the highest-impact improvement you can make for your valuation. A monthly subscription model — a curated product discovery box, an auto-ship program for consumables like food and treats, or a VIP membership providing monthly discounts and exclusive access to new products — converts transactional customers into committed monthly revenue. Even 50 active subscribers or members represents real, predictable monthly income a buyer can evaluate and value at a premium multiple.

Build your recurring model around what your best customers already purchase consistently. A client who buys the same premium dog food every four weeks is a natural auto-ship candidate. A client who loves discovering specialty products is a natural fit for a curated monthly box. Pair any membership or subscription with auto-billing and a minimum commitment period — buyers do not want to inherit accounts receivable or a customer base accustomed to canceling on demand. The structure of the commitment matters as much as the revenue itself.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: RETL,
    condition: (_, scores) => (scores.profitability?.score ?? 0) < 80,
    category: 'Profitability',
    title: 'Shift Your Product Mix Toward Higher-Margin Specialty Items',
    description: `Your product mix determines your margin as much as your pricing does. Commodity products — standard brands available at major pet chains, Amazon, or Chewy — compress your margins and put you in a price competition you will rarely win on a local level. Specialty food, supplements, unique accessories, locally sourced products, and private-label items carry meaningfully higher margins and give clients a reason to buy specifically from you rather than from a screen.

Review your inventory by category, calculate your margin per category, and actively shift shelf space toward your highest-margin items. Develop relationships with smaller specialty suppliers who are not competing with you online and who value a dedicated retail partner. Your goal is to offer products clients cannot easily find elsewhere and are willing to pay your price for because they trust your expertise, your curation, and your service — none of which an online retailer can replicate.`,
    impact: 'High',
    multipleImpact: 'Every $10K in SDE = $20K–$50K in valuation',
  },

  {
    forTypes: RETL,
    condition: () => true,
    category: 'Transferability',
    title: 'Build a Customer Database and Supplier Infrastructure That Transfers',
    description: `Your customer database is one of the most tangible transferable assets in a retail acquisition — alongside your inventory, your lease, and your supplier relationships. Every transaction should capture a name, email address, and phone number, linked to purchase history in your point-of-sale system. A buyer is acquiring those customer relationships along with your physical assets, and a well-maintained database with documented purchase patterns and transaction history is a meaningful addition to your valuation that many retail businesses simply don't have.

Document your key supplier contacts, ordering terms, pricing agreements, and product lead times in a format any new owner can reference immediately. Supplier relationships tied to your business entity — not your personal relationships — transfer cleanly. Personal supplier relationships that a new owner cannot maintain represent a risk a buyer will price into their offer. Additionally, pursue exclusive supplier agreements or private-label product development where possible — proprietary or exclusive inventory is a defensible competitive advantage that a buyer cannot replicate and that directly supports a higher multiple.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x for exclusive or proprietary product lines',
  },

  {
    forTypes: RETL,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Operations',
    title: 'Document Your Buying Process, Inventory, and Client Management',
    description: `Your operations documentation for a retail business should cover your complete buying process — how you evaluate and select products, how you manage inventory levels, how you handle reorders and supplier communications, and how you merchandise and present products in-store. This documentation is both an operational tool and a due diligence asset. A buyer acquiring your business needs to understand that product selection and inventory management are systematic processes, not purely personal judgment calls that leave with you.

Include your supplier contact list, ordering schedules, return and exchange policies, and any exclusive or preferred-pricing agreements. Document your client management approach — how you track purchase history, how you communicate with loyalty members, and how you handle customer service issues. The more systematized these processes appear on paper, the more confident a buyer will be that the business operates consistently without your personal involvement.`,
    impact: 'Medium',
    multipleImpact: '+0.25x on your multiple',
  },

  {
    forTypes: RETL,
    condition: (_, scores) => (scores?.marketPresence?.score ?? 0) < 90,
    category: 'Market Presence',
    title: 'Build Community Identity Through Events and AI-Optimized Content',
    description: `Build a local community identity that goes beyond transactions. Monthly in-store events — new product launch evenings, pet nutrition workshops, adoption partner days, or VIP member preview nights — create community engagement that drives loyalty, generates authentic social media content, and gives clients a reason to interact with your brand beyond purchasing. This community presence is brand equity a buyer is inheriting, and it represents the kind of customer retention that no online competitor can replicate no matter how competitive their pricing.

Ensure your website and content strategy is optimized for both traditional SEO and Generative Engine Optimization (GEO) — the emerging practice of making your content visible within AI-powered search tools like Google AI Overview, ChatGPT, and Perplexity. As more pet owners discover local specialty retailers through AI-powered queries, your content needs to be authoritative, specific, and locally relevant to surface in those results. Request Google reviews consistently, and ask every client to include a photo of their pet to build a credible, visual profile that both new clients and prospective buyers find compelling.`,
    impact: 'Medium',
    multipleImpact: '+0.25x at 4.5★ / 50+ reviews',
  },

  // ══════════════════════════════════════════════════════════════════════════════
  // 8. COMBINATION / MULTI-SERVICE
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: COMBO,
    condition: (a) => !a.hasMembershipsOrContracts,
    category: 'Revenue Quality',
    title: 'Create Cross-Service Bundles That No Single-Service Competitor Can Match',
    description: `Your multi-service model is your most powerful competitive advantage for building recurring revenue — and cross-service bundles are the most effective way to activate it. A monthly membership combining grooming and daycare priority access, a walking plus boarding VIP package, or a training plus retail member discount creates stickiness that no single-service competitor can replicate. A client using two or more of your services is a client you can retain across their dog's entire life stage, and that long-term relationship is exactly what a buyer values most in a multi-service acquisition.

Identify which clients currently use two or more of your service lines and build your first membership offer around their existing behavior. Converting a client who already trusts you across multiple services into a formal monthly member is lower-friction than acquiring a new client, and each conversion directly improves your recurring revenue percentage — one of the most impactful metrics in your valuation that buyers weight heavily when determining your multiple.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: COMBO,
    condition: (_, scores) => (scores.profitability?.score ?? 0) < 80,
    category: 'Profitability',
    title: 'Know Your Margin by Service Line — Then Invest Accordingly',
    description: `Understanding your margin by service line is the essential first step to improving profitability in a multi-service business. Most combination businesses have one service line generating the highest margin and one generating the most revenue — and these are rarely the same service. Accurately allocating your fixed costs — facility, insurance, administrative overhead, software — across each service line requires discipline but is the foundation of every strategic business decision.

Identify your most profitable service line and invest in growing it. If any service line is running at a margin below your business threshold, make a deliberate decision about whether to invest in improving it or transition it out. Multi-service businesses that try to do everything at marginal profitability are significantly harder to sell than those with two or three well-run, clearly profitable lines. A buyer will perform this analysis themselves during due diligence — getting ahead of it positions you to tell a clear, confident financial story.`,
    impact: 'High',
    multipleImpact: 'Every $10K in SDE = $20K–$50K in valuation',
  },

  {
    forTypes: COMBO,
    condition: (a) => a.ownerRole !== 'executive',
    category: 'Transferability',
    title: 'Build Each Service Line as an Independent, Transferable Operation',
    description: `Document each service line as an independent operational unit — with separate SOPs, separate staff assignments, separate client onboarding and offboarding processes, and separate financial tracking. A buyer evaluating a multi-service business needs to see that each line functions independently of the others and independently of you. This structure also creates strategic optionality that increases your business's value: a buyer can expand one line, scale back another, add franchise rights to a single line, or eventually separate the business into distinct entities as it grows.

The complexity of managing multiple services simultaneously makes owner dependency especially dangerous in a combination business — one person cannot indefinitely be the operational backbone of three or four distinct service types. Building a management layer where each line has a designated lead who owns day-to-day decisions, staff management, and client escalations is the infrastructure a buyer needs to see before they have confidence the business can operate and grow without the current owner at the center of everything.`,
    impact: 'High',
    multipleImpact: '+0.5x to +1.0x for systematized multi-line model',
  },

  {
    forTypes: COMBO,
    condition: (a) => a.hasDocumentedSOPs !== 'fully',
    category: 'Operations',
    title: 'Assign Leadership to Each Service Line — Remove Yourself as the Bottleneck',
    description: `Assign operational leadership to each major service line and give those leads the authority, documentation, and resources to make decisions without you. The complexity of managing multiple services simultaneously makes the owner the natural bottleneck in a combination business — and every day you are the bottleneck, you are suppressing your own valuation. A management layer where each line has a designated lead with defined responsibilities and tenure is the organizational infrastructure that turns a complex multi-service operation into a genuinely transferable business.

Your combined operations manual should cover every service line across every business function — hiring and onboarding for each service type, quality standards by service, client communication expectations, financial management, and marketing strategy. The completeness of this documentation signals to a buyer that the business has institutional knowledge, not just personal knowledge — and institutional knowledge is what they are paying for.`,
    impact: 'Medium',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: COMBO,
    condition: (_, scores) => (scores?.marketPresence?.score ?? 0) < 90,
    category: 'Market Presence',
    title: 'Position as the One-Stop Solution — Then Optimize for AI Discovery',
    description: `Position your multi-service model as the defining competitive advantage in your local market. Your marketing message should communicate what no single-service competitor can offer: one trusted relationship for every aspect of a client's pet care life — consistency, convenience, and comprehensive care under one brand. This positioning supports both long-term client retention and the buyer story you will tell at sale: you are not just a business, you are the local pet care infrastructure for your market.

Ensure all website content and educational materials you publish are optimized for both traditional SEO and Generative Engine Optimization (GEO), so your business surfaces in AI-powered local search results. As potential clients increasingly discover local services through tools like Google AI Overview, ChatGPT, and Perplexity, authoritative, locally specific content about each of your service lines makes you the result that appears. Request Google reviews for each service line separately where possible — multi-service businesses benefit from reviews that speak specifically to grooming, daycare, training, and walking, as buyers and clients alike will look for depth across all service areas.`,
    impact: 'Medium',
    multipleImpact: '+0.25x at 4.5★ / 50+ reviews',
  },

  // ══════════════════════════════════════════════════════════════════════════════
  // UNIVERSAL CONDITIONAL TIPS (all business types)
  // ══════════════════════════════════════════════════════════════════════════════

  {
    forTypes: ALL,
    condition: (a) => a.hasMembershipsOrContracts === true && n(a.recurringRevenuePercent) < 60,
    category: 'Revenue Quality',
    title: 'You Have a Membership Model — Now Grow Enrollment',
    description: `You've already done the hard work of building a membership or package model. That puts you ahead of most pet businesses. The next step is growing enrollment so that recurring clients represent a larger share of your total revenue — above 60% is where buyers start to take real notice.

Focus on converting your highest-frequency clients first. Any client who books the same service two or more times per month is a natural membership candidate — they are already behaving like a member, they just aren't committed on paper. A personal conversation at checkout or a direct follow-up message with a clear benefit (rate protection, priority scheduling, no booking fees) closes a high percentage of these clients without any hard sell.

Track your membership retention rate monthly. If clients are joining but not renewing, that tells you something about perceived value that needs fixing before you go to market. High enrollment combined with high retention is the specific combination buyers are looking for when they evaluate your revenue quality.`,
    impact: 'High',
    multipleImpact: '+0.25x to +0.5x on your multiple',
  },

  {
    forTypes: ALL,
    condition: (a) => a.hasDocumentedSOPs === 'fully' && a.businessType !== 'solopreneur',
    category: 'Operations',
    title: 'Your SOPs Are Complete — Now Make Them Accessible',
    description: `Fully documented SOPs are a genuine competitive advantage at sale — but only if your team can actually find and use them without asking you. The next step is putting your documentation in a format that is organized, searchable, and accessible to every team member from day one.

An organized Google Drive with clearly named folders by department — Operations, HR, Client Management, Marketing, Finance — is the simplest starting point. Take it further with a custom GPT trained on your SOPs so staff can ask questions in plain language and get your documented answers instantly without interrupting you or each other. Pet-industry platforms like PetBizCRM also offer internal knowledge base and team training tools built specifically for service operations.

The goal is institutional knowledge that lives in the business, not in a folder no one opens. A buyer conducting due diligence who sees well-organized, accessible documentation — not just a document that exists somewhere — has significantly more confidence in the day-one operational continuity of the business.`,
    impact: 'Medium',
    multipleImpact: 'Strengthens Transferability and Operations scores',
  },

  {
    forTypes: ALL,
    condition: (a) => a.revenueTrend === 'declining',
    category: 'Revenue Quality',
    title: 'Address Declining Revenue Before Going to Market',
    description: `Declining revenue is the single biggest red flag for buyers and lenders. Identify whether the decline is driven by pricing, client attrition, market competition, or operational capacity — then fix it. Most M&A advisors recommend showing at least 12 months of recovery or growth before listing your business for sale. Every month of decline that appears on your financials is a data point a buyer will use to negotiate your price down or walk away entirely.`,
    impact: 'High',
    multipleImpact: 'Could add +1.0x or more if reversed',
  },

  {
    forTypes: ALL,
    condition: (a) => a.revenueTrend === 'flat',
    category: 'Revenue Quality',
    title: 'Create a Demonstrable Growth Narrative',
    description: `Flat revenue signals a ceiling to buyers — they want to acquire businesses with visible growth potential, not ones that have plateaued. Consider adding a new service tier, raising prices on your most in-demand services, launching a referral incentive program, or expanding your geographic coverage. Even modest growth of 5–10% per year changes the buyer conversation and supports a higher multiple. Twelve months of documented growth before going to market is the minimum most advisors recommend.`,
    impact: 'Medium',
    multipleImpact: '+0.15x to +0.25x on your multiple',
  },

  {
    forTypes: ALL,
    condition: (a) => Number(a.addBackNonRecurring ?? 0) > 0,
    category: 'Profitability',
    title: 'Document Every Add-Back With Supporting Evidence',
    description: `You reported one-time or non-recurring expenses that increase your SDE. Make sure every add-back is backed by documentation — bank statements, receipts, or a written note from your accountant confirming the nature and amount of each item. Unsupported add-backs are routinely challenged by buyers and their lenders during due diligence, and successfully disputing them lowers your effective SDE — and your sale price — retroactively after you believed the deal was structured.`,
    impact: 'Medium',
    multipleImpact: 'Protects existing valuation',
  },

  {
    forTypes: ALL,
    condition: (a) => Number(a.yearsInBusiness ?? 0) < 3,
    category: 'Operations',
    title: 'Consider Waiting to Build a Track Record',
    description: `Businesses under 3 years old receive a meaningful valuation discount because buyers and lenders see limited proof of sustainability. SBA financing — which most individual buyers rely on — typically requires 2–3 years of tax returns demonstrating consistent performance. If you are not in a rush, operating for another 12–18 months while building systems, growing revenue, and documenting your operations will materially improve both your sale price and the size of the qualified buyer pool available to you.`,
    impact: 'Medium',
    multipleImpact: '+0.25x to +0.5x after year 3',
  },

]

/**
 * Return a prioritized list of improvement tips tailored to the user's
 * business type, scores, and answers.
 *
 * Tips are filtered by business type, then by condition, then sorted:
 *   High → Medium → Low impact, ties broken by lowest category score first.
 * Returns at most 8 tips. Type-specific tips take natural precedence because
 * they are inserted before universal tips in the bank order.
 */
export function getImprovementTips(scores, answers, businessTypeData) {
  const businessType = answers.businessType ?? ''

  const candidates = TIP_BANK.filter((tip) => {
    const typeMatch = tip.forTypes.length === 0 || tip.forTypes.includes(businessType)
    if (!typeMatch) return false
    return tip.condition(answers, scores)
  })

  // Deduplicate by title — first match wins (type-specific beats universal)
  const seen = new Set()
  const deduped = candidates.filter((tip) => {
    if (seen.has(tip.title)) return false
    seen.add(tip.title)
    return true
  })

  deduped.sort((a, b) => {
    const impactDiff = IMPACT_ORDER[a.impact] - IMPACT_ORDER[b.impact]
    if (impactDiff !== 0) return impactDiff
    const aScore = scores[CATEGORY_SCORE_KEY[a.category]]?.score ?? 50
    const bScore = scores[CATEGORY_SCORE_KEY[b.category]]?.score ?? 50
    return aScore - bScore
  })

  return deduped.slice(0, 8)
}
