import type { ChapterData } from '../types/startup';

export const CHAPTERS_PART_2: ChapterData[] = [
  {
    number: 9,
    partNumber: 3,
    partTitle: 'Part III — From Idea to Product-Market Fit',
    title: 'Product-Market Fit',
    subtitle: 'Build a product customers would miss — and prove it with cohort evidence, not wishful charts.',
    openingHook:
      'Your first product is live, the interface looks sharp, and signups arrive every morning — yet many users never reach first value, some try once and vanish, and enthusiastic testers ask for more features without paying. You have a working product, but you still do not know if you have a business.',
    keyConcept:
      'Product-market fit is not a one-time celebration; it is an evidence-backed working judgment across six reinforcing dimensions: defined segment, activation (time to first value), retention at natural job cadence, willingness to pay/renew, voluntary advocacy, and dependable unit economics. Never declare PMF from vanity activity or immature cohorts.',
    whyItMatters:
      'In an AI product, a fluent answer can still be wrong — and optimizing for "time spent" can contradict a promise to save time. Measuring account-level cohorts, investigating churn, and clearly displaying uncertainty prevent premature scaling.',
    traditionalVsAiNative: [
      {
        dimension: 'Success Measurement',
        traditional: 'Vanity counts: total signups, features shipped, sessions, or raw AI outputs generated.',
        aiNative: 'Activation to verified first outcome, cadence-matched cohort retention (with gray immature cells), GRR/NRR, and full cost per outcome.',
      },
      {
        dimension: 'Product Iteration',
        traditional: 'Build whatever vocal prospects request next.',
        aiNative: 'Weekly Product Intelligence Review (CPO + CTO + CEO + AI analysts) running 1–2 bounded experiments with quality guardrails.',
      },
    ],
    visualFrameworkTitle: '6 PMF Evidence Dimensions & Persevere/Pivot/Park/Stop Gate',
    visualFrameworkSteps: [
      { label: 'Define Activation & Cadence', detail: 'Measure verified first outcome and elapsed Time to First Value with explicit denominators.' },
      { label: 'Track Mature Cohorts', detail: 'Separate observed periods from unobservable gray cells; retain raw counts alongside percentages.' },
      { label: 'Pair Behavior with Interviews', detail: 'Interview activated, repeat, churned, and paying users; separate statements from behavior.' },
      { label: 'Decide Objectively', detail: 'Choose Persevere, Pivot, Park, or Stop based on evidence — never sunk effort.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_09_image1.png',
        caption: 'Figure 9.1 — Mutually reinforcing evidence of customer value, repeat behavior, and commercial commitment.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_09_image2.png',
        caption: 'Figure 9.2 — Fictional account-level activation funnel with complete observation windows.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_09_image3.png',
        caption: 'Figure 9.3 — Hypothetical weekly cohort retention; gray cells are not yet observable.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_09_image4.png',
        caption: 'Figure 9.4 — Customer learning loop feeding product behavior, evaluations, and experiments.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_09_image5.png',
        caption: 'Figure 9.5 — Base the next commitment on evidence, not attachment to sunk effort.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Reading Tiny Early Pilot Numbers with Intellectual Honesty',
      isFictional: true,
      narrative:
        'Six eligible FlowPilot pilot accounts attempt onboarding. Four achieve a verified report in the target window (two struggle with unsupported input formats). Three of those four repeat the next weekly cycle (one relies on an existing dashboard). Two buyers say they would consider paying ongoing terms, but only one actually confirms a paid continuation.',
      keyNumbers: [
        '6 eligible pilots → 4 verified reports (67%) → 3 repeated next cycle → 1 confirmed paid continuation',
        'Arjun spots an unusual input pattern still triggering costly manual review minutes',
        'Explicit verdict: directional early learning ONLY — NOT general product-market fit',
      ],
      decision:
        'Focus strictly on teams with the supported format and recurring reconciliation pain; add evaluation tests for the costly input pattern and improve validation feedback.',
    },
    workshopType: 'ch9-pmf',
    workshopTitle: 'Product-Market Fit Evidence Dashboard',
    workshopDescription:
      'Inspect cohort retention (with explicit uncertainty flags for immature periods), evaluate all 8 PMF dimensions, compute GRR/NRR, and select an evidence-based Persevere/Pivot/Park/Stop decision.',
    templateIds: ['evaluation-checklist', 'product-roadmap', 'evidence-matrix'],
    masterPromptTitle: 'AI Product-Market Fit Analyst Master Prompt',
    masterPrompt: `Act as our product-market fit intelligence team. Our target segment is [segment], the core customer job is [job], and first meaningful value occurs when [activation event]. The natural usage cadence is [period]. Our authorized sources are [events, cohort counts, consented interviews, evaluation results, invoices, support records].

Validate metric definitions, event units, observation windows and denominators. Flag missing or immature cohorts; never invent data.

Compare activation, time to value, retention and repeat outcomes by relevant segment and account age. Show counts alongside rates and identify possible data-quality issues.

Summarize customer feedback with traceable evidence, including contradictory observations and nonresponse limitations. Distinguish statements from behavior and hypotheses.

Compare commercial behavior, customer outcomes, quality and full delivery cost. Separate paid pilots, recurring revenue, renewal and unconfirmed intent. Identify the biggest constraint and possible explanations without claiming causation prematurely.

Propose one or two bounded experiments with a human owner, baseline, success criteria, guardrails and a review date. Recommend persevere, pivot, park or stop with uncertainty and reasons. Do not contact customers or alter production without authorization.`,
    criticalReviewPrompt:
      'Challenge our claim that we have product-market fit. What is the strongest contrary evidence? Could apparent progress depend on discounts, founder intervention, or selection bias?',
    founderActions: [
      'Define your exact Activation Event, observation window, and natural usage cadence.',
      'Build a cohort retention table displaying raw counts alongside percentages and marking immature periods clearly.',
      'Interview 2 repeat users and 2 inactive/churned users about what actually happened.',
      'Select 1 bounded product improvement experiment with a clear quality guardrail.',
    ],
    evidenceRequired: [
      'Account-level activation and repeat-use cohorts with explicit denominators.',
      'Traceable customer feedback separating statements from actual renewal/payment.',
      'Documented Persevere/Pivot/Park/Stop decision with uncertainty clearly stated.',
    ],
    reflectionQuestions: [
      'Are we measuring genuine customer outcomes, or merely product activity?',
      'Which hard blocker (data handling, accuracy failure, or delivery cost) cannot be averaged away?',
      'What evidence over the next 30 days would convince us to pivot or stop?',
    ],
    authorQuote: 'The founder’s job is not to persuade the dashboard; it is to make customer value dependable.',
  },
  {
    number: 10,
    partNumber: 4,
    partTitle: 'Part IV — Turning the Product into a Business',
    title: 'First Customers and Revenue',
    subtitle: 'Sales is a structured learning process — and customer relationships remain a human responsibility.',
    openingHook:
      'You have a working product and encouraging design partners, yet no dependable path from conversations to cash collected. Many builders feel uncomfortable selling and hope customers will discover them — but hope is not a commercial system.',
    keyConcept:
      'Build founder-led sales across four learning milestones (0→1, 1→10, 10→30, 30→100 paying accounts) using strict pipeline exit evidence that separates nonbinding intent, proposals, invoices, and actual cash collected. Use AI agents to research accounts, draft truthful outreach, and analyze conversion constraints — while founders own every promise, send approval, and relationship.',
    whyItMatters:
      'Customers buy a verified outcome, not the sophistication of your AI agents. Closing a sale creates an obligation to deliver — so you must balance pipeline conversion with human onboarding capacity and truthful scope boundaries.',
    traditionalVsAiNative: [
      {
        dimension: 'Outreach & Prospecting',
        traditional: 'High-volume cold message blasts or ad-hoc unstructured selling.',
        aiNative: 'AI account research with verified public context + small batches of concise, honest human-approved outreach.',
      },
      {
        dimension: 'Pipeline Integrity',
        traditional: 'Counting verbal enthusiasm or proposals as revenue.',
        aiNative: 'Strict 7-stage exit evidence separating Intent, Invoiced, Cash Collected, Delivered, and Retained.',
      },
    ],
    visualFrameworkTitle: 'Founder-Led Sales Loop (0 → 10 → 100 Customers)',
    visualFrameworkSteps: [
      { label: '0 → 1 First Buyer', detail: 'Prove one qualified buyer outside personal favors pays for a defined bounded outcome.' },
      { label: '1 → 10 Pattern', detail: 'Confirm similar buyers purchase for similar reasons with repeatable demos and offers.' },
      { label: '10 → 30 Standardization', detail: 'Standardize discovery, proposal, onboarding handoff, and value reviews without heroic founder effort.' },
      { label: '30 → 100 Economics & Capacity', detail: 'Verify cohort conversion math, onboarding hours capacity, and renewal before scaling volume.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_10_image1.png',
        caption: 'Figure 10.1 — The first 100 customers are a sequence of learning objectives, not a guarantee.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_10_image2.png',
        caption: 'Figure 10.2 — Commercial loop from relevant prospect to delivered value and learning.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_10_image3.png',
        caption: 'Figure 10.3 — Fictional founder-led sales funnel measured on one eligible cohort.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_10_image4.png',
        caption: 'Figure 10.4 — Virtual sales agents accelerate prep while founders own trust and authorization.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_10_image5.png',
        caption: 'Figure 10.5 — Sales commitments carried through onboarding, verified outcome, and renewal.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Selling a Standardized Two-Cycle Pilot Without Scope Creep',
      isFictional: true,
      narrative:
        'Maya narrows prospecting strictly to operations teams with FlowPilot’s supported input format and recurring reconciliation pain. Lena prepares a truthful demo tracing approved exceptions to a human-reviewed report. Arjun confirms input limits. One qualified buyer signs and pays for a bounded two-cycle pilot; two decline (one has an adequate tool, one lacks data approval).',
      keyNumbers: [
        '1 new bounded paid pilot closed; 2 transparent losses logged with exact reasons',
        '0 unsupported integrations promised to chase declined prospects',
        'Illustrative reverse funnel: 2.5% conversion requires 400 qualified contacts for 10 paid accounts',
      ],
      decision:
        'Compare post-delivery effort, cost, and outcome against the first pilot to confirm repeatability, and ask a satisfied customer for one voluntary introduction.',
    },
    workshopType: 'ch10-sales',
    workshopTitle: 'Founder-Led Sales & First 10 Customers Workspace',
    workshopDescription:
      'Manage your strict exit-evidence sales pipeline (separating Intent, Invoiced, and Cash Collected), generate honest outreach drafts, log buyer objections, and track your First 10 Customers Challenge.',
    templateIds: ['ideal-customer-profile', 'sales-pipeline', 'discovery-call-agenda', 'outreach-templates', 'sales-proposal'],
    masterPromptTitle: 'AI Founder-Led Sales Master Prompt',
    masterPrompt: `Act as our founder-led sales assistant. We serve [target segment] with [verified value proposition]. Our initial offer is [scope, price, constraints and evaluation]. Our available channels are [authorized channels], approved context is [customer evidence, product limits, pipeline and terms], and our human commercial owner is [name].

Define prospect eligibility, useful business context and evidence of a relevant problem. Suggest an initial prospecting list using only appropriate sources; clearly mark uncertainty.

Draft concise, truthful outreach and discovery questions tailored to verified context. Never fabricate familiarity, testimonials, customer outcomes or personalized facts. Respect declines and communication preferences. Do not send messages without authorization.

Prepare a discovery and demo plan that tests problem, buyer, urgency, alternatives, permission and scope. Draft a bounded offer using only approved pricing and terms. Escalate any unverified capability or commitment.

Maintain account stages using actual exit evidence and next actions. Distinguish nonbinding intent, accepted terms, invoicing, payment and delivery. Expose stale opportunities and missing data.

Analyze counts, conversion, sales cycle, acquisition effort, customer success and renewal. Identify the largest constraint and propose a bounded next experiment with owner, criteria and review date.`,
    criticalReviewPrompt:
      'Challenge our pipeline and revenue claims. Which prospects are truly qualified? Are we counting collected cash or nonbinding intent? Can we actually deliver first value at our current capacity?',
    founderActions: [
      'Write a concrete bounded first paid offer specifying outcome, price, customer effort, and explicit exclusions.',
      'Build a list of 20 verified eligible prospects and send a small human-reviewed batch of honest discovery messages.',
      'Log every discovery call, objection, and loss reason with exact exit evidence.',
      'Audit onboarding hours per customer so you never sell obligations faster than you can deliver.',
    ],
    evidenceRequired: [
      'Sales pipeline clearly separating nonbinding intent, invoices, and actual cash collected.',
      'Logged objection & loss record informing offer or ICP refinement.',
      'Sales-to-Customer-Success handoff capturing verified first value and renewal checkpoints.',
    ],
    reflectionQuestions: [
      'Which part of my sales funnel has the sharpest drop-off — replies, discovery qualification, or proposal close?',
      'Have I promised any capability that engineering has not verified or product has not accepted?',
      'What concrete customer outcome would make a satisfied buyer gladly introduce us to a peer?',
    ],
    authorQuote: 'A proposal is not a sale, and a high volume of generated messages is not a sales outcome.',
  },
  {
    number: 11,
    partNumber: 4,
    partTitle: 'Part IV — Turning the Product into a Business',
    title: 'Distribution',
    subtitle: 'Make distribution part of product strategy — not an afterthought after launch.',
    openingHook:
      'Two small teams build equally capable products with AI engineering agents. One launches and waits for website visitors. The other knows where target buyers already gather, publishes genuinely useful tools and checklists, builds trusted community relationships, and measures every channel by retained paying accounts.',
    keyConcept:
      'Distribution is a repeatable system connecting a specific audience to a verified outcome across five stages: Discover → Evaluate → Purchase → Activate → Return/Recommend. Prioritize channels transparently using a 6-criterion scorecard (Audience Access 25%, Trust & Intent 20%, Acquisition Economics 20%, Testability 15%, Capacity 10%, Resilience 10%) and run 1 primary + 1 comparison experiment at a time.',
    whyItMatters:
      'A cheap visitor who never reaches customer value costs more in aggregate than a qualified introduction that purchases and stays. Never let AI agents spam communities, fabricate case studies, or auto-increase ad spend without human authorization.',
    traditionalVsAiNative: [
      {
        dimension: 'Content & Reach',
        traditional: 'High-volume generic AI-generated blog slop chasing raw clicks and impressions.',
        aiNative: 'Evidence-backed checklists, calculators, and honest walkthroughs verified by domain owners and measured by qualified buyers.',
      },
      {
        dimension: 'Channel Testing',
        traditional: 'Spreading budget across 8 channels at once with unattributed vanity metrics.',
        aiNative: 'Bounded 2-week primary + comparison tests tracking full CAC (including founder time) per retained paying customer.',
      },
    ],
    visualFrameworkTitle: '5-Stage Customer Distribution Journey & Channel Scorecard',
    visualFrameworkSteps: [
      { label: 'Map Discovery Behavior', detail: 'Interview buyers on how they actually search, evaluate trust, and choose alternatives.' },
      { label: 'Score 10 Candidate Channels', detail: 'Compare outbound, content, communities, partners, PLG, search, referrals, marketplaces, events, and paid.' },
      { label: 'Run Bounded Experiments', detail: 'Test 1 primary + 1 comparison channel with hard budget caps, stop conditions, and human claim approval.' },
      { label: 'Measure Cost per Retained Buyer', detail: 'Include founder effort and tools in CAC; advance, refine, park, or stop based on retained value.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_11_image1.png',
        caption: 'Figure 11.1 — Distribution connects discovery, trust, purchase, first value, and repeat behavior.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_11_image2.png',
        caption: 'Figure 11.2 — Four complementary distribution motions.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_11_image3.png',
        caption: 'Figure 11.3 — Content distribution improves through customer evidence, not publishing volume.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_11_image4.png',
        caption: 'Figure 11.4 — Voluntary product distribution loop connecting realized value to new discovery.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_11_image5.png',
        caption: 'Figure 11.5 — Bounded AI-enabled GTM team with human claim and budget approvals.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Focused Outbound vs. Community Traceability Checklist',
      isFictional: true,
      narrative:
        'FlowPilot runs two small comparison experiments: Maya conducts focused founder-led outreach to relevant operations teams, while Lena publishes a practical source-traceability checklist in a permitted specialist community and Arjun verifies all technical claims. Outbound generates 3 qualified conversations and 1 paid pilot; the checklist sparks genuine questions and 1 discovery call (0 payments yet in window).',
      keyNumbers: [
        'Channel scorecard: Founder-led outbound 82/100 | Specialist community 77/100 | Broad paid ads 50/100',
        'Illustrative CAC comparison: Outbound $267/retained vs. Content $400/retained vs. Partners $400/retained',
        'Simple payback example: $400 CAC / $300 monthly contribution = 1.33 months',
      ],
      decision:
        'Repeat focused outbound with comparable buyers, improve the checklist from real community questions, and postpone broad paid ads until conversion and retention strengthen.',
    },
    workshopType: 'ch11-distribution',
    workshopTitle: 'Distribution Strategy Laboratory',
    workshopDescription:
      'Compare all 10 distribution channels on the 6-criterion weighted scorecard, run bounded channel experiments, and compute true CAC per retained paying customer.',
    templateIds: ['gtm-canvas', 'channel-experiments', 'referral-strategy', 'content-plan'],
    masterPromptTitle: 'AI Distribution and Growth Master Prompt',
    masterPrompt: `Act as our AI-native go-to-market experimentation team. Our customer segment is [segment], the verified job and value proposition are [evidence], and our commercial offer is [scope, price and limitations]. Our resources, approved channels, authorized context and permissions are [constraints].

Map how target customers discover alternatives, evaluate trust and make a buying decision. Propose realistic channels including founder-led outbound, content, search, communities, partners, product-led mechanisms and paid tests. Link evidence and mark uncertainties.

Compare channel hypotheses using audience access, trust, testability, acquisition economics, capacity and resilience. Recommend a small primary and comparison experiment with rationale, owner, budget, timeframe, success criteria and stop conditions.

Draft useful resources, honest messages, landing-page content or partner proposals based on approved product context. Do not invent testimonials, metrics, endorsements or customer details. Respect permissions and communication preferences. Do not publish, contact people or spend without authorization.

Design measurement for eligible reach, qualified actions, purchases, activation, acquisition cost and retained value. Distinguish assisted interactions and account duplicates. Record actual outcomes and unavailable data without fabrication.

Review results, challenge favorable interpretations, identify constraints and propose the next bounded test. Recommend advance, refine, park or stop with evidence. Do not independently change the product, commercial terms or budget.`,
    criticalReviewPrompt:
      'Which channel is reaching people who can actually benefit and buy — versus generating empty traffic or unattributed interest? What is our true cost per retained paying account?',
    founderActions: [
      'Score all 10 candidate distribution channels using the 6-criterion weighted scorecard.',
      'Select 1 primary channel and 1 small comparison experiment with explicit budget caps and stop rules.',
      'Create 1 genuinely useful customer artifact (checklist, template, or calculator) with verified claims.',
      'Track full acquisition cost (spend + tools + founder hours) per retained paying customer.',
    ],
    evidenceRequired: [
      'Channel prioritization matrix grounded in buyer discovery interviews.',
      'At least 1 completed bounded channel experiment with raw counts, spend, and retained-value tracking.',
      'Human approval workflow verifying every public claim and outreach list.',
    ],
    reflectionQuestions: [
      'Where do our best-fit buyers already seek trusted advice when this problem hurts?',
      'Which channel risks platform dependence, policy shifts, or trust erosion if we over-automate it?',
      'How can we make sharing or referring genuinely helpful to existing customers?',
    ],
    authorQuote: 'Think about distribution when you choose an idea, not after you spend months building it.',
  },
  {
    number: 12,
    partNumber: 4,
    partTitle: 'Part IV — Turning the Product into a Business',
    title: 'Business Models and Economics',
    subtitle: 'Think like the owner of a sustainable business from your very first economic unit.',
    openingHook:
      'Imagine reaching 100 paying customers at $500/month ($50,000 MRR), only to discover that AI model calls, failed-run retries, custom support, and founder review hours consume almost every dollar. If each additional customer increases your losses, more distribution makes the problem larger — not smaller.',
    keyConcept:
      'Price the verified customer outcome rather than token costs, and measure the complete variable cost of AI delivery (model calls + retries + tools/infra + direct human review + support). Clearly separate Actual Records from Hypothetical Scenarios across Gross Margin, Contribution Margin, CAC Payback, conservative LTV (2/6/12-month), Monthly Break-even, and Rolling Cash Flow.',
    whyItMatters:
      'Using AI does not create profitability automatically. LTV is a planning hypothesis, not money in the bank — and revenue recognized on a spreadsheet is never a substitute for actual cash timing reconciled against bank records.',
    traditionalVsAiNative: [
      {
        dimension: 'Margin Structure',
        traditional: 'Classic SaaS assumed near-zero marginal serving cost (~80–90% gross margin).',
        aiNative: 'AI inference, retries, tool orchestration, and human quality review create material variable costs that must be monitored per account and outlier.',
      },
      {
        dimension: 'Financial Planning',
        traditional: 'Optimistic hockey-stick projections built for fundraising decks.',
        aiNative: 'Downside/Base/Upside unit scenarios, sensitivity tests on AI cost spikes, and rolling 3-month cash timing.',
      },
    ],
    visualFrameworkTitle: 'AI-Native Unit Economics & Cash Sustainability Model',
    visualFrameworkSteps: [
      { label: 'Align Model to Value', detail: 'Choose subscription, usage, outcome, or productized service with meaningful usage boundaries.' },
      { label: 'Audit Full Delivery Cost', detail: 'Include AI API, failed retries, infra, direct human review minutes, and direct support.' },
      { label: 'Check Contribution & Break-Even', detail: 'Contribution = Price − Direct Delivery − Other Variable; Break-even = ceil((Fixed + Acq) / Contribution).' },
      { label: 'Stress-Test Cash & Downside', detail: 'Model rolling collections vs. payments and test what happens if AI costs rise $50/account.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_12_image1.png',
        caption: 'Figure 12.1 — Hypothetical monthly account economics ($500 rev, $150 direct, $350 gross, $320 contribution).',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_12_image2.png',
        caption: 'Figure 12.2 — Measure cost across the entire delivery workflow, including retries and review.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_12_image3.png',
        caption: 'Figure 12.3 — Illustrative monthly break-even at 50 active accounts ($16K fixed / $320 contribution).',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_12_image4.png',
        caption: 'Figure 12.4 — Forecast actual timing of cash collections and payments separately from profit.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_12_image5.png',
        caption: 'Figure 12.5 — Sustainable reinvestment loop driven by retained value and economic surplus.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Catching a Margin-Destroying Custom Format Request',
      isFictional: true,
      narrative:
        'FlowPilot models a $500/month subscription for 4 weekly reporting cycles: $35/cycle direct cost ($8 model+retries + $5 infra + $15 direct review + $7 support) × 4 + $10 hosting = $150 direct cost (70% gross margin), minus $30 other variable = $320 contribution (64% CM). When a buyer asks to bundle an unsupported format requiring heavy manual reconciliation, Maya refuses to fold it into the standard price.',
      keyNumbers: [
        'Base scenario (100 accts @ $500): $50K rev, $32K contrib, $16K fixed, $4K acq → +$12,000/mo surplus',
        'Downside (60 accts @ $450, $240 var): −$6,400/mo deficit',
        'Break-even: 50 accounts before acquisition (63 accounts including $4,000/mo acquisition)',
      ],
      decision:
        'Keep standardized package boundaries strict, track high-cost outlier accounts weekly, and verify real contribution across multiple cycles before scaling.',
    },
    workshopType: 'ch12-economics',
    workshopTitle: 'Business Models & Unit Economics Calculator',
    workshopDescription:
      'Model Subscription, Usage, and Productized Service economics with full AI inference, retry, and human review costs — explicitly toggling between Actual Data and Hypothetical Scenarios.',
    templateIds: ['pricing-model', 'unit-economics-calculator', 'revenue-simulator', 'operating-cost-model'],
    masterPromptTitle: 'AI Economic Analyst Master Prompt',
    masterPrompt: `Act as our startup economic intelligence assistant. Our business model is [model], product package is [scope and price], and customer segment is [segment]. Use only these approved sources: [customer counts, invoices, collections, recurring revenue, delivery costs, acquisition records and fixed expenses]. Our current stage, cash constraints and quality thresholds are [context].

Reconcile the relevant period and customer units. Distinguish quoted offers, accepted terms, invoices, earned revenue, recurring run rate and cash. Flag missing or conflicting data; do not invent amounts or accounting treatment.

Calculate per-account or per-outcome revenue, direct delivery cost, gross margin, other variable costs and contribution using clearly stated definitions. Include AI retries, tools, human effort and support without double counting.

Compare acquisition cohorts and retained customers; calculate CAC and simple payback where inputs are valid. Model lifetime contribution using explicit conservative scenarios rather than unsupported lifetime predictions.

Construct downside, base and upside scenarios, plus a rolling cash view using collection and payment timing. Show break-even assumptions, sensitivity to usage and review costs, and any unmodeled items.

Identify the largest verified economic constraint and propose a bounded improvement or price experiment with quality guardrails and review date. Do not approve spending, payments, invoices, pricing changes or commercial commitments without authorization.`,
    criticalReviewPrompt:
      'What cost or obligation might be missing from our unit model? Are we confusing revenue with cash, or gross margin with contribution? Could cutting review costs damage customer trust?',
    founderActions: [
      'Calculate your exact per-customer variable cost including AI retries, tools, human review minutes, and support.',
      'Separate Actual Observed Figures from Hypothetical Scenario Assumptions in your financial workspace.',
      'Calculate your monthly break-even account count and run a downside stress test (+$50/acct AI cost).',
      'Build a 3-month rolling cash timing forecast reconciled against actual payment schedules.',
    ],
    evidenceRequired: [
      'Unit economics breakdown per delivered customer outcome (with no omitted human review or retry costs).',
      'Downside, base, and upside monthly operating scenarios.',
      'Rolling 3-month cash forecast distinguishing billed invoices from actual cash collections.',
    ],
    reflectionQuestions: [
      'Which single customer account currently consumes disproportionate support or AI inference cost, and why?',
      'At our real contribution margin, how many active accounts do we need to cover fixed expenses sustainably?',
      'Are we offering "unlimited" usage anywhere that could expose us to uncapped inference losses?',
    ],
    authorQuote: 'Using AI does not make a business profitable automatically; sustainable unit economics do.',
  },
  {
    number: 13,
    partNumber: 5,
    partTitle: 'Part V — Building and Scaling the AI-Native Company',
    title: 'Designing the AI-Native Organization',
    subtitle: 'Design the company itself as one coherent human-and-agent operating system.',
    openingHook:
      'Each founder now uses AI agents productively, yet misalignment creeps in: a sales assistant promises an unroadmapped feature, a product agent analyzes stale interview notes, and a coding agent builds from an obsolete spec. The team looks busy and AI-enabled, but the organization is not operating as one system.',
    keyConcept:
      'Build an AI-native organization across three reinforcing levels — Individual Founder Workbenches, Team Agentic Workflows, and Shared Organizational Context & Controls — connected by authoritative company memory, versioned artifact handoffs with stable IDs, NIST AI RMF-aligned governance, and production-grade workflow monitoring.',
    whyItMatters:
      'An AI-native organization does not remove humans wherever possible; it deliberately pairs human judgment and accountability with bounded agent leverage. Avoid automating broken processes, and never treat a model-generated recommendation as authorization.',
    traditionalVsAiNative: [
      {
        dimension: 'Organizational Memory',
        traditional: 'Siloed department folders and individual chat histories.',
        aiNative: '6-domain authoritative context architecture distinguishing temporary working memory from durable verified company records.',
      },
      {
        dimension: 'Cross-Functional Handoffs',
        traditional: 'Ad-hoc Slack messages where sales promises drift from engineering specs.',
        aiNative: 'Explicit artifact handoffs with stable IDs (Sales → Product → Engineering → Release → Support).',
      },
    ],
    visualFrameworkTitle: '5-Layer AI-Native Organizational Reference Architecture',
    visualFrameworkSteps: [
      { label: 'Direction & Ownership', detail: 'Goals, metrics, responsibility matrix, and approval thresholds owned by leadership.' },
      { label: 'End-to-End Workflows', detail: '5 core outcomes (Understand Demand, Deliver Value, Acquire, Retain, Operate) with contracts.' },
      { label: 'Shared Context & Memory', detail: '6 authoritative domains with version control, freshness rules, and least-privilege access.' },
      { label: 'Controls & Observability', detail: 'Evaluations, spend/retry limits, audit logs, incident pause switches, and weekly reviews.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_13_image1.png',
        caption: 'Figure 13.1 — 5-layer reference architecture with governance and evaluation across every layer.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_13_image2.png',
        caption: 'Figure 13.2 — Workflow contract linking trigger, context, execution, verification, and durable record.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_13_image3.png',
        caption: 'Figure 13.3 — Cross-functional work travels through approved artifacts, not scattered chats.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_13_image4.png',
        caption: 'Figure 13.4 — Risk-proportionate autonomy progression.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_13_image5.png',
        caption: 'Figure 13.5 — Human, agent, and organizational flywheels reinforcing through customer outcomes.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Closing the Loop Across Sales, Product, and Engineering',
      isFictional: true,
      narrative:
        'FlowPilot creates one shared workspace: Maya owns commercial records, Lena owns customer evidence & product specs, Arjun owns technical & cost records. When a prospect asks for a new source format, Maya logs it without promising. A product agent links it to prior evidence; Lena checks prevalence; Arjun runs a synthetic feasibility test and uncovers inconsistent fields. Maya returns with a truthful scope, and the approved decision updates the shared context for every future agent.',
      keyNumbers: [
        '6 authoritative shared knowledge domains with named owners',
        'Illustrative workflow audit: 18/20 completed ($20 API + $150 review = $9.44/accepted result)',
        '0 unverified sales promises leaked into production expectations',
      ],
      decision:
        'Prioritize clarity of shared context and handoff artifacts over building an elaborate custom multi-agent platform.',
    },
    workshopType: 'ch13-org',
    workshopTitle: 'AI-Native Organizational Architecture Designer',
    workshopDescription:
      'Map your Human + Agent org architecture, audit your 6 Shared Context layers, define cross-functional handoff contracts, and verify NIST-aligned governance controls.',
    templateIds: ['workflows-template', 'knowledge-map', 'risk-register', 'okrs-template'],
    masterPromptTitle: 'AI-Native Organization Architect Master Prompt',
    masterPrompt: `Act as our AI-native startup organization architect. Our company serves [segment] with [verified value proposition]. Our stage, team, goals and operating constraints are [context]. Our approved records are [responsibility matrix, product specifications, evidence, agent registry, systems, security boundaries and metrics].

Map the end-to-end workflows that create customer and business value. Identify human owners, triggers, inputs, outputs, handoffs, decisions, delays and rework using actual evidence; mark what is unknown.

Recommend improvements at three levels: individual founder workbenches, team agentic workflows and shared organizational context/services. Propose the smallest effective design before adding technology.

Define shared knowledge sources, versions, access limits, retrieval requirements, task state and handoff artifacts. Do not copy sensitive data into general memory or grant tools broader access than needed.

Propose agent work contracts, required evaluations, approval levels, spend and retry limits, observability and failure escalation. Identify where deterministic logic or qualified human expertise is needed instead of AI.

Create a prioritized 30-day experiment plan with named human owners, baseline, customer or business outcome, cost and quality guardrails. Show how verified learning updates people, agent workflows and organizational knowledge. Do not change permissions, deploy systems or commit expenses without authorization.`,
    criticalReviewPrompt:
      'Where are our agents relying on stale context or ambiguous handoffs? What happens if an agent output is wrong, repeated, or unavailable?',
    founderActions: [
      'Map all 6 authoritative knowledge domains and assign one human owner and refresh rule to each.',
      'Define explicit cross-functional handoffs (Sales → Product → Engineering → CS) using approved artifacts.',
      'Audit every active agent workflow against the 7 Governance Control Areas (access, data, eval, limits, logs, incidents, review).',
      'Eliminate one broken manual step before adding any new automation.',
    ],
    evidenceRequired: [
      'Completed Context Architecture Map with named owners and access boundaries.',
      'Documented cross-functional handoff contract with stable IDs.',
      'Workflow health review tracking completion rate, rework cost, and critical blockers.',
    ],
    reflectionQuestions: [
      'Are we treating personal AI chat histories as company memory instead of curating durable verified records?',
      'Which handoff between functions currently causes the most customer confusion or rework?',
      'Could a simple deterministic script or checklist replace an unreliable agent workflow?',
    ],
    authorQuote: 'Optimize for verified customer outcomes, not the number of agents on an org chart.',
  },
  {
    number: 14,
    partNumber: 5,
    partTitle: 'Part V — Building and Scaling the AI-Native Company',
    title: 'Hiring and Leadership Evolution',
    subtitle: 'Hire capabilities, not titles — and compare workflow fixes and agents before adding fixed headcount.',
    openingHook:
      'Paying customers are arriving and founders have become the bottleneck across onboarding, features, support, and sales. Before copying a traditional startup org chart or handing out C-suite titles, pause and ask what exact capability is missing and whether the bottleneck needs workflow redesign, an agent, a specialist, or a full-time leader.',
    keyConcept:
      'Follow the 5-step Hiring Decision Sequence: (1) Diagnose the bottleneck using real operating data, (2) Simplify or remove unnecessary work, (3) Test bounded AI agent support, (4) Compare specialist/fractional options, and (5) Hire full-time only when sustained complexity, judgment, and economics justify it. Select for high agency, domain judgment, and AI-agent leadership via structured work samples.',
    whyItMatters:
      'The goal is not minimum headcount — it is the right blend of people, agents, and workflows. Never compare an agent’s rough draft to a human’s finished deliverable, never use unpaid production work as an interview test, and never hire a senior CMO or CRO prematurely to outsource founder market learning.',
    traditionalVsAiNative: [
      {
        dimension: 'Hiring Triggers',
        traditional: 'Hire based on revenue milestones, fundraising rounds, or prestige org charts.',
        aiNative: 'Hire strictly from verified operating bottlenecks after testing workflow redesign and agent leverage.',
      },
      {
        dimension: 'Candidate Assessment',
        traditional: 'Résumés and unstructured interviews rewarding polished talk.',
        aiNative: 'Weighted 6-criterion scorecard + synthetic bounded work sample + live debrief auditing how they direct and verify AI agents.',
      },
    ],
    visualFrameworkTitle: '5-Step Hiring Decision Sequence & Stage Leadership Map',
    visualFrameworkSteps: [
      { label: 'Diagnose Constraint', detail: 'Prove the recurring bottleneck with operating metrics and root-cause analysis.' },
      { label: 'Redesign & Test Agents', detail: 'Strip waste and test bounded agent prep against the exact same quality bar.' },
      { label: 'Compare Capacity Options', detail: 'Weigh internal reassignment, specialist/contractor, fractional leader, and full-time economics.' },
      { label: 'Outcome Charter & 30/60/90', detail: 'Define measurable 90-day outcomes, decision rights, agent workbench, and onboarding gates.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_14_image1.png',
        caption: 'Figure 14.1 — Hiring begins with a constrained business outcome and compares alternatives first.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_14_image2.png',
        caption: 'Figure 14.2 — Leadership evolves with validated demand, repeatability, and operating complexity.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_14_image3.png',
        caption: 'Figure 14.3 — Illustrative capability map (reporting reflects real business needs, not prestige).',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_14_image4.png',
        caption: 'Figure 14.4 — Evaluate demonstrated capability, not just a résumé or polished AI deliverable.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_14_image5.png',
        caption: 'Figure 14.5 — Develop people and workflows together using customer outcomes as feedback.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Testing a Scoped Implementation Specialist Before Hiring Full-Time',
      isFictional: true,
      narrative:
        'FlowPilot has paying customers, but onboarding eats up Lena, Arjun, and Maya’s week while new prospects wait for demos. First they simplify onboarding with a standard checklist and agent-assisted config prep, cutting effort dramatically. Yet customers still need human operational coaching. Rather than hiring a CMO or executive, they bring in a scoped implementation specialist with an explicit knowledge-transfer plan.',
      keyNumbers: [
        'Illustrative math: Founder process $6K/mo internal effort → Redesign + agent $2.8K/mo → Full-time lead $10K/mo loaded',
        'At 70% CM, full-time hire requires >$14.3K/mo incremental retained/new revenue to break even',
        'Decision: scoped specialist first, then review full-time CS vs. distribution hire on evidence',
      ],
      decision:
        'Test the capability with a bounded specialist engagement and keep Maya close to customer conversations until repeatability is proven.',
    },
    workshopType: 'ch14-hiring',
    workshopTitle: 'Hiring & Leadership Evolution Studio',
    workshopDescription:
      'Diagnose business bottlenecks, compare Human vs. Agent vs. Fractional vs. Full-Time capacity economics, build Candidate Scorecards, and craft Outcome-Based 30/60/90 Onboarding Plans.',
    templateIds: ['hiring-decision-matrix', 'candidate-scorecard', 'outcome-charter', 'onboarding-plan'],
    masterPromptTitle: 'AI-Native Talent Architect Master Prompt',
    masterPrompt: `Act as an AI-native startup talent and operating-model architect. Our startup serves [customer segment]. Our product and business model are [description]. Current team responsibilities are [roles and decision owners]. Our validated outcomes, workflow metrics, economic constraints and recurring bottlenecks are [evidence]. Help us decide the next capability to build, not merely the next title to hire.

Identify the three most important business constraints. Distinguish observed facts from assumptions and propose measurements for missing evidence.

Decompose the relevant work into tasks, judgment, customer relationships, risk and accountability. Identify what to stop, streamline or perform through bounded agents.

Compare internal reassignment, agent redesign, advisor, external specialist, fractional leader and full-time hire. Explain cost, quality, supervision, continuity and risks using clearly stated assumptions.

Recommend the most promising next experiment or role. If a person is needed, draft an outcome charter, decision boundaries, role-specific assessment rubric and realistic work sample.

Develop a 30/60/90-day onboarding plan with evidence of customer or business impact, quality and team learning. Specify review triggers, escalation and how the role might evolve.

Challenge the proposed decision from the perspective of the CEO, CTO, CPO, a customer and an existing employee. Identify conditions that would change your recommendation.`,
    criticalReviewPrompt:
      'Which assumption, if wrong, would make this hire premature? Which capability truly cannot be delegated to an agent, and can we sustain the loaded cost if demand slows?',
    founderActions: [
      'Complete a Hiring Decision Canvas for your top operational bottleneck before opening any job posting.',
      'Run a 2-week workflow simplification + agent test to measure how much friction disappears without hiring.',
      'Draft a one-sentence customer outcome test: "If this person succeeds, which customer metric improves?"',
      'Prepare a synthetic, non-production work sample and 6-criterion scorecard before interviewing.',
    ],
    evidenceRequired: [
      'Operating data documenting a persistent bottleneck after workflow cleanup.',
      'Apples-to-apples economic comparison of agent, specialist/fractional, and full-time options.',
      'Written Outcome Charter with 30/60/90-day evidence gates.',
    ],
    reflectionQuestions: [
      'What knowledge must the company retain internally even if a contractor or agent executes tasks?',
      'Are we evaluating how candidates verify and challenge AI outputs, or merely admiring polished AI-written samples?',
      'Is a "Chief" title genuinely matched by an enterprise-wide mandate right now?',
    ],
    authorQuote: 'The size of the team should follow the demands of the business, not the ambition of the founders.',
  },
  {
    number: 15,
    partNumber: 5,
    partTitle: 'Part V — Building and Scaling the AI-Native Company',
    title: 'Scaling from Zero to $100 Million',
    subtitle: 'Build a company that deserves to grow — and earn every stage gate with evidence.',
    openingHook:
      'A hundred-million-dollar business is not simply a one-million-dollar business multiplied by one hundred. Each revenue band introduces qualitatively new challenges in customer segments, distribution, product architecture, leadership, and financial risk — and a small profitable company can itself be an extraordinary outcome.',
    keyConcept:
      'Navigate seven illustrative revenue stages (First Paying Customer → $100K → $1M → $3M → $10M → $30M → $100M ARR) using strict financial definitions (Revenue vs. Cash vs. Bookings vs. MRR vs. ARR vs. Contribution), reverse pipeline math, opening-to-closing ARR bridges (GRR & NRR), and four mandatory stage gates: Market, Economics, Delivery, and Leadership.',
    whyItMatters:
      'All revenue scenarios are illustrative planning tools, never guarantees or obligations. A stage gate is a decision to earn, not a deadline to hit — and choosing to "Maintain Scale" and serve a profitable niche exceptionally well is a valid, strategic victory.',
    traditionalVsAiNative: [
      {
        dimension: 'Growth Philosophy',
        traditional: 'Blitzscale headcount and burn capital chasing top-line ARR headlines.',
        aiNative: 'Earn each stage gate across Customer Value, Distribution, Economics, and Organization before expanding complexity.',
      },
      {
        dimension: 'Revenue Intelligence',
        traditional: 'Blended averages hiding deteriorating cohorts or rising variable AI costs.',
        aiNative: 'Cohort-level ARR bridges, reverse qualified-opportunity sensitivity math, and rolling cash forecasts.',
      },
    ],
    visualFrameworkTitle: '7 Illustrative Revenue Stages & 4 Evidence Gates',
    visualFrameworkSteps: [
      { label: 'Stages 1–2 ($0 → $100K)', detail: 'First verified commercial outcome → repeatable value without disguised custom consulting.' },
      { label: 'Stages 3–4 ($100K → $3M)', detail: 'Repeatable growth engine → scale without fragility or heroic founder bottlenecks.' },
      { label: 'Stages 5–6 ($3M → $30M)', detail: 'Multi-channel repeatability → controlled multi-segment and product portfolio expansion.' },
      { label: 'Stage 7 ($30M → $100M+)', detail: 'Durable multi-engine growth governed by Market, Economics, Delivery, and Leadership gates.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_15_image1.png',
        caption: 'Figure 15.1 — Seven illustrative revenue stages and the primary capability to develop.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_15_image2.png',
        caption: 'Figure 15.2 — Acquisition is only the start; activation, retention, and expansion compound value.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_15_image3.png',
        caption: 'Figure 15.3 — Illustrative pipeline math (400 opps × 25% win × $10K = $1M new ARR).',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_15_image4.png',
        caption: 'Figure 15.4 — Fictional ARR bridge ($1.0M opening − $100K churn + $150K expansion + $250K new = $1.3M).',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_15_image5.png',
        caption: 'Figure 15.5 — Growth operating intelligence informing capacity allocation.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_15_image6.png',
        caption: 'Figure 15.6 — Scale decisions require Market, Economics, Delivery, and Leadership evidence.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Modeling Three Possible Futures — and Testing Just One Next Step',
      isFictional: true,
      narrative:
        'FlowPilot models three illustrative futures: (1) Focused Niche: 300 accounts × $10K = $3M ARR; (2) Deeper Enterprise Offer: 200 accounts × $50K = $10M ARR; (3) Multi-Segment Platform: 2,000 accounts × $50K = $100M ARR. Rather than betting the company on the biggest number, they run one bounded experiment: offer a second workflow to existing satisfied customers.',
      keyNumbers: [
        'Illustrative $3M scale check: 70% CM yields +$300K surplus; 50% CM flips to −$300K deficit',
        'Pipeline sensitivity for $1M new ARR: 400 opps @ 25% win vs. 667 opps @ 15% win',
        'ARR Bridge example: 90% GRR, 105% NRR ($1.0M → $1.3M closing ARR)',
      ],
      decision:
        'Choose the next piece of evidence (paid demand and margin for a second workflow), not a speculative 5-year destination.',
    },
    workshopType: 'ch15-scaling',
    workshopTitle: 'Zero to $100M Interactive Revenue Growth Roadmap',
    workshopDescription:
      'Explore all 7 illustrative revenue stages, inspect readiness gates and risks per stage, compute reverse pipeline math, and model your opening-to-closing ARR bridge.',
    templateIds: ['revenue-simulator', 'okrs-template', 'risk-register'],
    masterPromptTitle: 'Revenue Growth Architect Master Prompt',
    masterPrompt: `Act as my AI-native startup growth architect. Our current stage is [stage], business model is [model], customer segment and offer are [details]. Our actual customer evidence, active subscriptions, realized pricing, funnel, retention, delivery costs, cash and team capacity are [records]. Our next goal is [milestone and horizon]. Help us identify the highest-value growth constraint and a credible path to test it.

Separate observed evidence from assumptions and unknowns; identify missing or inconsistent metric definitions.

Create downside, base and upside customer/pricing scenarios. Distinguish recurring run rate, recognized revenue, bookings and cash. Reconcile the opening-to-closing ARR bridge.

Work backward to approximate qualified opportunities, conversion, customer size and market reach needed. Identify sensitivity to churn, sales cycle and average price.

Estimate delivery capacity, variable cost, contribution and cash timing using supplied assumptions. Flag omitted costs and risks rather than making unsupported claims.

Identify the current constraint and recommend a bounded experiment across product, channel, retention, pricing or agent-enabled delivery. Define success and stop criteria.

Propose a 30/60/90-day roadmap with accountable human owners, approved agent tasks, quality gates and weekly review metrics. Include continue, revise, pause and maintain-scale alternatives.`,
    criticalReviewPrompt:
      'Which assumptions are doing the most work in our growth scenario? Could customer concentration, declining retention, rising AI costs, or slow cash collections invalidate the plan?',
    founderActions: [
      'Identify your exact current revenue stage and audit all 4 readiness gates (Market, Economics, Delivery, Leadership).',
      'Reconcile Revenue, Cash Collected, Bookings, MRR, ARR, and Contribution using exact definitions.',
      'Work backward from your next milestone to calculate required qualified opportunities at both base and downside win rates.',
      'Choose one dominant growth constraint and define a 30-day bounded experiment.',
    ],
    evidenceRequired: [
      'Reconciled ARR bridge (Opening − Churn/Contraction + Expansion + New = Closing) with GRR & NRR.',
      'Serviceable market sanity check showing whether current pricing & segment can support the target stage.',
      'Recorded growth decision: Accelerate, Improve, Explore Different Path, or Maintain Scale.',
    ],
    reflectionQuestions: [
      'What healthy business size genuinely matches our goals — without confusing ambition with obligation?',
      'What single operational or economic system would break first if our customer count doubled?',
      'Are blended metrics hiding weak retention inside our newest customer cohort?',
    ],
    authorQuote: 'You do not need to decide today whether you are building a $3M or $100M company; decide what you need to learn next.',
  },
  {
    number: 16,
    partNumber: 5,
    partTitle: 'Part V — Building and Scaling the AI-Native Company',
    title: 'Building a Self-Improving Company',
    subtitle: 'Build an engine for learning, not just a product — and launch your first 90 days.',
    openingHook:
      'Entrepreneurship cannot be learned completely before you begin; you develop the capability by acting, reflecting, and acting again. The most important question when finishing this book is simple: what real-world action will you put on your calendar today?',
    keyConcept:
      'Unite Three Interconnected Improvement Flywheels — Human Improvement (agency, expertise, judgment), AI Agent Improvement (context, skills, evaluations), and Organizational Improvement (workflows, knowledge, governance) — linked through real customer outcomes and operated via a lightweight weekly rhythm and adaptable 90-day plan.',
    whyItMatters:
      'Better humans build better agents; better agents help humans learn and execute more effectively; together they create organizations that adapt continuously. An honest decision to revise, pause, or stop based on evidence is a badge of founder judgment, not defeat.',
    traditionalVsAiNative: [
      {
        dimension: 'Company Evolution',
        traditional: 'Static annual strategy decks and ad-hoc heroics.',
        aiNative: 'Weekly Friday reviews updating all three flywheels — human skill, agent evaluation, and shared organizational practice.',
      },
      {
        dimension: 'Execution Horizon',
        traditional: 'Over-engineered 3-year roadmaps divorced from customer feedback.',
        aiNative: 'Adaptable 90-Day Startup Challenge (Discover → Build & Validate → Sell & Learn) with Days 85–90 Continue/Revise/Pause/Stop gate.',
      },
    ],
    visualFrameworkTitle: 'The Three Interconnected Improvement Flywheels',
    visualFrameworkSteps: [
      { label: 'Human Flywheel', detail: 'Develop curiosity, agency, taste, judgment, relationships, and leadership one weekly skill at a time.' },
      { label: 'AI Agent Flywheel', detail: 'Turn verified failures into better context, skills, contracts, and held-out evaluation tests.' },
      { label: 'Organization Flywheel', detail: 'Observe → Reflect → Experiment → Verify → Embed verified learning into shared company practice.' },
      { label: 'Customer Value Center', detail: 'Real customer outcomes and retention anchor all three loops so efficiency never produces waste.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_16_image1.png',
        caption: 'Figure 16.1 — The Three Interconnected Improvement Flywheels anchored by customer value.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_16_image2.png',
        caption: 'Figure 16.2 — Improvement becomes organizational when verified learning updates shared practice.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_16_image3.png',
        caption: 'Figure 16.3 — Lightweight 5-folder shared startup workspace.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_16_image4.png',
        caption: 'Figure 16.4 — Three phases of an adaptable first 90 days.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_16_image5.png',
        caption: 'Figure 16.5 — Strengthen behavioral evidence rather than counting positive comments.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_16_image6.png',
        caption: 'Figure 16.6 — Weekly cadence for a sustainable learning and execution loop.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Running the Weekly Three-Flywheel Cadence at Any Stage',
      isFictional: true,
      narrative:
        'Maya, Arjun, and Lena apply the exact same weekly learning rhythm whether testing their first 5 buyers or scaling workflows. They present a standardized offer to five comparable operations buyers, log paid commitments alongside refusals, inspect onboarding time and delivery costs, choose one dominant constraint, and log one human, one agent, and one organizational improvement every Friday.',
      keyNumbers: [
        '5 comparable eligible buyers tested with identical pilot offer criteria',
        '3 flywheel improvements logged every Friday (Human + Agent + Organization)',
        'Days 85–90 Gate: explicit Continue, Revise, Pause, or Stop decision backed by evidence',
      ],
      decision:
        'Keep the weekly rhythm lightweight and sustainable; never rewrite past hypotheses retroactively — record dated amendments and preserve the learning.',
    },
    workshopType: 'ch16-flywheels',
    workshopTitle: 'Self-Improving Company Command Center & Three Flywheels',
    workshopDescription:
      'Explore the interactive Three Interconnected Improvement Flywheels, log this week’s Human, Agent, and Organizational improvements, and lock in your First Founder Commitment.',
    templateIds: ['plan-90-day', 'weekly-sprint-planner', 'daily-action-tracker', 'retrospective-template', 'progress-dashboard'],
    masterPromptTitle: 'The AI Founder Chief-of-Staff Prompt',
    masterPrompt: `Act as my AI-native startup chief of staff and learning partner. My idea or current business is [description]. My experience, available time, constraints and team are [context]. My current stage, customer evidence, business measures and approved artifacts are [records]. Help me build a sustainable 90-day execution and improvement system.

Summarize our current understanding of the customer, problem, offer and business model. Separate verified facts from assumptions, unknowns and contradictory evidence.

Identify the highest-risk assumption or business constraint. Propose a bounded experiment, intended outcome, acceptance criteria, cost and time limits, and a responsible human owner.

Create a weekly plan using my available capacity. Specify tasks appropriate for agents and tasks requiring human judgment, conversation, approval or specialist expertise.

Draft the necessary working artifacts, referencing approved sources and recording assumptions. Do not use unnecessary sensitive information or take external action without authorization.

Review results against the original criteria. Identify what improved, what failed, what remains unknown and whether to continue, revise, pause or stop.

Suggest one improvement to my personal capability, one to the agent workflow and one to our shared operating practices. Produce a concise weekly review and next commitment.`,
    criticalReviewPrompt:
      'Using only verified records and clearly labeled assumptions, prepare my next weekly review: actual outcomes, customer evidence, decisions owed, quality/risk concerns, cost/capacity, one prioritized experiment, and one action for my next working session.',
    founderActions: [
      'Create or initialize your private Startup Workspace today.',
      'Write one real problem to explore and one falsifiable assumption to test.',
      'Schedule your first conversation with a real potential user or buyer.',
      'Log one improvement across all three flywheels (Human, Agent, Organization) in your Friday review.',
      'Invite a trusted accountability partner (with their consent) to receive a short weekly summary.',
    ],
    evidenceRequired: [
      'Completed First Founder Commitment with action date and review date.',
      'Active 90-Day Startup Challenge initialized to your stage and weekly hours.',
      'At least one Friday Weekly Review capturing verified outcomes and all three flywheel improvements.',
    ],
    reflectionQuestions: [
      'What did I intend to accomplish this week vs. what actually happened?',
      'What changed in my understanding because of real customer evidence?',
      'What single improvement to myself, my agents, and my shared workflow will compound most next week?',
    ],
    authorQuote: 'The journey from curiosity to company starts with you.',
  },
];
