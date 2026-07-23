import {
  Building2, FileText, Lightbulb, Users2, Scale, Rocket, Landmark,
  SearchCheck, Handshake, Banknote, Home, ShieldCheck, Cpu, HeartPulse,
  Factory, LineChart, Truck, ShoppingBag, BadgeCheck, Clock, Lock,
  Wallet, Gauge, UserCog,
} from 'lucide-react';

export const FIRM = {
  name: 'Accendo Law',
  tagline: 'Strategic Legal Solutions for Businesses, Startups & Individuals',
  phone: '+91 81064 48705',
  phoneHref: 'tel:+91 81064 48705',
  whatsapp: 'https://wa.me/8106448705',
  email: 'istiaq@accendolaw.com',
  // address: '18 Finsbury Circus, London EC2M 7EB, United Kingdom',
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
  // { label: 'Team', to: '/team' },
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
    slug: "arbitration",
    title: "Arbitration",
    icon: Scale,
    summary: "Efficient dispute resolution through domestic and international arbitration.",
    description:
      "We represent clients in arbitration proceedings, providing strategic advice from pre-dispute planning to enforcement of arbitral awards.",
    benefits: [
      "Domestic & International Arbitration",
      "Commercial Disputes",
      "Arbitration Strategy",
      "Award Enforcement",
    ],
    process: [
      "Case Assessment",
      "Strategy Development",
      "Representation",
      "Award Enforcement",
    ],
    faqs: [
      {
        q: "Do you represent clients in arbitration?",
        a: "Yes. We represent businesses and individuals in domestic and international arbitration proceedings.",
      },
      {
        q: "Can arbitration be faster than litigation?",
        a: "In many cases, arbitration provides a quicker and more confidential dispute resolution process.",
      },
    ],
  },

  {
    slug: "commercial-litigation",
    title: "Commercial Litigation",
    icon: Scale,
    summary:
      "Resolving complex commercial disputes with practical legal strategies.",
    description:
      "We advise and represent clients in commercial disputes involving contracts, shareholders, partnerships, recovery actions, and business conflicts.",
    benefits: [
      "Contract Disputes",
      "Business Litigation",
      "Shareholder Disputes",
      "Court Representation",
    ],
    process: [
      "Case Review",
      "Legal Strategy",
      "Litigation",
      "Resolution",
    ],
    faqs: [
      {
        q: "Do you handle commercial disputes?",
        a: "Yes. We represent clients in a wide range of commercial and corporate disputes.",
      },
      {
        q: "Can disputes be settled outside court?",
        a: "Where appropriate, we pursue negotiation and settlement before litigation.",
      },
    ],
  },

  {
    slug: "insolvency-bankruptcy",
    title: "Insolvency & Bankruptcy",
    icon: Landmark,
    summary:
      "Legal solutions for insolvency, restructuring and bankruptcy matters.",
    description:
      "We advise creditors, companies and individuals on insolvency proceedings, restructuring strategies and bankruptcy matters.",
    benefits: [
      "Corporate Insolvency",
      "Debt Restructuring",
      "IBC Advisory",
      "Creditor Representation",
    ],
    process: [
      "Assessment",
      "Legal Planning",
      "Proceedings",
      "Resolution",
    ],
    faqs: [
      {
        q: "Do you advise under the Insolvency and Bankruptcy Code?",
        a: "Yes. We provide advice throughout insolvency and restructuring proceedings.",
      },
      {
        q: "Can you represent creditors?",
        a: "Yes. We act for both creditors and corporate debtors.",
      },
    ],
  },

  {
    slug: "debt-recovery",
    title: "Debt Recovery",
    icon: Banknote,
    summary:
      "Recover outstanding dues efficiently through legal action and negotiation.",
    description:
      "We assist businesses and individuals in recovering outstanding debts through negotiation, litigation and enforcement proceedings.",
    benefits: [
      "Recovery Notices",
      "Negotiation",
      "Court Proceedings",
      "Judgment Enforcement",
    ],
    process: [
      "Claim Review",
      "Demand Notice",
      "Legal Proceedings",
      "Recovery",
    ],
    faqs: [
      {
        q: "Can you recover unpaid invoices?",
        a: "Yes. We assist businesses in recovering commercial debts and unpaid invoices.",
      },
      {
        q: "How quickly can you begin?",
        a: "We can usually issue legal notices within 24–48 hours after receiving instructions.",
      },
    ],
  },

  {
    slug: "labour-employment",
    title: "Labour & Employment",
    icon: Users2,
    summary:
      "Employment law advice for employers, businesses and professionals.",
    description:
      "We advise on employment contracts, workplace disputes, compliance, disciplinary proceedings and labour law matters.",
    benefits: [
      "Employment Contracts",
      "HR Compliance",
      "Workplace Disputes",
      "Labour Law Advisory",
    ],
    process: [
      "Consultation",
      "Compliance Review",
      "Documentation",
      "Representation",
    ],
    faqs: [
      {
        q: "Do you represent employers and employees?",
        a: "Yes. We advise both employers and employees depending on the matter.",
      },
      {
        q: "Can you draft employment contracts?",
        a: "Yes. We prepare employment agreements, HR policies and workplace documentation.",
      },
    ],
  },
];

export const INDUSTRIES = [
  {
    title: "Banking & Financial Services",
    icon: LineChart,
    blurb: "Advising banks, NBFCs, lenders and financial institutions on disputes, recovery and insolvency matters.",
  },
  {
    title: "Real Estate & Construction",
    icon: Home,
    blurb: "Supporting developers, contractors and property owners in commercial and contractual disputes.",
  },
  {
    title: "Manufacturing",
    icon: Factory,
    blurb: "Legal solutions for commercial contracts, labour matters and business disputes.",
  },
  {
    title: "Technology & Startups",
    icon: Cpu,
    blurb: "Helping technology companies navigate employment, contracts and commercial litigation.",
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    blurb: "Representing healthcare providers in regulatory, employment and commercial legal matters.",
  },
  {
    title: "Infrastructure & Projects",
    icon: Landmark,
    blurb: "Advising infrastructure businesses on arbitration, disputes and contract enforcement.",
  },
  {
    title: "Logistics & Supply Chain",
    icon: Truck,
    blurb: "Resolving transportation, commercial and debt recovery disputes for logistics companies.",
  },
  {
    title: "Retail & Consumer Business",
    icon: ShoppingBag,
    blurb: "Supporting retail businesses with employment, commercial disputes and debt recovery.",
  },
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
  // { q: 'Do you work with clients outside London?', a: 'Yes. We act for clients across the UK and internationally, with remote and in-person options.' },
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
