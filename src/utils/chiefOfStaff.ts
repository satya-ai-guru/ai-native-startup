import type { WorkspaceState } from '../types/startup';
import { calculateIdeaScore, calculateUnitEconomics } from './calculations';

export interface ChiefResponse {
  answer: string;
  evidenceCited: string[];
  assumptionsToChallenge: string[];
  recommendedAction: string;
  suggestedChapter: number;
}

export const CHIEF_EXAMPLE_QUESTIONS = [
  'What should I work on this week?',
  'What is the biggest risk in my startup idea?',
  'Have I validated my assumptions?',
  'Should I hire someone or redesign the work?',
  'Why are customers not buying?',
  'What evidence do I have of product-market fit?',
  'How can I improve my distribution?',
  'Which activities should I delegate to agents?',
];

/**
 * Deterministic rule-based AI Founder Chief of Staff.
 * Inspects the user's live connected WorkspaceState locally in-browser.
 * Never claims an external live LLM connection is active when it is not.
 */
export function askChiefOfStaff(question: string, ws: WorkspaceState): ChiefResponse {
  const q = question.toLowerCase();
  const econ = calculateUnitEconomics(ws.finance);
  const unverifiedHyps = ws.discovery.hypotheses.filter((h) => h.status === 'unverified');
  const contradictedHyps = ws.discovery.hypotheses.filter((h) => h.status === 'contradicted');
  const hardBlockers = ws.risks.filter((r) => r.isHardBlocker && r.status !== 'resolved');
  const pendingApprovals = ws.agents.filter((a) => a.pendingApprovalItem);
  const paidAccounts = ws.sales.prospects.filter(
    (p) => p.stage === 'Paid' || p.stage === 'Retained'
  );
  const cashCollected = ws.sales.prospects.reduce((s, p) => s + p.cashCollected, 0);
  const currentWeekObj = ws.plan90.weeks.find((w) => w.week === ws.plan90.currentWeek);
  const demoPrefix = ws.meta.isDemo ? '[Fictional FlowPilot AI Demo] ' : '';

  if (q.includes('week') || q.includes('work on') || q.includes('next') || q.includes('priorit')) {
    const nextUnchecked = currentWeekObj?.actions.find((a) => !a.done);
    return {
      answer: `${demoPrefix}Focus this week on resolving your single highest-risk constraint rather than spreading effort across multiple features.\n\nCurrent 90-Day Plan position: Week ${ws.plan90.currentWeek} (${currentWeekObj?.phase ?? 'Discover'} — ${currentWeekObj?.title ?? 'Execution'}).\n\n1. Open hard blockers: ${hardBlockers.length}${hardBlockers[0] ? ` ("${hardBlockers[0].title}")` : ''}.\n2. Unverified hypotheses awaiting tests: ${unverifiedHyps.length}.\n3. Agent outputs awaiting human approval: ${pendingApprovals.length}.`,
      evidenceCited: [
        `Current stage: ${ws.startup.stage}`,
        `${ws.discovery.interviews.length} interviews recorded; ${paidAccounts.length} paid/retained accounts ($${cashCollected.toLocaleString()} collected)`,
        currentWeekObj ? `Week ${currentWeekObj.week} goal: ${currentWeekObj.goal}` : 'No active week set',
      ],
      assumptionsToChallenge: [
        unverifiedHyps[0]?.statement || 'Are you confusing building artifacts with validating customer behavior?',
        'Is your planned work this week tied to a clear success/stop threshold?',
      ],
      recommendedAction:
        nextUnchecked?.text ||
        (hardBlockers[0]
          ? `Resolve hard blocker: ${hardBlockers[0].title}`
          : 'Complete one customer conversation and log Friday review across all three flywheels.'),
      suggestedChapter: 16,
    };
  }

  if (q.includes('risk') || q.includes('blocker') || q.includes('kill')) {
    const selectedIdea = ws.ideas.find((i) => i.status === 'selected') || ws.ideas[0];
    const score = selectedIdea ? calculateIdeaScore(selectedIdea.scores, ws.ideaWeights) : 0;
    return {
      answer: `${demoPrefix}Your biggest risks right now center on unverified assumptions and hard blockers that cannot be averaged away by a high idea score.\n\n${
        hardBlockers.length > 0
          ? `Active Hard Blocker(s):\n${hardBlockers.map((r) => `• ${r.title} (Owner: ${r.owner}) — ${r.mitigation}`).join('\n')}`
          : 'No formal hard blockers are flagged in your Risk Register yet — check data permissions, buyer authority, and variable AI delivery cost.'
      }\n\n${
        selectedIdea
          ? `Leading idea "${selectedIdea.title}" scores ${score}/100 (evidence confidence: ${selectedIdea.evidenceConfidence}), with red flags: ${selectedIdea.redFlags.join('; ') || 'none listed'}. Remember: a numerical score is not proof of market demand.`
          : 'You have not logged an idea candidate yet.'
      }`,
      evidenceCited: [
        `${ws.risks.length} risks logged (${hardBlockers.length} hard blockers)`,
        `${unverifiedHyps.length} unverified hypotheses; ${contradictedHyps.length} contradicted`,
        `Modeled contribution margin: ${Math.round(econ.contributionMarginPct)}% (${ws.finance.dataMode})`,
      ],
      assumptionsToChallenge: [
        'Is the person enthusiastic in demos actually the authorized budget buyer?',
        'Would delivery contribution stay positive if human review minutes doubled?',
      ],
      recommendedAction:
        hardBlockers[0]
          ? `Design a bounded reversible test this week to resolve "${hardBlockers[0].title}".`
          : 'Log your top 3 business-killing assumptions in Risks & Decisions and assign a named owner.',
      suggestedChapter: 4,
    };
  }

  if (q.includes('validat') || q.includes('assumpt') || q.includes('hypothes')) {
    const behavioral = ws.discovery.interviews.filter((i) => i.signalStrength !== 'compliment');
    return {
      answer: `${demoPrefix}Validation status check:\n• Total hypotheses: ${ws.discovery.hypotheses.length} (${ws.discovery.hypotheses.filter((h) => h.status === 'supported').length} supported, ${unverifiedHyps.length} unverified, ${contradictedHyps.length} contradicted).\n• Customer interviews: ${ws.discovery.interviews.length} total, of which ${behavioral.length} show concrete past behavior or commercial commitment rather than polite compliments.\n• Paid-pilot readiness checklist: ${ws.discovery.paidPilotChecklist.filter((c) => c.checked).length}/${ws.discovery.paidPilotChecklist.length} verified.`,
      evidenceCited: [
        ...ws.discovery.hypotheses.slice(0, 3).map((h) => `[${h.status.toUpperCase()}] ${h.category}: ${h.statement}`),
      ],
      assumptionsToChallenge: [
        'Are you distinguishing what prospects say they want from what they actually spend time or money on?',
        'Have you interviewed prospects outside your immediate personal network?',
      ],
      recommendedAction: unverifiedHyps[0]
        ? `Run the next test for "${unverifiedHyps[0].statement}": ${unverifiedHyps[0].nextTest}`
        : 'Test willingness to pay with a bounded paid pilot offer before expanding product scope.',
      suggestedChapter: 7,
    };
  }

  if (q.includes('hire') || q.includes('redesign') || q.includes('staff') || q.includes('team')) {
    return {
      answer: `${demoPrefix}Apply Chapter 14's Hiring Decision Sequence before committing to fixed payroll:\n1. Identify the recurring constraint using operating data (not a title on a traditional org chart).\n2. Eliminate unnecessary work and simplify the workflow.\n3. Test whether a bounded AI agent with human review can handle repeatable preparation.\n4. Compare a scoped specialist or fractional leader against a full-time hire.\n\nCurrent workspace check: Monthly fixed opex is $${ws.finance.fixedMonthlyOpex.toLocaleString()} and monthly operating result is $${Math.round(econ.monthlyOperatingResult).toLocaleString()} (${ws.finance.dataMode}). ${
        ws.hiringDecisions.length > 0
          ? `Latest hiring memo: "${ws.hiringDecisions[0].constraint}" → recommended "${ws.hiringDecisions[0].recommendation}".`
          : 'No hiring canvas logged yet.'
      }`,
      evidenceCited: [
        `${ws.teamRoles.length} core functions mapped; ${ws.agents.length} AI agents registered`,
        `Break-even before acquisition: ${econ.breakEvenAccountsBeforeAcq ?? 'N/A'} active accounts`,
        `Human review cost per account: $${econ.humanReviewCostPerAccount.toFixed(0)}/mo`,
      ],
      assumptionsToChallenge: [
        'Which assumption, if wrong, would make a full-time hire premature?',
        'Can a scoped 30-day specialist or workflow redesign remove the bottleneck first?',
      ],
      recommendedAction:
        'Complete a Hiring Decision Canvas in My Team comparing workflow simplification, agent support, fractional specialist, and full-time hire against the exact same quality standard.',
      suggestedChapter: 14,
    };
  }

  if (q.includes('not buying') || q.includes('sell') || q.includes('sales') || q.includes('customer')) {
    const proposals = ws.sales.prospects.filter((p) => p.stage === 'Proposal');
    const lost = ws.sales.prospects.filter((p) => p.stage === 'Lost');
    return {
      answer: `${demoPrefix}Diagnosing why customers are not buying requires locating the exact funnel constraint:\n• Active pipeline accounts: ${ws.sales.prospects.length} | Proposals open: ${proposals.length} | Paid/Retained: ${paidAccounts.length} | Lost: ${lost.length}.\n• Cash collected: $${cashCollected.toLocaleString()} (separated from nonbinding intent).\n• Logged buyer objections: ${ws.sales.objections.length}${ws.sales.objections[0] ? ` (Top: "${ws.sales.objections[0].objection}")` : ''}.\n\nCommon causes from Chapter 10: talking to users who lack budget authority, selling a broad platform instead of a narrow bounded outcome, unresolved data/trust approval gates, or an existing workaround that feels "good enough."`,
      evidenceCited: [
        ...ws.sales.objections.slice(0, 2).map((o) => `Objection: ${o.objection} (${o.evidence})`),
        `First 10 Customers progress: ${paidAccounts.length}/${ws.sales.firstTenTarget}`,
      ],
      assumptionsToChallenge: [
        'Are we counting positive demos or signed intent as if they were collected cash?',
        'Does our bounded offer clearly state exclusions, customer effort, and measurable first value?',
      ],
      recommendedAction:
        'Run 3 neutral loss or stalled-proposal reviews asking what alternative they chose and which single trust or scope constraint blocked payment.',
      suggestedChapter: 10,
    };
  }

  if (q.includes('pmf') || q.includes('product-market') || q.includes('retention') || q.includes('fit')) {
    const supported = ws.product.pmfDimensions.filter((d) => d.status === 'supported');
    const weakOrMissing = ws.product.pmfDimensions.filter(
      (d) => d.status === 'weak' || d.status === 'not_observed'
    );
    return {
      answer: `${demoPrefix}Product-Market Fit Evidence Review (Caution: never declare PMF from tiny or immature cohorts):\n• Supported dimensions: ${supported.length}/${ws.product.pmfDimensions.length}.\n• Weak or not-yet-observed dimensions: ${weakOrMissing.map((d) => d.dimension).join(', ') || 'none'}.\n• Current working decision: ${ws.product.pmfDecision.toUpperCase()}.\n• Cohorts tracked: ${ws.product.pmfCohorts.length} (note gray immature cells must never be treated as confirmed retention or zero churn).`,
      evidenceCited: [
        ...ws.product.pmfDimensions.slice(0, 4).map((d) => `${d.dimension}: ${d.status} — ${d.evidence}`),
      ],
      assumptionsToChallenge: [
        'Could repeat use currently depend on heavy founder manual intervention rather than self-sustaining product value?',
        'Have independent customers outside your personal network renewed at standard pricing?',
      ],
      recommendedAction:
        'Select one activation or repeat-value friction point, define a guardrail, and run a 14-day bounded improvement experiment before declaring PMF.',
      suggestedChapter: 9,
    };
  }

  if (q.includes('distribut') || q.includes('channel') || q.includes('growth') || q.includes('marketing')) {
    const ranked = [...ws.distribution].sort(
      (a, b) =>
        b.scores.audienceAccess * 25 +
        b.scores.trustIntent * 20 -
        (a.scores.audienceAccess * 25 + a.scores.trustIntent * 20)
    );
    const top2 = ranked.slice(0, 2);
    return {
      answer: `${demoPrefix}Distribution Strategy Assessment (Chapter 11):\nRun one primary channel and one small comparison experiment at a time — never scale broad paid ads before message-channel-retention fit is verified.\n\nTop-scoring channels in your workspace:\n${top2
        .map(
          (c) =>
            `• ${c.name} (${c.experimentStatus}) — Budget spent: $${c.budgetSpent}, Paid: ${c.paidCustomers}, Retained: ${c.retainedCustomers}`
        )
        .join('\n')}`,
      evidenceCited: [
        `Total channels evaluated: ${ws.distribution.length}`,
        `CAC estimate from financial model: ${econ.cac !== null ? `$${Math.round(econ.cac)}` : 'Not yet established'} (Payback: ${econ.cacPaybackMonths !== null ? `${econ.cacPaybackMonths.toFixed(1)} mo` : 'N/A'})`,
      ],
      assumptionsToChallenge: [
        'Are we tracking cost per retained paying account, or only traffic and downloads?',
        'Do we have permission and verified evidence behind every public claim we make?',
      ],
      recommendedAction: `Run a bounded 2-week test on ${top2[0]?.name || 'Founder-led sales'} with explicit audience eligibility, budget cap, and retained-value tracking.`,
      suggestedChapter: 11,
    };
  }

  if (q.includes('agent') || q.includes('delegat') || q.includes('automat')) {
    return {
      answer: `${demoPrefix}AI Agent Delegation & Governance Audit (Chapters 3 & 13):\nDelegate bounded, repeatable preparation work with explicit acceptance criteria and human approval gates. Keep customer commitments, pricing decisions, production releases, sensitive data access, and strategy under human authorization.\n\n• Registered agents: ${ws.agents.length}\n• Pending human approvals: ${pendingApprovals.length}${
        pendingApprovals.length > 0
          ? `\n• Awaiting your review: ${pendingApprovals.map((a) => `${a.name} (${a.pendingApprovalItem})`).join('; ')}`
          : ''
      }`,
      evidenceCited: [
        ...ws.agents.slice(0, 4).map((a) => `${a.name} (${a.autonomyLevel}, owner: ${a.humanOwner}) — ${a.acceptedRuns}/${a.totalRuns} accepted`),
      ],
      assumptionsToChallenge: [
        'Does every agent have an evaluation test case including missing or malformed inputs?',
        'Is human review/rework time actually making any agent workflow slower than a simple checklist?',
      ],
      recommendedAction:
        pendingApprovals.length > 0
          ? `Inspect and resolve the ${pendingApprovals.length} pending agent approval item(s) in AI Agent Registry.`
          : 'Pick one recurring weekly workflow, write a 10-field Agent Work Contract, and evaluate it on 5 representative test cases.',
      suggestedChapter: 3,
    };
  }

  return {
    answer: `${demoPrefix}Here is a grounded snapshot of ${ws.startup.name} to help you decide your next move:\n• Stage: ${ws.startup.stage} | Problem focus: ${ws.startup.problemStatement}\n• Evidence: ${ws.discovery.interviews.length} interviews, ${ws.discovery.hypotheses.filter((h) => h.status === 'supported').length} supported hypotheses, ${paidAccounts.length} paid/retained accounts ($${cashCollected.toLocaleString()} cash collected).\n• Economics (${ws.finance.dataMode}): $${ws.finance.pricePerAccount}/mo price, $${Math.round(econ.contributionPerAccount)}/mo contribution (${Math.round(econ.contributionMarginPct)}% margin), break-even at ${econ.breakEvenAccountsBeforeAcq ?? 'N/A'} accounts.\n• Governance: ${hardBlockers.length} hard blocker(s), ${pendingApprovals.length} agent output(s) awaiting human review.`,
    evidenceCited: [
      `90-Day Plan: Week ${ws.plan90.currentWeek} of 12`,
      `Weekly reviews logged: ${ws.reviews.length}`,
      `Decisions logged: ${ws.decisions.length}`,
    ],
    assumptionsToChallenge: [
      'What single piece of evidence gathered this week could falsify your main assumption?',
      'Are you asking real customers to commit time or money, or only collecting opinions?',
    ],
    recommendedAction:
      'Try asking a specific question such as "What is the biggest risk in my startup idea?", "Have I validated my assumptions?", or "Should I hire someone or redesign the work?"',
    suggestedChapter: 1,
  };
}
