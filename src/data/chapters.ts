import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import type { ChapterData, PersonaId } from '../types/startup';

export const CHAPTERS: ChapterData[] = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

export const BOOK_PARTS = [
  {
    number: 1,
    title: 'Part I — Becoming an AI-Native Founder',
    chapters: [1, 2, 3],
    outcome: 'High-agency mindset, clear AI-native operating model, and your first evaluated personal AI workforce.',
  },
  {
    number: 2,
    title: 'Part II — Finding the People and the Opportunity',
    chapters: [4, 5, 6],
    outcome: 'An evidence-ranked opportunity shortlist, tested co-founder alignment, and single-owner accountability.',
  },
  {
    number: 3,
    title: 'Part III — From Idea to Product-Market Fit',
    chapters: [7, 8, 9],
    outcome: 'Validated customer demand, a spec-driven verified MVP, and honest cohort-level PMF evidence.',
  },
  {
    number: 4,
    title: 'Part IV — Turning the Product into a Business',
    chapters: [10, 11, 12],
    outcome: 'Repeatable founder-led sales, disciplined channel experiments, and profitable AI-native unit economics.',
  },
  {
    number: 5,
    title: 'Part V — Building and Scaling the AI-Native Company',
    chapters: [13, 14, 15, 16],
    outcome: 'A coherent human+agent organization, bottleneck-driven hiring, stage-gated growth, and a self-improving 90-day engine.',
  },
];

export const CONTINUOUS_CYCLE = [
  { step: 'Learn', detail: 'Absorb one practical framework tailored to your current decision.' },
  { step: 'Explore', detail: 'Investigate real customer problems, alternatives, and constraints.' },
  { step: 'Create', detail: 'Specify bounded offers, MVPs, and evaluated AI agent workflows.' },
  { step: 'Validate', detail: 'Test hypotheses with real customer behavior — never polite praise.' },
  { step: 'Act', detail: 'Execute one concrete real-world step every week with named ownership.' },
  { step: 'Reflect', detail: 'Compare intended vs. actual outcomes every Friday with honesty.' },
  { step: 'Improve', detail: 'Feed verified lessons back into humans, AI agents, and company systems.' },
];

export const FUNDAMENTAL_PRINCIPLES = [
  { principle: 'High agency', philosophy: 'Do not wait for permission, resources, or perfect conditions.' },
  { principle: 'Curiosity', philosophy: 'Explore problems, technologies, industries, and opportunities deliberately.' },
  { principle: 'Small exceptional teams', philosophy: 'Prioritize complementary capabilities and ownership over headcount.' },
  { principle: 'AI-native execution', philosophy: 'Design work around human judgment and bounded AI agent collaboration from day one.' },
  { principle: 'Customer obsession', philosophy: 'Understand customer problems, existing alternatives, and measurable outcomes.' },
  { principle: 'Evidence over assumptions', philosophy: 'Validate beliefs through explicit experiments and actual customer behavior.' },
  { principle: 'Distribution from day one', philosophy: 'Building a product is only half the challenge; design how buyers discover and trust you early.' },
  { principle: 'Revenue as validation', philosophy: 'Willingness to pay and renew is far stronger evidence than enthusiastic compliments.' },
  { principle: 'Continuous improvement', philosophy: 'Build weekly feedback loops across humans, agents, and organizational workflows.' },
  { principle: 'Sustainable growth', philosophy: 'Scale what works with healthy economics rather than scaling uncertainty.' },
];

export const MOTIVATIONAL_STATEMENTS = [
  'Curiosity becomes valuable when it leads to action.',
  'Your first customer is more valuable than your hundredth feature.',
  'Do not wait for permission to become a builder.',
  'Better agents begin with better human judgment.',
  'A failed experiment is useful when it changes your understanding.',
  'High agency is the ability to turn intention into responsible action.',
  'Build what people value, not simply what AI makes possible.',
  'Your startup grows when your ability to learn grows.',
  'Small actions, repeated consistently, build extraordinary capabilities.',
  'The journey from curiosity to company starts with you.',
];

