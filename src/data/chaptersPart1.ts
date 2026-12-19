import type { ChapterData } from '../types/startup';

export const CHAPTERS_PART_1: ChapterData[] = [
  {
    number: 1,
    partNumber: 1,
    partTitle: 'Part I — Becoming an AI-Native Founder',
    title: 'The Greatest Entrepreneurial Opportunity of Our Time',
    subtitle: 'Shrink the distance between curiosity and execution — without confusing speed for demand.',
    openingHook:
      'Every week, someone notices a painful process at work: chasing data across five tools, reconciling spreadsheets, and building an essential report by hand. Historically, turning that observation into a business meant months of capital, hiring, and planning. Today, a high-agency founder directing AI agents can map workflows, talk to customers, prototype with synthetic data, and test willingness to pay in days.',
    keyConcept:
      'An AI-native startup is a small, high-agency team supported by AI agents that continuously transforms customer problems into valuable solutions and uses evidence to decide what to do next. The unit of progress is a completed learning loop, not a completed feature.',
    whyItMatters:
      'When AI makes building software dramatically faster, building a product is no longer a sufficient competitive moat. Customer insight, distribution, trust and reliability, and learning speed become the real differentiators — and speed at a first draft is not the same as speed to a reliable outcome.',
    traditionalVsAiNative: [
      {
        dimension: 'Work Design',
        traditional: 'Human-led departments and sequential specialist handoffs.',
        aiNative: 'Workflows deliberately designed for human direction and bounded agent execution from day one.',
      },
      {
        dimension: 'Context & Memory',
        traditional: 'Knowledge scattered across ad-hoc docs and individuals’ heads.',
        aiNative: 'Shared, permissioned company context and explicit work contracts.',
      },
      {
        dimension: 'Quality Control',
        traditional: 'Periodic human reviews after large batches of work.',
        aiNative: 'Evaluations, source traceability, and human approval gates built directly into workflows.',
      },
      {
        dimension: 'Learning Loop',
        traditional: 'Occasional retrospectives detached from daily tooling.',
        aiNative: 'Customer evidence continuously updates instructions, tests, context, and workflows.',
      },
    ],
    visualFrameworkTitle: 'The AI-Native Startup Operating Model',
    visualFrameworkSteps: [
      { label: 'People Define Mission', detail: 'Founders own vision, customer relationships, judgment, and final accountability.' },
      { label: 'Shared Context Aligns Work', detail: 'Customer evidence, product specs, decisions, and boundaries stay versioned and accessible.' },
      { label: 'Agents Execute Bounded Work', detail: 'Clear trigger, inputs, tools, cost limits, and verification criteria per workflow.' },
      { label: 'Customer Evidence Drives Improvement', detail: 'Real behavior, acceptance rate, rework, and unit economics guide every iteration.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_01_image1.png',
        caption: 'Figure 1.1 — The unit of progress is a completed learning loop, not a completed feature.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_01_image2.png',
        caption: 'Figure 1.2 — Founders provide direction; agents execute defined workflows; customers provide evidence.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_01_image3.png',
        caption: 'Figure 1.3 — Product capability is necessary; insight, distribution, trust, and learning turn it into durable value.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Narrowing from a Platform Pitch to a Testable Workflow',
      isFictional: true,
      narrative:
        'Maya (operations), Arjun (engineering), and Lena (product design) resist jumping straight into an "all-purpose AI operations platform." Using a research agent while strictly separating facts from hypotheses, they narrow to small operations teams manually compiling weekly exception reports. They speak with 8 potential users: 3 describe the problem as costly, 2 have adequate workarounds, and 3 have other priorities. Several call a generalized platform "interesting," but nobody offers to buy it.',
      keyNumbers: [
        '8 potential users interviewed (3 painful, 2 workarounds, 3 low priority)',
        '1 synthetic-data demo built with traceable source links and human approval',
        '1 credible conditional willingness-to-pay signal for a bounded pilot',
      ],
      decision:
        'Log remaining uncertainties (data integration permissions, budget approval, actual time saved, repeatability) instead of declaring product-market fit.',
    },
    workshopType: 'ch1-opportunity',
    workshopTitle: 'Opportunity Exploration & AI Leverage Workshop',
    workshopDescription:
      'Compare Traditional vs. AI-Native economics, calculate real AI leverage (including rework traps!), and complete your First Entrepreneurial Action Worksheet.',
    templateIds: ['opportunity-canvas', 'problem-inventory', 'founder-journal'],
    masterPromptTitle: 'Opportunity Exploration Partner',
    masterPrompt: `Act as my opportunity discovery partner. I am considering [problem or idea] for [potential customer segment]. My experience and constraints are [background, time, skills, budget]. Help me decide whether this idea deserves a small, evidence-based experiment.

Identify the customer, buyer, current workflow, alternatives and likely sources of value. Do not assume demand or willingness to pay.

Separate verified facts, assumptions and unknowns; identify sources I should consult and where evidence is missing.

Propose five neutral customer interview questions and three small experiments that can challenge the highest-risk assumptions.

Suggest what can be delegated to agents, what I must validate personally, and the cost and quality limits for each task.

Return a ranked list of uncertainties, a seven-day action plan and explicit continue, revise or stop decision criteria.`,
    criticalReviewPrompt:
      'Where am I confusing an impressive AI prototype or polite praise with genuine evidence of a costly customer problem?',
    founderActions: [
      'Write a one-page Opportunity Brief separating verified facts, assumptions, and unknowns.',
      'Identify one bounded research task for an AI agent and one customer action you must do personally.',
      'Schedule at least one real customer conversation within the next 7 days.',
      'Define one low-cost experiment with explicit continue, revise, or stop criteria.',
    ],
    evidenceRequired: [
      'Clearly articulated customer problem and specific initial segment.',
      'Top three unproven assumptions ranked by business risk.',
      'At least one concrete real-world customer conversation or bounded test scheduled.',
    ],
    reflectionQuestions: [
      'What recurring workflow friction have you personally observed that costs people measurable time or money?',
      'Where could AI speed lure you into building features faster instead of learning faster?',
      'If tools bridge the distance from idea to prototype, what human qualities will make your venture valuable?',
    ],
    authorQuote: 'Curiosity becomes valuable when it leads to action.',
  },
  {
    number: 2,
    partNumber: 1,
    partTitle: 'Part I — Becoming an AI-Native Founder',
    title: 'Developing the High-Agency Founder Mindset',
    subtitle: 'The first company you must build is yourself.',
    openingHook:
      'Two people notice the exact same broken workflow. One says, "Someone ought to fix that." The other studies it that evening, speaks with an affected user the next day, and runs a small test by Friday. Neither has more permission or certainty — the difference is high agency.',
    keyConcept:
      'High agency is taking responsible ownership of the next concrete step without waiting for perfect conditions or external permission. Combined with deliberate curiosity, first-principles thinking, intellectual humility, and AI fluency, it powers a personal improvement flywheel.',
    whyItMatters:
      'Technology lowers execution barriers, but it cannot supply purpose, customer care, human trust, judgment, or accountability. Your confidence in an idea should grow with evidence — not with the number of hours you have invested in it.',
    traditionalVsAiNative: [
      {
        dimension: 'Missing Skills',
        traditional: 'Wait months to hire specialists or enroll in long courses before acting.',
        aiNative: 'Tie time-boxed applied learning directly to a weekly customer outcome, assisted by AI tutors and mentors.',
      },
      {
        dimension: 'Handling Uncertainty',
        traditional: 'Write static multi-year business plans pretending uncertainty is solved.',
        aiNative: 'Write beliefs as falsifiable hypotheses and run reversible low-cost tests first.',
      },
      {
        dimension: 'AI Fluency',
        traditional: 'Ad-hoc prompting and accepting fluent text at face value.',
        aiNative: 'Intent specification, context selection, bounded delegation, independent verification, and accountability.',
      },
    ],
    visualFrameworkTitle: 'The Founder Personal Improvement Flywheel',
    visualFrameworkSteps: [
      { label: 'Explore Broadly & Deeply', detail: 'Notice recurring frustrations across domains and observe real workflows with permission.' },
      { label: 'Commit Weekly Practice', detail: 'Select 1 significant startup outcome and 1 personal capability to strengthen each week.' },
      { label: 'Act & Test Reality', detail: 'Take reversible real-world actions while protecting integrity, rest, and relationships.' },
      { label: 'Reflect & Adapt', detail: 'Compare intended vs. actual results every Friday with a trusted peer or mentor.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_02_image1.png',
        caption: 'Figure 2.1 — High agency becomes visible through repeated actions and learning.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_02_image2.png',
        caption: 'Figure 2.2 — Make uncertainty explicit and choose a reversible test before an irreversible commitment.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_02_image3.png',
        caption: 'Figure 2.3 — The founder’s personal improvement flywheel.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Turning a Data-Approval Blocker into a Reversible Learning Test',
      isFictional: true,
      narrative:
        'When FlowPilot’s interested prospect cannot share live operational data without formal approval, team tension rises: Arjun wants to build a full integration to impress them, while Lena worries they still do not understand the buyer’s workflow. Maya reframes the impasse: "What do we need to learn before we invest in an integration?"',
      keyNumbers: [
        '0 unauthorized customer files touched',
        '1 realistic synthetic dataset built with clear accuracy criteria',
        '1 buyer call scheduled specifically on acceptance criteria, price, and data authorization',
      ],
      decision:
        'Refuse to promise premature integrations; test value with a synthetic-data demo while confirming who actually owns data approval.',
    },
    workshopType: 'ch2-mindset',
    workshopTitle: 'High-Agency Founder Readiness Assessment',
    workshopDescription:
      'Rate 10+ core founder capabilities (self-reported reflection, never a rigid personality label) and generate an individualized weekly improvement plan.',
    templateIds: ['founder-self-assessment', 'personal-development-plan', 'accountability-agreement'],
    masterPromptTitle: 'Your Founder Development Coach',
    masterPrompt: `Act as my constructive founder coach. My opportunity is [describe it]. My available time and constraints are [describe them]. My self-assessment and evidence are [provide them]. Help me improve my agency, exploration, learning, execution and AI fluency while protecting integrity, rest and relationships.

Identify the two most useful development areas and explain the observed evidence for each. Ask questions where information is missing.

Design a one-week practice plan linked to my actual startup work, including one customer-facing action and one AI-assisted task with a quality gate.

Help define success criteria, time limits and a simple reflection log. Challenge my assumptions without making unsupported claims.

At the end of the week, help me review actual results, choose one change and revise my next action.`,
    criticalReviewPrompt:
      'Where am I using "learning" or tool tweaking as comfortable avoidance instead of taking a real customer-facing step?',
    founderActions: [
      'Complete the Founder Readiness self-assessment and select exactly 2 priority capabilities for the next 30 days.',
      'Tie one learning goal to a concrete customer-facing deadline this week.',
      'Invite one trusted peer or mentor to challenge your self-assessment with real evidence.',
      'Log your first Friday reflection comparing intended vs. actual outcomes.',
    ],
    evidenceRequired: [
      'Completed self-assessment with 2 chosen development priorities backed by examples.',
      'At least one customer-facing action taken without waiting for perfect information.',
      'First weekly reflection logged in your Founder Journal.',
    ],
    reflectionQuestions: [
      'What did I avoid doing this week because I felt I lacked permission or complete certainty?',
      'Which assumption about my idea would be most painful — and most valuable — to disprove right now?',
      'How am I protecting sustainable rest, relationships, and integrity while building?',
    ],
    authorQuote: 'High agency is the ability to turn intention into responsible action.',
  },
  {
    number: 3,
    partNumber: 1,
    partTitle: 'Part I — Becoming an AI-Native Founder',
    title: 'Becoming a Manager of AI Agents',
    subtitle: 'Move from ad-hoc prompting to directing an evaluated, bounded AI workforce.',
    openingHook:
      'After a week of customer interviews, messy notes, competitor links, and prototype bugs pile up. Instead of spending two days manually formatting documents, you direct four specialized agents — research organizer, assumption critic, spec drafter, and independent reviewer — while you inspect evidence and own every consequential decision.',
    keyConcept:
      'Managing AI agents requires the same management rigor as leading humans: clear intent specification, curated trusted context, explicit Agent Work Contracts, artifact-based handoffs, staged autonomy earned through evaluation, cost discipline (counting human rework!), and clear human ownership.',
    whyItMatters:
      'An attractive output is not necessarily a good output. If an AI task takes $8 in API calls plus 4 hours of human rework, it costs more than doing the job manually. Autonomy must be earned through verified performance within strict boundaries.',
    traditionalVsAiNative: [
      {
        dimension: 'Task Assignment',
        traditional: 'Casual one-off prompts in disconnected chat threads.',
        aiNative: 'Versioned 10-field Agent Work Contracts specifying outcome, context, tools, limits, and acceptance criteria.',
      },
      {
        dimension: 'Coordination',
        traditional: 'Copy-pasting chat outputs manually between tools.',
        aiNative: 'Ordered artifact handoffs (Research → Product → Build → Review → Founder).',
      },
      {
        dimension: 'Safety & Trust',
        traditional: 'Relying on prompt text alone to prevent mistakes.',
        aiNative: 'Least-privilege tool permissions, untrusted-data isolation, and human approval gates.',
      },
    ],
    visualFrameworkTitle: 'The 5-Layer Agent Stack & Delegation Loop',
    visualFrameworkSteps: [
      { label: 'Model & Harness', detail: 'Model generates capabilities; harness manages tools, state, checkpoints, retries, and stop rules.' },
      { label: 'Tools, Skills & Context', detail: 'Authoritative company brief, evidence, specs, and reusable skills — never untrusted input as instructions.' },
      { label: 'Evaluation & Cost Math', detail: 'Verify accuracy, grounding, completeness, safety, and full cost per accepted output (incl. human review).' },
      { label: 'Staged Autonomy', detail: 'Progress from Draft Only → Bounded Action → Monitored Execution only after proven reliability.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_03_image1.png',
        caption: 'Figure 3.1 — Illustrative 5-layer agent stack under human direction.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_03_image2.png',
        caption: 'Figure 3.2 — The delegation loop connecting intent, context, execution, and evaluation.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_03_image3.png',
        caption: 'Figure 3.3 — Ordered multi-agent workflow exchanging inspectable artifacts.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_03_image4.png',
        caption: 'Figure 3.4 — Staged autonomy model requiring evidence of quality and controls.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Catching Defects with a 5-Case Evaluation Harness',
      isFictional: true,
      narrative:
        'FlowPilot builds its first managed Research → Product → Build → Review workflow using synthetic data. Their Review Agent tests every draft against 5 deliberate cases: (1) ordinary exception, (2) duplicate record, (3) missing data, (4) conflicting status, and (5) unauthorized field. The first build passes only 3 of 5 — duplicating a record and failing to flag a missing field.',
      keyNumbers: [
        '3 of 5 cases passed on first run → release blocked',
        '5 of 5 cases passed after Arjun logged defects, updated instructions, and retested',
        '$83 AI-assisted cost vs. $200 manual benchmark (illustrative weekly workflow)',
      ],
      decision:
        'Approve the demo strictly for a clearly labeled synthetic-data prospect review; forbid real customer data until security and access gates pass.',
    },
    workshopType: 'ch3-agents',
    workshopTitle: 'AI Agent Management Studio',
    workshopDescription:
      'Design full 10-field Agent Work Contracts using 7 preconfigured startup templates (Research, Product, Engineering, Marketing, Sales, CS, Operations) and track evaluations.',
    templateIds: ['agent-charter', 'context-requirements', 'workflow-contract', 'agent-evaluation', 'agent-registry'],
    masterPromptTitle: 'Delegate an Outcome',
    masterPrompt: `You are my [agent role]. The outcome is [desired result] for [audience], so that [business purpose]. Use only [authorized context and tools]. The work is limited to [scope, budget and time]. Produce [artifact and format] and verify it against [acceptance criteria]. Do not perform actions outside the permitted scope.

Begin by identifying missing context and material uncertainties. Propose a short plan; proceed with permitted low-risk work, record assumptions and preserve sources. Pause for approval when scope, cost, access or consequences require it. Return the completed artifact, tests or verification performed, unresolved issues, estimated or measured cost, and recommended next step.`,
    criticalReviewPrompt:
      'Does this agent workflow actually produce higher accepted quality at lower total cost (including my review time) than a simpler script or human checklist?',
    founderActions: [
      'Inventory your recurring weekly tasks and select 1 bounded task to delegate via a written Agent Work Contract.',
      'Create a clean trusted context brief separating verified facts from hypotheses.',
      'Test your agent on 5 representative cases (including a missing input and an edge case) and record the acceptance rate.',
      'Explicitly define which external actions require your direct human approval.',
    ],
    evidenceRequired: [
      'At least 1 registered AI agent with an owner, context boundaries, and acceptance criteria.',
      'Evaluation log showing actual pass/fail results, rework time, and cost per accepted output.',
      'Documented failure converted into an improved instruction or test case.',
    ],
    reflectionQuestions: [
      'Which task am I tempted to automate that actually requires my personal customer judgment?',
      'Where did an agent sound confident while producing subtle factual or grounding errors?',
      'How will I ensure untrusted emails or customer files cannot hijack an agent’s instructions?',
    ],
    authorQuote: 'Better agents begin with better human judgment.',
  },
  {
    number: 4,
    partNumber: 2,
    partTitle: 'Part II — Finding the People and the Opportunity',
    title: 'Finding the Right Idea and the Right Problem',
    subtitle: 'Stop waiting for lightning; run a systematic, evidence-aware opportunity funnel.',
    openingHook:
      'Now that AI agents let you build prototypes rapidly, deciding what is worth building matters more than how to build it. Compare an ambitious "AI platform for every company" against a narrow workflow tool for small operations teams compiling weekly exception reports: the second creates a fast, concrete path to real customer evidence.',
    keyConcept:
      'Treat idea discovery as a disciplined portfolio funnel: observe recurring costly problems across 2–3 domains, frame problems before proposing solutions, analyze real alternatives (including spreadsheets and doing nothing), size markets bottom-up, and compare candidates using a transparent weighted scorecard where red flags cannot be averaged away.',
    whyItMatters:
      'An AI-generated idea is a hypothesis, not an opportunity proven by the market. A high numerical scorecard total never proves customer demand — and a documented decision to stop a weak idea saves months of wasted building.',
    traditionalVsAiNative: [
      {
        dimension: 'Idea Generation',
        traditional: 'Brainstorming solutions in isolation and chasing broad TAM headlines.',
        aiNative: 'AI Opportunity Discovery Engine scanning costly workflows, alternatives, and constraints with strict source reliability tags.',
      },
      {
        dimension: 'Evaluation Rigor',
        traditional: 'Gut feel or inflated top-down market percentages ("1% of $10B").',
        aiNative: 'Bottom-up account × price math plus an 8-criterion evidence-aware scorecard with hard red-flag blockers.',
      },
    ],
    visualFrameworkTitle: 'The 5-Level Evidence Ladder & 8-Criterion Scorecard',
    visualFrameworkSteps: [
      { label: 'Frame the Problem First', detail: 'Assess frequency, severity, current alternatives, budget owner, and switching consequences.' },
      { label: 'Check Founder-Market Fit', detail: 'Evaluate domain understanding, customer access, execution capability, motivation, and constraints.' },
      { label: 'Model Bottom-Up Economics', detail: 'Explicitly calculate eligible accounts × realistic annual price (never invent customer counts).' },
      { label: 'Score Transparently & Flag Blockers', detail: 'Weight 8 criteria (100%) while blocking ideas with infeasible data, legal barriers, or unreachable buyers.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_04_image1.png',
        caption: 'Figure 4.1 — Opportunity discovery moves from broad observation to evidence-backed decisions.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_04_image2.png',
        caption: 'Figure 4.2 — A practical customer problem map.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_04_image3.png',
        caption: 'Figure 4.3 — Hypothetical bottom-up market sizing using annual customer revenue.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_04_image4.png',
        caption: 'Figure 4.4 — Evidence strength ladder (payment still does not prove retention or profitable economics).',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Scoring Three Candidates and Picking One Narrow Beachhead',
      isFictional: true,
      narrative:
        'Maya, Lena, and Arjun evaluate three adjacent opportunities: (A) Weekly exception-report preparation (77/100), (B) General personal productivity assistant (56/100), and (C) Compliance audit evidence collection (60/100). Two more ops managers confirm painful weekly reporting, one already has an adequate dashboard, and one would consider a pilot if source traceability is proven.',
      keyNumbers: [
        'Idea A (Weekly exception reports): 77/100 → Advance to narrow validation',
        'Idea C (Audit evidence): 60/100 → Park (authorization & domain expertise unclear)',
        'Idea B (General productivity): 56/100 → Park (too broad, weak buyer urgency)',
      ],
      decision:
        'Advance weekly exception reporting as the beachhead hypothesis; defer follow-up coordination and park audit preparation.',
    },
    workshopType: 'ch4-ideas',
    workshopTitle: 'Idea Exploration & Evaluation Lab',
    workshopDescription:
      'Log problems in your discovery journal, compare multiple startup ideas using transparent adjustable weights, flag non-negotiable blockers, and promote winners to Customer Discovery.',
    templateIds: ['problem-inventory', 'idea-evaluation-matrix', 'opportunity-canvas', 'market-research-brief'],
    masterPromptTitle: 'The Opportunity Discovery Engine',
    masterPrompt: `Act as my opportunity discovery research team. My expertise and constraints are [context]. Explore [industry or problem space] for narrowly defined customer problems. I am looking for measurable value, a reachable buyer, plausible delivery economics and legitimate distribution channels, not just interesting technology.

Identify recurring problems and candidate segments; distinguish direct observations, published evidence and hypotheses. Cite verifiable sources and dates where available.

For each candidate, map the current job, alternatives, buyer, consequences, distribution hypothesis, founder-market fit and material constraints.

Estimate a bottom-up market using explicitly stated inputs and scenarios. Do not invent customer counts, prices or adoption rates. Flag missing evidence.

Use the weighted scorecard from Section 7; qualify ratings with evidence and mark unknowns. Propose the smallest next experiments and reasons an idea might fail.

Return a ranked, source-linked opportunity register, a shortlist of candidates worth testing, and a 14-day discovery plan. Do not contact people or perform actions without authorization.`,
    criticalReviewPrompt:
      'Am I treating a high idea scorecard score or an AI research summary as proof of demand, and what red flag could invalidate this opportunity immediately?',
    founderActions: [
      'Record at least 3 recurring customer problems in your Problem Discovery Journal without prescribing a solution.',
      'Score at least 2 competing ideas with transparent weights and explicit evidence confidence labels.',
      'Document every existing alternative customers use today (including spreadsheets and doing nothing).',
      'Select one narrow beachhead hypothesis and define a 14-day discovery experiment.',
    ],
    evidenceRequired: [
      'Opportunity register with at least 2–3 compared problems and documented alternatives.',
      'Evidence confidence tags separating direct observations from hypotheses.',
      'Explicitly listed red flags and one decisive next customer test.',
    ],
    reflectionQuestions: [
      'Why would a busy buyer switch away from their current workaround right now?',
      'Which criterion on my idea scorecard currently rests on pure assumption rather than observed behavior?',
      'Am I willing to park or stop my favorite idea if real customer evidence contradicts it?',
    ],
    authorQuote: 'Build what people value, not simply what AI makes possible.',
  },
  {
    number: 5,
    partNumber: 2,
    partTitle: 'Part II — Finding the People and the Opportunity',
    title: 'Finding Exceptional Co-Founders',
    subtitle: 'Choose partners through shared real work — never friendship, résumés, or AI hype alone.',
    openingHook:
      'Aspiring founders often spend months hunting for the perfect idea and only days deciding who to build with. Yet an idea can pivot and a product can be rewritten, while co-founder alignment shapes every hard decision when customers say no or commitments slip.',
    keyConcept:
      'Assemble the smallest complementary founding team covering Market & Business, Product & Learning, and Technology & Trust. Evaluate prospective partners progressively through 7 candid conversations, an evidence-based weighted scorecard, and a bounded 30-day working trial before making long-term equity commitments.',
    whyItMatters:
      'AI agents can multiply output, but they cannot supply integrity, shared accountability, or human judgment under conflict. Never average away dishonesty, broken commitments, or mismatched values — and always evaluate the relationship separately from the commercial prospects of the idea.',
    traditionalVsAiNative: [
      {
        dimension: 'Team Sizing',
        traditional: 'Recruit co-founders to fill conventional headcount gaps or make entrepreneurship feel less lonely.',
        aiNative: 'Map 3-month capability gaps first; decide whether to learn, use bounded agents, hire a specialist, or add a true co-founder.',
      },
      {
        dimension: 'Evaluation Method',
        traditional: 'Coffee chats, résumés, and verbal excitement.',
        aiNative: 'Structured 30-day working trial testing customer discovery, spec writing, AI agent supervision, and constructive disagreement.',
      },
    ],
    visualFrameworkTitle: 'Progressive Co-Founder Evidence Process',
    visualFrameworkSteps: [
      { label: 'Map Capability Gaps', detail: 'Mark Market/Business, Product/Learning, and Tech/Trust skills as demonstrated, developing, or missing.' },
      { label: '7 Uncomfortable Conversations', detail: 'Align independently on ambition ($3M vs $100M), time, money, risk, values, working style, and exits.' },
      { label: '30-Day Working Trial', detail: 'Collaborate on real interviews, a bounded AI-assisted prototype, and weekly reviews before equity.' },
      { label: 'Evidence-Based Decision', detail: 'Proceed to formalize with legal advice, extend trial, change arrangement, or respectfully decline.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_05_image1.png',
        caption: 'Figure 5.1 — Three complementary capability areas supported by shared founder behaviors.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_05_image2.png',
        caption: 'Figure 5.2 — Each founder directs bounded agents and owns verified outcomes.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_05_image3.png',
        caption: 'Figure 5.3 — Co-founder selection as a progressive evidence-building process.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_05_image4.png',
        caption: 'Figure 5.4 — Four-week working trial observing collaboration, learning, and accountability.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Testing Compatibility Through a Real Scope Disagreement',
      isFictional: true,
      narrative:
        'During their 30-day working trial, Maya wants to expand the demo to include automated exception follow-up to make sales easier. Lena challenges her: customer evidence supports reporting, not follow-up. Arjun highlights new access and reliability risks. Instead of turning personal or quietly building anyway, they agree to ask users which outcome matters most while keeping the demo unchanged.',
      keyNumbers: [
        '4-week bounded trial with permitted synthetic data only',
        '3 complementary domains covered: Maya (Market), Lena (Product), Arjun (Tech)',
        '1 real disagreement resolved via evidence rather than politics',
      ],
      decision:
        'Confirm complementary collaboration while clarifying individual time commitments and decision rules before formalizing equity with legal counsel.',
    },
    workshopType: 'ch5-cofounders',
    workshopTitle: 'Co-Founder Matching & 30-Day Working Trial Workspace',
    workshopDescription:
      'Map complementary skills, score candidates on the 8-criterion weighted rubric, prepare the 7 uncomfortable conversations, and design a 4-week working trial.',
    templateIds: ['cofounder-scorecard', 'working-trial-plan', 'founding-charter'],
    masterPromptTitle: 'The Co-Founder Working Trial Assistant',
    masterPrompt: `Act as a neutral project planning assistant for our prospective founding team. Our opportunity is [problem and segment], capabilities are [individual strengths], and constraints are [availability, tools, permissions and budget]. Design a four-week trial that allows us to observe complementary expertise, high agency, customer orientation, responsible AI execution, reliability and collaboration.

Propose deliverables, a weekly review and measurable acceptance criteria. Record commitments and highlight contradictions or unresolved issues in our own notes. Never infer personality traits, invent references, rank candidates on protected characteristics or contact people without permission. Treat the candidates’ private information as restricted. Leave all partnership decisions to the people involved.`,
    criticalReviewPrompt:
      'Have we actually observed how this person handles missed commitments, negative customer feedback, and real disagreement — or are we relying on enthusiasm?',
    founderActions: [
      'Map your own strengths and missing capabilities across Market, Product, and Technology.',
      'Write independent answers to the 7 Uncomfortable Conversations before discussing with a potential partner.',
      'Design a 4-week bounded working trial with explicit deliverables, time limits, and IP clarity.',
      'Document one authentic disagreement during your trial and review how it was resolved.',
    ],
    evidenceRequired: [
      'Honest capability gap map (demonstrated vs. developing vs. missing).',
      'Completed Co-Founder Scorecard backed by observed work samples rather than self-reports.',
      'Written 30-day trial charter with clear review date and decision options.',
    ],
    reflectionQuestions: [
      'Are our ambitions compatible (e.g., sustainable $3M business vs. scaling toward $100M)?',
      'What happened the last time a prospective partner had to tell a customer or teammate something difficult?',
      'If our first startup idea fails, would I still trust and want to build the next one with this person?',
    ],
    authorQuote: 'Do not wait for permission to become a builder — and choose partners who match your ownership.',
  },
  {
    number: 6,
    partNumber: 2,
    partTitle: 'Part II — Finding the People and the Opportunity',
    title: 'Founding Team Roles and Accountability',
    subtitle: 'Give every critical outcome a single human owner — without creating bureaucracy.',
    openingHook:
      'Three capable founders each run AI agents for specs, code, outreach, and marketing. Everyone is busy, artifacts multiply daily, yet nobody is clearly accountable for turning a qualified conversation into the first paying customer. A powerful virtual workforce amplifies organizational confusion.',
    keyConcept:
      'Organize a founding team around clear company outcomes (CEO: business & revenue; CTO: reliable technology & trust; CPO: customer value & product learning) where one founder may wear multiple hats, every ordinary decision has one D (Decision owner), consequential commitments require J (Joint approval), and every AI agent workflow reports to a named human.',
    whyItMatters:
      'Overlapping capabilities are valuable; overlapping accountability causes drift and conflict. Clear decision rights and a lightweight weekly operating rhythm let small teams move rapidly without dropping customer commitments or safety boundaries.',
    traditionalVsAiNative: [
      {
        dimension: 'Role Design',
        traditional: 'Assign prestigious C-suite titles early and hire departments by headcount.',
        aiNative: 'Assign outcomes across CEO/CTO/CPO + functional coverage (one person can hold multiple roles) supported by registered AI agents.',
      },
      {
        dimension: 'Decision Governance',
        traditional: 'Informal consensus that stalls or hidden side-channel execution.',
        aiNative: 'Explicit D/C/S/J Decision-Rights Matrix plus concrete spending, access, and release authorization limits.',
      },
    ],
    visualFrameworkTitle: 'D/C/S/J Decision Rights & Weekly Operating Cadence',
    visualFrameworkSteps: [
      { label: 'Single Outcome Ownership', detail: 'Map CEO, CTO, CPO, Marketing, Sales, GTM, CS, Ops, and AI Governance to named humans.' },
      { label: 'D / C / S / J Clarity', detail: 'One D (Decision owner) for routine choices; C (Consulted), S (Supports), J (Joint approval for major risk).' },
      { label: 'Agent Accountability', detail: 'Every AI workflow has a named human owner, permission scope, and suspend switch.' },
      { label: 'Monday → Friday Cadence', detail: 'Monday picks 1–3 outcomes; daily async blockers; Friday reviews intended vs. actual evidence.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_06_image1.png',
        caption: 'Figure 6.1 — Three core founder roles share company outcomes while owning distinct areas.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_06_image2.png',
        caption: 'Figure 6.2 — Defined authority lets ordinary work move fast while consequential decisions get approval.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_06_image3.png',
        caption: 'Figure 6.3 — The weekly cadence turns goals into experiments, evidence, and new decisions.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_06_image4.png',
        caption: 'Figure 6.4 — Add capability as evidence and complexity increase.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Holding the Line on a Premature Integration Request',
      isFictional: true,
      narrative:
        'Maya owns CEO/commercial outcomes (including early marketing — no CMO yet), Lena owns CPO/product value, and Arjun owns CTO/reliable delivery. When a prospect asks for a brand-new live data integration before signing a pilot, Maya does not promise it unilaterally. Lena evaluates workflow necessity; Arjun evaluates feasibility and data authorization.',
      keyNumbers: [
        '3 founders covering all 9 operational functions with zero unowned gaps',
        '11 decision areas mapped cleanly across D, C, S, and J rights',
        'Pilot week scorecard: 6 qualified buyers, 1 paid pilot ($500), 4/5 activated, 19/20 evals passed',
      ],
      decision:
        'Offer a bounded pilot using an approved data sample rather than letting a single sales request hijack engineering and security.',
    },
    workshopType: 'ch6-team',
    workshopTitle: 'Interactive Founding Team & Decision-Rights Designer',
    workshopDescription:
      'Assign all 9 startup functions (allowing one founder to wear multiple hats), configure your D/C/S/J Decision-Rights Matrix, and generate role charters.',
    templateIds: ['founding-charter', 'role-matrix', 'operating-cadence', 'decision-log'],
    masterPromptTitle: 'Your Founder Operating Assistant',
    masterPrompt: `Act as our founder operating assistant. Our startup is [company], serving [customer segment] with [value hypothesis]. Our current stage is [discovery, validation, repeatable growth or scaling]. Use only our approved context and sources: [charter, decision log, customer evidence, product specifications, agent registry and metrics].

Create a weekly view of our shared goal, up to three priority outcomes, decision owners, measurable acceptance criteria, current evidence and next actions.

Map each proposed task or workflow to the accountable human; flag unowned work, overlapping responsibilities, unclear authority and unresolved dependencies.

Distinguish verified facts from assumptions. Identify mismatched or stale metrics and ask for clarification; never silently invent progress.

Flag any work requiring customer approval, sensitive access, production changes, spending or commercial commitments. Do not take these actions without the appropriate authorization.

Prepare the Friday review: intended versus actual outcomes, learning, risks, decisions needed and proposed next experiments. Recommend, but never assign authority or modify commitments without human approval.`,
    criticalReviewPrompt:
      'Which critical business outcome currently has two ambiguous owners — or zero accountable owners — and where might an agent bypass human authorization?',
    founderActions: [
      'Assign every critical function (CEO, CTO, CPO, Marketing, Sales, GTM, CS, Ops, AI Agents) to a named owner.',
      'Agree on your D/C/S/J Decision-Rights Matrix and explicit spending/release approval limits.',
      'Schedule a lightweight recurring Monday priority check (30 min) and Friday evidence review (45 min).',
      'Link each active AI agent workflow to one accountable human reviewer.',
    ],
    evidenceRequired: [
      'Completed Founding Team Operating Charter and Role Matrix with zero unowned critical outcomes.',
      'Agreed joint-approval thresholds for spend, sensitive data, and customer commitments.',
      'First Friday review logged comparing intended vs. actual outcomes.',
    ],
    reflectionQuestions: [
      'If a major customer asks for an unverified feature tomorrow, who has the authority to say yes or no?',
      'Are we rewarding founders for surfacing negative evidence honestly, or unintentionally penalizing bad news?',
      'Which recurring meeting can we replace with an asynchronous shared workspace record?',
    ],
    authorQuote: 'Make responsibilities clear enough to act with confidence, and shared purpose strong enough to serve one customer outcome.',
  },
  {
    number: 7,
    partNumber: 3,
    partTitle: 'Part III — From Idea to Product-Market Fit',
    title: 'Validating Demand Before Building the Product',
    subtitle: 'Distinguish what customers politely say from what they actually do and pay for.',
    openingHook:
      'Because AI agents let you build a working demo in days, the strongest temptation is to jump straight into building software. Pause and ask: who will actually pay for this, and why? A polished, inexpensive product still fails if the problem is not urgent or the buyer has no budget.',
    keyConcept:
      'Demand validation tests seven core assumption categories (Problem, Customer, Buyer, Offer/Price, Distribution, Feasibility, Economics) using neutral past-behavior interviews, ICP & buying-path mapping (User, Champion, Buyer, Gatekeeper), concierge MVPs, and bounded paid pilots — with pre-registered success and failure criteria.',
    whyItMatters:
      'AI agents can help organize evidence and challenge assumptions, but they can NEVER substitute simulated customers for real buyers or turn imagined willingness to pay into cash. If a customer saves time only because founders do 8 hours of manual work behind the scenes, you have learned something crucial about economics — not proved automation.',
    traditionalVsAiNative: [
      {
        dimension: 'Validation Inputs',
        traditional: 'Leading survey questions ("Would you use this?") and vanity waitlist signups.',
        aiNative: 'Behavioral evidence register distinguishing compliments, past behavior, committed time, paid pilots, and renewals.',
      },
      {
        dimension: 'AI Role in Discovery',
        traditional: 'Asking AI personas to simulate customer demand (dangerous illusion!).',
        aiNative: 'Agents draft neutral scripts, structure consented notes, flag contradictions, and model full pilot delivery cost.',
      },
    ],
    visualFrameworkTitle: 'The 5-Tier Demand Signal Ladder & Validation Loop',
    visualFrameworkSteps: [
      { label: 'Define ICP & Buying Path', detail: 'Separate User, Champion, Buyer, and Gatekeeper; write Jobs-to-Be-Done statements.' },
      { label: 'Run Neutral Interviews', detail: '25-minute walkthroughs of a specific recent incident — measure actual time, alternatives, and pain.' },
      { label: 'Test a Bounded Offer', detail: 'Present a truthful scope, exclusions, price, and acceptance criteria (prototype, concierge, or paid pilot).' },
      { label: 'Audit Full Delivery Economics', detail: 'Count actual cash collected, founder hours, AI/tool costs, and negative signals before building heavy software.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_07_image1.png',
        caption: 'Figure 7.1 — Evidence strengthens as customers demonstrate behavior and commit resources.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_07_image2.png',
        caption: 'Figure 7.2 — Validation is a series of explicit experiments, not a one-time verdict.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_07_image3.png',
        caption: 'Figure 7.3 — User, champion, buyer, and gatekeeper may be four distinct people.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_07_image4.png',
        caption: 'Figure 7.4 — Illustrative single-channel funnel (200 visitors → 1 paid pilot; 0.5%).',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_07_image5.png',
        caption: 'Figure 7.5 — 30-day demand validation sprint.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: First $500 Paid Pilot — and an Uncomfortable Margin Reality',
      isFictional: true,
      narrative:
        'Lena conducts neutral interviews walking through the most recent weekly exception report and discovers source traceability matters more than fast prose. Maya learns the report preparer is rarely the budget buyer and proposes a bounded $500 two-cycle pilot. One operations manager pays $500; another declines because an existing dashboard works fine.',
      keyNumbers: [
        '6/10 interviews confirm recurring painful workflow; 1 pays $500 for bounded pilot',
        'Baseline manual customer effort: 4 hrs/report → target ≤2 hrs',
        '$500 revenue − $40 tools − $60 var − $400 founder labor (8 hrs @ $50) = $0 delivery contribution',
      ],
      decision:
        'Do NOT claim PMF yet. Standardize the supported input format and evaluation checklist to cut manual review effort and test whether a second comparable buyer will pay.',
    },
    workshopType: 'ch7-validation',
    workshopTitle: 'Customer Discovery & Demand Validation Lab',
    workshopDescription:
      'Generate neutral interview scripts, track What Customers Said vs. What They Did, manage your Hypothesis Registry, and verify Paid-Pilot Readiness.',
    templateIds: ['interview-guide', 'interview-notes', 'evidence-matrix', 'customer-persona', 'hypothesis-register'],
    masterPromptTitle: 'AI Demand Validation Master Prompt',
    masterPrompt: `Act as my customer discovery and demand validation assistant. My proposed customer segment is [segment]. The problem hypothesis is [problem, current alternative and consequence]. My founding team’s capabilities are [capabilities], and our constraints are [time, budget, permissions and risk]. Our current evidence is [verified sources and notes].

List the most consequential assumptions about the customer, problem, buyer, offer, price, distribution, feasibility and economics. Distinguish known facts from uncertain hypotheses.

Propose a targeted interview plan with neutral questions about recent behavior, existing effort, alternatives and purchase decisions. Identify how to reach representative prospects through legitimate channels.

Suggest the smallest credible experiments, such as a prototype, landing-page test, price discussion or bounded pilot. State required approvals, scope, target sample, success and failure criteria, budget and stop conditions.

Create an evidence register with references to approved notes and sources. Highlight negative signals, sampling bias, missing data and alternative interpretations. Never invent interviews, statistics, quotations, payments or customer commitments.

Summarize results using actual denominators, cash collected, delivery status and cost assumptions. Recommend whether to advance, revise, park or stop; name the next decisive test. Leave decisions and external actions to authorized humans.`,
    criticalReviewPrompt:
      'What would make a skeptical investor or mentor doubt our validation evidence? Which prospects are missing from our sample, and is our pilot offer deliverable at sustainable economics?',
    founderActions: [
      'Register your top 5 hypotheses across Problem, Buyer, Offer/Price, Distribution, and Economics.',
      'Conduct 5 neutral 25-minute interviews walking through a specific recent incident (no leading pitches).',
      'Log both what each prospect said AND what concrete behavior or commitment they demonstrated.',
      'Complete the 5-point Paid-Pilot Readiness Checklist before accepting money.',
    ],
    evidenceRequired: [
      'First-hand interview logs including negative or contradictory observations.',
      'Identified buyer and approval path separated from the daily user.',
      'Pre-registered experiment with actual denominators, cash status, and full delivery cost.',
    ],
    reflectionQuestions: [
      'Which customer statement sounded encouraging, yet was not backed by any past effort or current spending?',
      'Who can block our purchase even if the end user loves our demo?',
      'If we deliver our first paid pilot manually, how much human time does it truly consume?',
    ],
    authorQuote: 'A failed experiment is useful when it changes your understanding.',
  },
  {
    number: 8,
    partNumber: 3,
    partTitle: 'Part III — From Idea to Product-Market Fit',
    title: 'Building the First Product with AI Agents',
    subtitle: 'The founder is the director, not the spectator: build narrow, spec-driven, verified MVPs.',
    openingHook:
      'Once a buyer validates demand, it is exhilarating to watch AI coding agents generate screens and backend endpoints in hours. Yet producing software is not the same as producing a dependable customer outcome.',
    keyConcept:
      'Build one complete end-to-end customer journey using a 6-stage Specification-Driven Development Lifecycle (Discover → Specify → Build → Verify → Release → Learn). Pair plain-language PRDs and Given/When/Then acceptance criteria with bounded agent work contracts, deterministic safety/authorization logic, 7-layer testing (including AI evals and prompt-injection defense), and 5 human quality gates.',
    whyItMatters:
      'Multiple AI agents agreeing with each other is not independent proof of correctness. Even if 19 of 20 evaluation cases pass, a single defect exposing another customer’s data or fabricating an owner blocks release. Never relabel a critical blocker as a minor limitation just to ship on schedule.',
    traditionalVsAiNative: [
      {
        dimension: 'Engineering Process',
        traditional: 'Long build cycles with large teams or ad-hoc "vibe coding" without specs.',
        aiNative: 'Versioned shared context repo (product/, architecture/, tasks/, tests/, security/, decisions/) driving bounded agent contracts.',
      },
      {
        dimension: 'Verification & Security',
        traditional: 'Manual QA right before launch.',
        aiNative: '7-layer verification (unit, integration, E2E, held-out AI evals, robustness/injection, security SSDF/OWASP, usability) + 5 human gates.',
      },
    ],
    visualFrameworkTitle: '6-Stage Spec-Driven Lifecycle & 5 Release Gates',
    visualFrameworkSteps: [
      { label: 'Specify Before Generating', detail: 'Write plain-language PRD, single end-to-end journey, explicit out-of-scope list, and testable acceptance criteria.' },
      { label: 'Bounded Agent Contracts', detail: 'Decompose into narrow tasks with allowed files, deterministic invariants, and independent review.' },
      { label: '7-Layer Verification', detail: 'Run automated tests + held-out AI evaluation cases + prompt-injection and data-boundary checks.' },
      { label: 'Controlled Partner Release', detail: 'Ship to a small design-partner cohort with rollback readiness and measure Time to First Value.' },
    ],
    diagrams: [
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_08_image1.png',
        caption: 'Figure 8.1 — AI-native development connects customer discovery to a verified release and learning cycle.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_08_image2.png',
        caption: 'Figure 8.2 — Specialized agents contribute to a shared repository; humans approve outcomes.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_08_image3.png',
        caption: 'Figure 8.3 — 5-component conceptual architecture for the fictional reporting MVP.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_08_image4.png',
        caption: 'Figure 8.4 — Required human quality gates; critical failures block release.',
      },
      {
        src: './diagrams/The_AI_Native_Startup_Chapter_08_image5.png',
        caption: 'Figure 8.5 — 30-day outcome-driven product sprint.',
      },
    ],
    practicalExample: {
      title: 'FlowPilot AI: Blocking Release When an Eval Catches a Hallucinated Owner',
      isFictional: true,
      narrative:
        'FlowPilot scopes its MVP tightly: one approved input format, deterministic validation, AI drafting with source links, human approval, and export. During independent verification, an evaluation case with a missing exception owner produces a draft that invents an owner. The founders immediately block release, add the case to their reference eval set, fix the workflow to force explicit reviewer resolution, and retest.',
      keyNumbers: [
        '5-component architecture: UI → API → Worker/Adapter → Evidence Store → Observability',
        '1 critical hallucination caught and blocked by independent eval gate before pilot rollout',
        'Illustrative streamlined pilot target: $240 delivery contribution (48%) vs. $0 (0%) manual',
      ],
      decision:
        'Deploy only to a limited pilot cohort on supported inputs; log one unsupported format request for future demand research rather than expanding scope immediately.',
    },
    workshopType: 'ch8-product',
    workshopTitle: 'AI-Native Product Development Studio',
    workshopDescription:
      'Build your plain-language PRD, define In-Scope vs. Out-of-Scope MVP boundaries, map your end-to-end User Journey, and audit all 9 Release Readiness Gates.',
    templateIds: ['prd-template', 'mvp-specification', 'feature-prioritization', 'product-roadmap', 'evaluation-checklist'],
    masterPromptTitle: 'AI-Native Product Development Master Prompt',
    masterPrompt: `Act as our AI-native product delivery assistant. Our target customer is [segment], their job is [job], and our validated evidence is [evidence]. Our objective is [smallest measurable product outcome]. Use [approved PRD version, architecture, repository, acceptance criteria and existing tests]. The authorized environment, permissions and budget are [constraints].

Review the specification for ambiguities, missing constraints, contradictions and acceptance criteria. Ask for clarification where a consequential choice is not authorized. Propose the smallest end-to-end implementation plan.

Propose architecture and task options with trade-offs. Break work into bounded changes, dependencies and expected evidence; identify tasks that can be independently verified.

For each approved task, implement only within the allowed scope. Add or update tests for the intended behavior and foreseeable failure cases. Do not access production, use secrets, add unapproved dependencies or contact external parties.

Run the authorized checks and report actual results, not imagined results. Produce an inspectable change summary, tests, unresolved limitations and relevant risks. If a required gate fails, stop the release path and explain the issue.

Prepare a controlled rollout, monitoring and recovery proposal for human review. Do not deploy or make consequential changes without explicit authorization. Recommend the next customer learning experiment based on measured behavior.`,
    criticalReviewPrompt:
      'Review the proposed change against the approved specification and acceptance criteria. Look for unintended scope expansion, unsupported claims, failure modes, missing tests, access/privacy risks, and cost increases. Do not approve your own work.',
    founderActions: [
      'Write a one-page PRD covering one end-to-end customer journey and an explicit Out-of-Scope list.',
      'Define at least 5 testable acceptance criteria (including failure and missing-data paths).',
      'Enforce critical business invariants (permissions, export approvals) in deterministic code, not just prompts.',
      'Complete all 9 Release Readiness Checklist items with verified human evidence before pilot rollout.',
    ],
    evidenceRequired: [
      'Approved narrow MVP specification with explicit exclusions.',
      'Inspectable test and AI evaluation logs covering normal and adversarial/missing inputs.',
      'Signed human Release Decision Record with rollback conditions and Time-to-First-Value metric.',
    ],
    reflectionQuestions: [
      'What single feature can we cut right now while still delivering the customer’s core first value?',
      'Which failure mode could silently destroy customer trust if an agent hallucinates?',
      'Did a human actually inspect the test evidence behind every checked box on our release list?',
    ],
    authorQuote: 'Your first customer is more valuable than your hundredth feature.',
  },
];
