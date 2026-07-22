import {
  Building2, FileText, Lightbulb, Users2, Scale, Rocket, Landmark,
  SearchCheck, Handshake, Banknote, Home, ShieldCheck, Cpu, HeartPulse,
  Factory, LineChart, Truck, ShoppingBag, BadgeCheck, Clock, Lock,
  Wallet, Gauge, UserCog,
} from 'lucide-react';

export const FIRM = {
  name: 'Accendo Law',
  tagline: 'Strategic Legal Solutions for Businesses, Startups & Individuals',
  phone: '+44 20 7946 0321',
  phoneHref: 'tel:+442079460321',
  whatsapp: 'https://wa.me/442079460321',
  email: 'hello@accendolaw.com',
  address: '18 Finsbury Circus, London EC2M 7EB, United Kingdom',
  hours: [
    { day: 'Monday – Friday', time: '9:00 AM – 6:30 PM' },
    { day: 'Saturday', time: '10:00 AM – 2:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
};

export const IMAGES = {
  hero: 'https://images.hostinger.com/6216be69-ca5d-4fbe-9d5b-ea6ed652536c.png',
  about: 'https://images.hostinger.com/666295f0-7bb2-4f52-9a2a-136218398350.png',
  contracts: 'https://images.hostinger.com/8690b39b-3122-429f-9359-16f392b55588.png',
  skyline: 'https://images.hostinger.com/ab8462ba-924c-47e1-8dce-bca890723a0f.png',
  gavel: 'https://images.hostinger.com/177491e9-347a-47ae-9734-67da769bad21.png',
  handshake: 'https://images.hostinger.com/04e030f8-173e-4b55-9bf4-951ceaa3e637.png',
};

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Practice Areas', to: '/practice-areas' },
  { label: 'Industries', to: '/industries' },
  { label: 'Team', to: '/team' },
  { label: 'Insights', to: '/insights' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
];

export const STATS = [
  { value: '25+', label: 'Years of Experience' },
  { value: '1,200+', label: 'Clients Served' },
  { value: '3,800+', label: 'Cases Managed' },
  { value: '24h', label: 'Response Time' },
  { value: '100%', label: 'Confidential Consultation' },
];

export const PRACTICE_AREAS = [
  {
    slug: 'corporate-law', title: 'Corporate Law', icon: Building2,
    summary: 'Governance, shareholder agreements and board advisory that keep your company resilient.',
    description: 'We advise companies of every size on the full lifecycle of corporate matters — from incorporation and shareholder arrangements to governance frameworks, board duties and restructuring. Our lawyers translate complex regulation into clear, commercial guidance so your leadership can act with confidence.',
    benefits: ['Board and director advisory', 'Shareholder & partnership agreements', 'Corporate governance frameworks', 'Group restructuring & reorganisation'],
    process: ['Discovery & risk mapping', 'Tailored structuring proposal', 'Documentation & negotiation', 'Implementation & ongoing counsel'],
    faqs: [
      { q: 'Do you work with early-stage companies?', a: 'Yes. We support businesses from formation through to scale-up and exit, adapting our advice to your stage.' },
      { q: 'Can you act as outsourced general counsel?', a: 'We offer fixed-fee retainers that give you on-demand access to a dedicated corporate lawyer.' },
    ],
  },
  {
    slug: 'commercial-contracts', title: 'Commercial Contracts', icon: FileText,
    summary: 'Airtight agreements that protect margins and reduce commercial risk.',
    description: 'From supply and distribution to SaaS, licensing and complex framework agreements, we draft and negotiate contracts that are commercial, enforceable and aligned to your risk appetite. We also build clause libraries and playbooks so your team can move faster.',
    benefits: ['Bespoke drafting & negotiation', 'Standard terms & clause libraries', 'Risk allocation & liability capping', 'Contract review turnaround in 48h'],
    process: ['Objectives & risk briefing', 'Drafting or review', 'Negotiation support', 'Signature & renewal tracking'],
    faqs: [
      { q: 'How quickly can you review a contract?', a: 'Standard commercial reviews are typically returned within 48 hours, with expedited options available.' },
      { q: 'Do you build contract templates?', a: 'Yes — we create reusable, plain-English templates tailored to your business model.' },
    ],
  },
  {
    slug: 'intellectual-property', title: 'Intellectual Property', icon: Lightbulb,
    summary: 'Protect, license and enforce the ideas that define your brand.',
    description: 'We help you identify, register and defend trademarks, copyright, designs and trade secrets, and structure licensing that turns IP into revenue. When infringement threatens your position, we act decisively to protect your rights.',
    benefits: ['Trademark & design registration', 'IP audits & portfolio strategy', 'Licensing & assignment agreements', 'Enforcement & anti-infringement action'],
    process: ['IP audit & identification', 'Registration strategy', 'Filing & prosecution', 'Monitoring & enforcement'],
    faqs: [
      { q: 'Can you register trademarks internationally?', a: 'Yes, we manage multi-jurisdiction filings including EU and Madrid Protocol applications.' },
      { q: 'What if someone copies our brand?', a: 'We move quickly with cease-and-desist action and, where needed, litigation to protect your IP.' },
    ],
  },
  {
    slug: 'employment-law', title: 'Employment Law', icon: Users2,
    summary: 'Compliant workforces, clean contracts and confident people decisions.',
    description: 'We support employers with contracts, policies, restructures, disciplinary and grievance processes, and tribunal defence. Our advice keeps you compliant while protecting culture and commercial priorities.',
    benefits: ['Employment contracts & handbooks', 'Restructures & redundancy', 'Disciplinary & grievance support', 'Tribunal representation'],
    process: ['Situation assessment', 'Compliance strategy', 'Documentation & communication', 'Resolution or defence'],
    faqs: [
      { q: 'Do you advise on redundancy processes?', a: 'Yes — we guide fair, legally compliant processes from consultation to settlement.' },
      { q: 'Can you draft employment handbooks?', a: 'We build tailored handbooks and policies aligned to current legislation.' },
    ],
  },
  {
    slug: 'litigation-arbitration', title: 'Litigation & Arbitration', icon: Scale,
    summary: 'Assertive dispute resolution that protects your position and reputation.',
    description: 'Whether in court, arbitration or mediation, we build a clear strategy focused on the commercial outcome you need. Our litigators are pragmatic negotiators and formidable advocates when a case must be fought.',
    benefits: ['Commercial dispute strategy', 'Court & arbitration advocacy', 'Mediation & settlement', 'Enforcement of judgments'],
    process: ['Case & merits review', 'Strategy & costs plan', 'Negotiation / proceedings', 'Resolution & enforcement'],
    faqs: [
      { q: 'Do you offer alternative dispute resolution?', a: 'Yes, we prioritise cost-effective mediation and arbitration where it serves your goals.' },
      { q: 'How are litigation fees structured?', a: 'We offer transparent fixed-fee stages and, in suitable cases, alternative fee arrangements.' },
    ],
  },
  {
    slug: 'startup-legal-advisory', title: 'Startup Legal Advisory', icon: Rocket,
    summary: 'Founder-friendly counsel from formation through funding rounds.',
    description: 'We speak founder. From cap tables and co-founder agreements to term sheets, SAFEs and investor negotiations, we give startups the legal foundations to raise, scale and exit — without slowing you down.',
    benefits: ['Founder & vesting agreements', 'Fundraising & term sheets', 'Equity & option schemes', 'Investor-ready data rooms'],
    process: ['Foundational setup', 'Fundraising preparation', 'Negotiation & closing', 'Scale-up support'],
    faqs: [
      { q: 'Do you help with fundraising documents?', a: 'Yes — we prepare and negotiate SAFEs, convertible notes and priced round documents.' },
      { q: 'Can you offer startup-friendly pricing?', a: 'We offer capped fixed fees and deferred arrangements for qualifying early-stage companies.' },
    ],
  },
  {
    slug: 'company-formation', title: 'Company Formation', icon: Landmark,
    summary: 'Set up the right structure, in the right jurisdiction, from day one.',
    description: 'We handle incorporation end-to-end — entity selection, jurisdiction, constitutional documents and regulatory registrations — so your business launches on a solid legal footing.',
    benefits: ['Entity & structure selection', 'Incorporation & registrations', 'Constitutional documents', 'Cross-border setup'],
    process: ['Structure advisory', 'Documentation', 'Filing & registration', 'Post-incorporation setup'],
    faqs: [
      { q: 'Can you set up overseas entities?', a: 'Yes, through our international network we coordinate multi-jurisdiction incorporations.' },
      { q: 'How long does formation take?', a: 'A standard UK company is typically ready within a few working days.' },
    ],
  },
  {
    slug: 'due-diligence', title: 'Due Diligence', icon: SearchCheck,
    summary: 'Rigorous investigation that de-risks every major decision.',
    description: 'Before you acquire, invest or partner, we surface the legal, contractual and regulatory risks that matter. Our structured reviews give you a clear, decision-ready picture.',
    benefits: ['Legal & contractual review', 'Regulatory risk assessment', 'Red-flag reporting', 'Deal-ready recommendations'],
    process: ['Scope & data request', 'Document review', 'Risk analysis', 'Findings & recommendations'],
    faqs: [
      { q: 'What does a due diligence report cover?', a: 'Corporate, contractual, employment, IP, litigation and regulatory matters, with a clear risk summary.' },
      { q: 'Can you work to a tight deadline?', a: 'Yes — we scale the team to meet transaction timelines.' },
    ],
  },
  {
    slug: 'mergers-acquisitions', title: 'Mergers & Acquisitions', icon: Handshake,
    summary: 'Confident deal execution from term sheet to completion.',
    description: 'We lead buy-side and sell-side transactions with a focus on value protection and momentum — structuring, negotiating and closing deals while managing risk at every stage.',
    benefits: ['Deal structuring', 'SPA & warranty negotiation', 'Due diligence coordination', 'Completion & integration'],
    process: ['Deal strategy', 'Due diligence', 'Negotiation & documentation', 'Completion & handover'],
    faqs: [
      { q: 'Do you act for both buyers and sellers?', a: 'Yes — we advise on both sides of transactions across sectors.' },
      { q: 'Can you manage the whole deal team?', a: 'We coordinate accountants, tax and other advisers to keep the deal on track.' },
    ],
  },
  {
    slug: 'debt-recovery', title: 'Debt Recovery', icon: Banknote,
    summary: 'Recover what you are owed, efficiently and commercially.',
    description: 'From pre-action demands to enforcement, we pursue outstanding debts with a proportionate, cost-aware strategy that protects commercial relationships where possible.',
    benefits: ['Pre-action demands', 'Court proceedings', 'Enforcement of judgments', 'Insolvency-related recovery'],
    process: ['Debt assessment', 'Demand & negotiation', 'Proceedings if needed', 'Enforcement'],
    faqs: [
      { q: 'Is there a minimum debt value?', a: 'We assess each matter commercially; smaller debts can be handled on fixed fees.' },
      { q: 'How quickly can you act?', a: 'We can issue a formal letter of claim within 24–48 hours of instruction.' },
    ],
  },
  {
    slug: 'real-estate-law', title: 'Real Estate Law', icon: Home,
    summary: 'Commercial property transactions handled with precision.',
    description: 'We advise on acquisitions, disposals, leases and development across commercial real estate, protecting your interests through diligent conveyancing and negotiation.',
    benefits: ['Acquisitions & disposals', 'Commercial leases', 'Development agreements', 'Property due diligence'],
    process: ['Instruction & searches', 'Documentation review', 'Negotiation', 'Completion & registration'],
    faqs: [
      { q: 'Do you handle commercial leases?', a: 'Yes — we act for landlords and tenants on lease grants, renewals and disputes.' },
      { q: 'Can you advise on development sites?', a: 'We support acquisition, options and development agreements end-to-end.' },
    ],
  },
  {
    slug: 'regulatory-compliance', title: 'Regulatory Compliance', icon: ShieldCheck,
    summary: 'Stay ahead of regulation with practical, embedded compliance.',
    description: 'We help you navigate data protection, financial regulation, ESG and sector-specific rules — turning compliance from a burden into a competitive advantage.',
    benefits: ['Regulatory gap analysis', 'Data protection & GDPR', 'Policies & training', 'Investigations support'],
    process: ['Compliance audit', 'Framework design', 'Implementation & training', 'Ongoing monitoring'],
    faqs: [
      { q: 'Do you advise on GDPR?', a: 'Yes — we handle privacy policies, DPAs, breach response and data audits.' },
      { q: 'Can you train our team?', a: 'We deliver tailored compliance training for boards and staff.' },
    ],
  },
];

export const INDUSTRIES = [
  { title: 'Technology', icon: Cpu, blurb: 'SaaS, fintech and platforms scaling with confidence.' },
  { title: 'Healthcare', icon: HeartPulse, blurb: 'Regulated care, life sciences and digital health.' },
  { title: 'Manufacturing', icon: Factory, blurb: 'Supply chains, IP and commercial contracts.' },
  { title: 'Real Estate', icon: Home, blurb: 'Investment, development and asset management.' },
  { title: 'Finance', icon: LineChart, blurb: 'Funds, lenders and financial services firms.' },
  { title: 'Logistics', icon: Truck, blurb: 'Freight, distribution and cross-border trade.' },
  { title: 'Retail', icon: ShoppingBag, blurb: 'Consumer brands, e-commerce and franchising.' },
  { title: 'Startups', icon: Rocket, blurb: 'Founders raising, scaling and exiting.' },
];

export const WHY_US = [
  { title: 'Business-focused advice', icon: LineChart, text: 'Commercial outcomes first — legal guidance that moves your business forward.' },
  { title: 'Transparent pricing', icon: Wallet, text: 'Clear fixed fees and estimates. No surprises, ever.' },
  { title: 'Fast turnaround', icon: Gauge, text: 'Responsive service with defined timelines you can plan around.' },
  { title: 'Experienced lawyers', icon: BadgeCheck, text: 'Senior counsel with decades of cross-sector expertise.' },
  { title: 'Personalized strategies', icon: UserCog, text: 'Advice tailored to your goals, sector and risk appetite.' },
  { title: 'Confidential service', icon: Lock, text: 'Discretion and confidentiality at the core of everything we do.' },
];

export const TEAM = [
  { name: 'Jonathan Whitfield', role: 'Managing Partner', specialty: 'Mergers & Acquisitions', img: 'https://images.hostinger.com/54ebd452-f6bc-470a-96d8-38825be3ac67.png', linkedin: '#' },
  { name: 'Amara Okonkwo', role: 'Partner, Disputes', specialty: 'Litigation & Arbitration', img: 'https://images.hostinger.com/c2f90a2e-e7d4-4d2b-8ff4-207bbc12a9f4.png', linkedin: '#' },
  { name: 'Rohan Mehta', role: 'Partner, Corporate', specialty: 'Corporate & Commercial', img: 'https://images.hostinger.com/d2f3240e-2946-4cee-8532-3dc4b9009e10.png', linkedin: '#' },
  { name: 'Eleanor Hayes', role: 'Senior Associate', specialty: 'Intellectual Property', img: 'https://images.hostinger.com/8e72408d-1bf9-44fe-8f6b-49683ef89422.png', linkedin: '#' },
];

export const TESTIMONIALS = [
  { quote: 'Accendo Law restructured our group and closed our funding round in record time. Sharp, commercial and always available.', name: 'Sarah Lindqvist', title: 'CEO, Northwind Technologies' },
  { quote: 'Their contract playbook transformed how fast our sales team can close deals. Genuinely business-minded lawyers.', name: 'David Chen', title: 'COO, Meridian Logistics' },
  { quote: 'When a dispute threatened our largest client, they resolved it discreetly and decisively. Exceptional judgement.', name: 'Priya Anand', title: 'Founder, Lumen Health' },
  { quote: 'Transparent pricing and no jargon. We finally have a legal partner that feels like part of the team.', name: 'Marcus Feld', title: 'MD, Feld Manufacturing' },
];

export const FAQS = [
  { q: 'How do I book an initial consultation?', a: 'Use the Book Consultation button or contact form. We respond within 24 hours to arrange a confidential discussion.' },
  { q: 'Is the first consultation confidential?', a: 'Absolutely. Every consultation is 100% confidential and protected by legal privilege.' },
  { q: 'How are your fees structured?', a: 'We offer transparent fixed fees, capped estimates and retainers. You will always know costs before we begin.' },
  { q: 'Do you work with clients outside London?', a: 'Yes. We act for clients across the UK and internationally, with remote and in-person options.' },
  { q: 'How quickly will you respond to my enquiry?', a: 'We guarantee a response within 24 hours, and often much sooner.' },
  { q: 'Can you act as our outsourced legal team?', a: 'Yes — our retainer clients enjoy on-demand access to dedicated lawyers as outsourced general counsel.' },
];

export const POSTS = [
  {
    slug: 'startup-equity-mistakes', title: '5 Equity Mistakes Founders Make Before Their First Raise', category: 'Startups',
    date: 'March 12, 2025', author: 'Rohan Mehta', img: 'https://images.hostinger.com/8690b39b-3122-429f-9359-16f392b55588.png',
    excerpt: 'Cap table clarity can make or break your funding round. Here are the equity pitfalls to avoid before you talk to investors.',
    body: ['Getting your cap table right before a raise is one of the highest-leverage things a founder can do. Investors read your equity structure as a signal of how you run the company.', 'The most common mistakes we see include unclear vesting, verbal equity promises, and neglected option pools. Each can slow a round or reduce your valuation.', 'The good news is that all of these are fixable with early, deliberate structuring. Involving legal counsel before term-sheet stage almost always pays for itself.'],
  },
  {
    slug: 'commercial-contracts-checklist', title: 'The Commercial Contract Checklist Every Business Should Use', category: 'Contracts',
    date: 'February 28, 2025', author: 'Eleanor Hayes', img: 'https://images.hostinger.com/177491e9-347a-47ae-9734-67da769bad21.png',
    excerpt: 'Before you sign, run through these clauses that most commonly create risk and dispute down the line.',
    body: ['A well-drafted contract is a risk-management tool, not just paperwork. The clauses that seem boilerplate are often where disputes begin.', 'Pay particular attention to liability caps, termination rights, IP ownership and payment terms. These four clauses account for the majority of commercial disputes.', 'Building a clause playbook lets your team move quickly while staying protected — a small investment with outsized returns.'],
  },
  {
    slug: 'employment-law-changes-2025', title: 'What the 2025 Employment Reforms Mean for Employers', category: 'Employment',
    date: 'February 10, 2025', author: 'Amara Okonkwo', img: 'https://images.hostinger.com/04e030f8-173e-4b55-9bf4-951ceaa3e637.png',
    excerpt: 'New workplace legislation is reshaping obligations around flexible working and fair process. Here is what to prepare for.',
    body: ['Employment law continues to evolve, and 2025 brings meaningful changes to flexible working and day-one rights.', 'Employers should review handbooks, contracts and internal processes now to ensure they remain compliant and defensible.', 'Proactive updates reduce tribunal risk and demonstrate to your people that you take fairness seriously.'],
  },
  {
    slug: 'due-diligence-red-flags', title: 'Reading the Red Flags: A Guide to Deal Due Diligence', category: 'M&A',
    date: 'January 22, 2025', author: 'Jonathan Whitfield', img: 'https://images.hostinger.com/ab8462ba-924c-47e1-8dce-bca890723a0f.png',
    excerpt: 'Not every red flag kills a deal — but knowing which ones matter protects your investment.',
    body: ['Due diligence is where value is protected or lost. The goal is not a perfect target but a fully informed decision.', 'We categorise findings by materiality so clients can focus on the risks that genuinely affect price or structure.', 'A disciplined, well-scoped process keeps deals moving while ensuring nothing important is missed.'],
  },
];