export interface PersonaJourney {
  id: PersonaId;
  title: string;
  description: string;
  recommendedChapters: number[];
  firstModules: string[];
  firstAction: string;
  startingTemplates: string[];
}

export const PERSONA_JOURNEYS: PersonaJourney[] = [
  {
    id: 'no_idea',
    title: 'Want to start, but have no idea yet',
    description: 'Build high agency, observe recurring workplace friction, and run a 14-day discovery sprint.',
    recommendedChapters: [1, 2, 3, 4],
    firstModules: ['profile', 'ideas', 'plan90'],
    firstAction: 'Log 5 recurring problems you observed this month in your Problem Discovery Journal without proposing solutions.',
    startingTemplates: ['founder-self-assessment', 'problem-inventory', 'idea-evaluation-matrix'],
  },
  {
    id: 'idea_no_execution',
    title: 'Have an idea, unsure how to execute',
    description: 'Turn your idea into testable hypotheses, neutral customer interviews, and a focused 90-day execution plan.',
    recommendedChapters: [2, 4, 7, 16],
    firstModules: ['ideas', 'discovery', 'plan90'],
    firstAction: 'Write your top 3 business-killing assumptions and schedule 3 neutral 25-minute customer interviews this week.',
    startingTemplates: ['opportunity-canvas', 'hypothesis-register', 'interview-guide'],
  },
  {
    id: 'nontechnical_ai',
    title: 'Nontechnical founder building with AI',
    description: 'Master AI agent work contracts, spec-driven PRDs, concierge validation, and human quality gates.',
    recommendedChapters: [1, 3, 7, 8],
    firstModules: ['agents', 'discovery', 'product'],
    firstAction: 'Write one 10-field Agent Work Contract for customer research and verify outputs on 5 test cases.',
    startingTemplates: ['agent-charter', 'mvp-specification', 'evaluation-checklist'],
  },
  {
    id: 'technical_commercial',
    title: 'Technical founder needing product & commercial skills',
    description: 'Prevent overbuilding by validating willingness to pay, mastering founder-led sales, and testing distribution.',
    recommendedChapters: [4, 7, 10, 11, 12],
    firstModules: ['discovery', 'sales', 'distribution', 'finance'],
    firstAction: 'Pause feature coding for 5 days, define a bounded paid pilot offer, and reach out to 10 qualified buyers.',
    startingTemplates: ['ideal-customer-profile', 'sales-proposal', 'pricing-model'],
  },
  {
    id: 'seeking_cofounders',
    title: 'Searching for complementary co-founders',
    description: 'Map 3-month capability gaps, run the 7 uncomfortable conversations, and execute a 30-day working trial.',
    recommendedChapters: [5, 6, 4],
    firstModules: ['cofounders', 'team', 'ideas'],
    firstAction: 'Complete your Capability Gap Map and draft a 4-week Working Trial Charter before discussing equity.',
    startingTemplates: ['cofounder-scorecard', 'working-trial-plan', 'founding-charter'],
  },
  {
    id: 'new_team',
    title: 'Newly formed startup team',
    description: 'Eliminate overlapping accountability with D/C/S/J decision rights, shared context, and weekly Friday reviews.',
    recommendedChapters: [6, 7, 8, 13],
    firstModules: ['team', 'agents', 'reviews'],
    firstAction: 'Assign single accountable owners to all 9 functions and lock in your Monday/Friday operating rhythm.',
    startingTemplates: ['founding-charter', 'role-matrix', 'operating-cadence'],
  },
  {
    id: 'searching_pmf',
    title: 'Startup searching for product-market fit',
    description: 'Replace vanity counts with activation funnels, mature cohort retention, churn interviews, and disciplined pivots.',
    recommendedChapters: [9, 8, 7],
    firstModules: ['product', 'experiments', 'discovery'],
    firstAction: 'Define your exact activation event, build a cohort table marking immature periods gray, and interview 2 churned users.',
    startingTemplates: ['evaluation-checklist', 'product-roadmap', 'retrospective-template'],
  },
  {
    id: 'seeking_first_customers',
    title: 'Seeking first paying customers',
    description: 'Launch the First 10 Customers Challenge with strict cash-vs-intent tracking and bounded channel experiments.',
    recommendedChapters: [10, 11, 12],
    firstModules: ['sales', 'distribution', 'finance'],
    firstAction: 'Audit your pipeline to separate nonbinding interest from cash collected, and run 1 primary outbound test.',
    startingTemplates: ['sales-pipeline', 'outreach-templates', 'gtm-canvas'],
  },
  {
    id: 'scaling_revenue',
    title: 'Revenue business looking to scale sustainably',
    description: 'Strengthen unit economics, design an AI-native org architecture, hire from bottlenecks, and earn stage gates.',
    recommendedChapters: [12, 13, 14, 15, 16],
    firstModules: ['finance', 'agents', 'team', 'reviews'],
    firstAction: 'Audit full per-customer AI delivery + human review cost, reconcile your ARR bridge, and run a Hiring Decision Canvas.',
    startingTemplates: ['unit-economics-calculator', 'hiring-decision-matrix', 'knowledge-map'],
  },
  {
    id: 'mentor_educator',
    title: 'Mentor, advisor, or entrepreneurship educator',
    description: 'Explore the populated FlowPilot AI fictional demo, accountability reviews, and printable frameworks for cohorts.',
    recommendedChapters: [1, 4, 7, 12, 16],
    firstModules: ['dashboard', 'reviews', 'plan90'],
    firstAction: 'Open the FlowPilot AI Demo Workspace to walk founders through a realistic, setback-inclusive startup journey.',
    startingTemplates: ['accountability-agreement', 'idea-evaluation-matrix', 'plan-90-day'],
  },
];

export interface RevenueStageSpec {
  stage: number;
  band: string;
  title: string;
  primaryCapability: string;
  capabilitiesToDevelop: string[];
  customerDistributionReqs: string;
  keyRisks: string[];
  orgNeeds: string;
  economicConsiderations: string;
  readinessGate: string;
  keyExperiments: string[];
}

export const REVENUE_STAGES: RevenueStageSpec[] = [
  {
    stage: 1,
    band: '$0 → First Payment',
    title: 'First Paying Customer',
    primaryCapability: 'Prove a real buyer pays for a bounded outcome.',
    capabilitiesToDevelop: ['Neutral discovery interviews', 'Truthful bounded pilot offer', 'Concierge or narrow MVP delivery'],
    customerDistributionReqs: 'Direct founder network and targeted outreach to narrow beachhead accounts.',
    keyRisks: ['Confusing compliments or waitlists with demand', 'Overbuilding before payment', 'Ignoring data/trust blockers'],
    orgNeeds: 'Founders covering CEO/CTO/CPO + starter research/build agents.',
    economicConsiderations: 'Track full manual delivery effort honestly; zero margin on pilot #1 is informative, not scalable.',
    readinessGate: 'First verified commercial outcome with actual cash collected (not nonbinding intent).',
    keyExperiments: ['Bounded 2-cycle paid pilot with explicit acceptance criteria', 'Buyer authority & approval path verification'],
  },
  {
    stage: 2,
    band: 'First Payment → $100K ARR',
    title: 'Early Traction ($100,000)',
    primaryCapability: 'Deliver repeatable customer value across comparable accounts.',
    capabilitiesToDevelop: ['Standardized onboarding & Time to First Value', 'Repeatable founder-led sales pitch', 'Delivery cost visibility'],
    customerDistributionReqs: '20 accounts @ $5K/yr or 100 @ $1K/yr via repeatable outbound, communities, and referrals.',
    keyRisks: ['Disguised custom consulting masquerading as product', 'Uncapped manual review eroding margin', 'Single-customer concentration'],
    orgNeeds: 'Core founders + evaluated product/delivery agents; resist premature executive hires.',
    economicConsiderations: 'Confirm positive unit contribution after AI inference, retries, and human review.',
    readinessGate: 'Repeatable value: independent buyers outside personal network achieve first value and repeat.',
    keyExperiments: ['Standardized offer without custom integrations', 'Input validation & eval fixes cutting review time by 50%'],
  },
  {
    stage: 3,
    band: '$100K → $1M ARR',
    title: 'Product-Market Fit ($1 Million)',
    primaryCapability: 'Establish repeatable acquisition, retention, and healthy unit economics.',
    capabilitiesToDevelop: ['Activation & mature cohort retention tracking', 'One proven primary distribution channel + one secondary', 'AI workflow reliability'],
    customerDistributionReqs: 'e.g., 100 accounts @ $10K/yr; reverse-engineered qualified pipeline (~400 opps @ 25% win).',
    keyRisks: ['Scaling paid acquisition before retention stabilizes', 'Founder onboarding bottleneck', 'Unmonitored AI cost spikes'],
    orgNeeds: 'Hands-on generalists (engineer, CS/implementation, or GTM generalist) hired strictly from data-backed bottlenecks.',
    economicConsiderations: 'Verify CAC payback, GRR/NRR by cohort, and break-even cushion.',
    readinessGate: 'Repeatable growth with retained cohorts and positive unit contribution.',
    keyExperiments: ['Primary vs. comparison channel CAC-per-retained-account test', 'Pricing tier packaging with explicit usage limits'],
  },
  {
    stage: 4,
    band: '$1M → $3M ARR',
    title: 'Repeatability ($3 Million)',
    primaryCapability: 'Scale without fragility or heroic founder intervention.',
    capabilitiesToDevelop: ['Shared organizational context & artifact handoffs', 'Dedicated customer success & reliability SLAs', 'Financial & cash discipline'],
    customerDistributionReqs: 'e.g., 300 accounts @ $10K/yr or 60 @ $50K/yr across 2+ resilient channels.',
    keyRisks: ['Treating founder time as free', 'Delivery margin erosion (50% vs 70% CM flips $300K surplus to deficit)', 'Siloed AI agents'],
    orgNeeds: 'Named functional owners; evaluate dedicated GTM or CS lead via 6-test Hiring Memo.',
    economicConsiderations: 'Stress-test rolling cash flow and contribution sensitivity to inference/support costs.',
    readinessGate: 'Scale without fragility: repeatable sales, onboarding, and quality run smoothly beyond founders.',
    keyExperiments: ['Cross-functional context architecture rollout', 'Expansion offer tested with existing retained accounts'],
  },
  {
    stage: 5,
    band: '$3M → $10M ARR',
    title: 'Growth ($10 Million)',
    primaryCapability: 'Repeat a cohesive system rather than heroic individuals.',
    capabilitiesToDevelop: ['Channel diversification', 'Enterprise-ready security & AI governance (NIST RMF)', 'Specialized GTM & delivery leadership'],
    customerDistributionReqs: 'e.g., 400 accounts @ $25K/yr or 200 @ $50K/yr with documented playbooks and partner ecosystems.',
    keyRisks: ['Premature multi-product distraction', 'Single-channel dependence', 'Governance or privacy incident'],
    orgNeeds: 'Dedicated leaders (Head of GTM/Sales, CS, Finance/Ops) only when complexity requires enterprise mandates.',
    economicConsiderations: 'Maintain >90% GRR / >100% NRR targets where applicable, disciplined capital allocation from surplus.',
    readinessGate: 'System repeatability verified across Market, Economics, Delivery, and Leadership gates.',
    keyExperiments: ['Second workflow expansion to existing customer base', 'Scoped partner/integration channel test'],
  },
  {
    stage: 6,
    band: '$10M → $30M ARR',
    title: 'Expansion ($30 Million)',
    primaryCapability: 'Controlled multi-segment, multi-channel, and portfolio expansion.',
    capabilitiesToDevelop: ['Segment-specific P&L and cohort visibility (no blended illusions)', 'Platform reliability & cost optimization', 'Executive talent systems'],
    customerDistributionReqs: 'e.g., 3,000 accounts @ $10K/yr or 600 @ $50K/yr across multiple validated segments.',
    keyRisks: ['Blended metrics hiding weak new segment economics', 'Cultural drift away from high agency', 'Coordination overhead'],
    orgNeeds: 'Cross-functional leadership team + Head of AI Operations governing enterprise agent fleets.',
    economicConsiderations: 'Separate cash flow, bookings, and recognized revenue strictly per product line and segment.',
    readinessGate: 'Controlled expansion: core segment stays healthy while new segment proves independent economics.',
    keyExperiments: ['Adjacent vertical beachhead with dedicated P&L', 'Self-improving enterprise evaluation pipeline'],
  },
  {
    stage: 7,
    band: '$30M → $100M+ ARR',
    title: 'Durable Scale ($100 Million)',
    primaryCapability: 'Compound durable multi-engine growth while remaining a learning organization.',
    capabilitiesToDevelop: ['Deep penetration + expansion + adjacent segments/geographies/products', 'Institutional knowledge compounding', 'Resilient governance'],
    customerDistributionReqs: 'e.g., 2,000 enterprise accounts @ $50K/yr or 10,000 @ $10K/yr with durable brand trust and ecosystem.',
    keyRisks: ['Bureaucracy extinguishing curiosity and agency', 'Regulatory/security failures at scale', 'Commoditization without proprietary workflow trust'],
    orgNeeds: 'Mature executive bench cultivating human judgment, agent architecture, and organizational learning.',
    economicConsiderations: 'Sustained profitability, strong free cash flow, and disciplined long-term R&D reinvestment.',
    readinessGate: 'Durable growth: compounding customer trust, strong economics, and continuous organizational self-improvement.',
    keyExperiments: ['Multi-product platform bundling', 'International market entry gate with localized compliance'],
  },
];

export const AUTHOR_PROFILE = {
  name: 'Satya Gunampalli',
  role: 'AI Transformation Leader, Enterprise Program Executive, Author & Mentor',
  photoUrl: './images/satya-gunampalli.jpg',
  coreMessage: 'Be curious. Take responsibility. Build something useful. Learn from the result. Keep improving.',
  bioParagraphs: [
    'Satya Gunampalli is an AI Transformation Leader, Technical Program Executive, Author, and Mentor with more than 30 years of experience leading complex enterprise technology programs, engineering transformations, and organizational modernization across Fortune 500 companies and mission-critical institutions.',
    'He is the Founder of G5InfoTech (focused on Enterprise AI Transformation, AI Agents, and Spec-Driven Engineering) and the Founder of Sunrise Foundation, dedicated to empowering lifelong learners, builders, and high-agency youth in the age of AI. His career spans leadership engagements with Capital One, Fidelity, the Federal Reserve Bank of New York, Toyota Connected / Ascendion, American Airlines, Sabre, Verizon, and OCC, grounded in an engineering foundation from BITS Pilani.',
    'Satya writes practical, execution-focused living playbooks designed to bridge the gap between human potential and AI-native execution — emphasizing high agency, customer value, disciplined experimentation, human accountability, and continuous improvement.',
  ],
  booksAndPlaybooks: [
    { title: 'The AI-Native Startup: From Curiosity to Company', focus: '16-chapter living playbook for building customer-funded startups with high agency and AI agents.' },
    { title: 'The Compounding Human', focus: 'Designing individual improvement flywheels that turn experience into mastery and value.' },
    { title: 'The Age of AI Agents', focus: 'From personal AI assistants to the AI-native enterprise architecture.' },
    { title: 'The AI-Native Enterprise', focus: 'Executive playbook for rewiring organizations around human-and-agent workflows.' },
    { title: 'Engineering Intelligence', focus: 'Blueprint for AI-native developer productivity and spec-driven software engineering.' },
    { title: 'Cultivating Human Potential in the Age of AI', focus: 'Project-based learning, human relationships, and high-agency education.' },
  ],
  links: [
    { label: 'Executive Profile & Portfolio', url: 'https://satya-ai-guru.github.io/profile/' },
    { label: 'G5InfoTech', url: 'https://www.g5infotech.com' },
    { label: 'Sunrise Foundation', url: 'https://sunrise-foundation.org' },
    { label: 'GitHub (@satya-ai-guru)', url: 'https://github.com/satya-ai-guru' },
  ],
};
