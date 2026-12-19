import type {
  CoFounderCandidate,
  DistributionChannel,
  FinancialModelState,
  IdeaCandidate,
  WorkspaceState,
} from '../types/startup';

/**
 * Chapter 4: Evidence-Aware Weighted Idea Scorecard
 * Formula: sum(rating * (weight / 5)) normalized to 100 based on total weights
 */
export function calculateIdeaScore(
  scores: IdeaCandidate['scores'],
  weights: WorkspaceState['ideaWeights']
): number {
  const keys = Object.keys(weights) as (keyof IdeaCandidate['scores'])[];
  const totalWeight = keys.reduce((sum, k) => sum + (weights[k] || 0), 0);
  if (totalWeight <= 0) return 0;
  const weightedSum = keys.reduce((sum, k) => {
    const rating = Math.max(0, Math.min(5, scores[k] || 0));
    return sum + (rating / 5) * (weights[k] || 0);
  }, 0);
  return Math.round((weightedSum / totalWeight) * 100);
}

/**
 * Chapter 5: Co-Founder Weighted Scorecard (100 points)
 * Integrity 20%, Agency 15%, Complementary 15%, AI Leadership 15%,
 * Judgment 10%, Customer Orientation 10%, Alignment 10%, Collaboration 5%
 */
export function calculateCoFounderScore(scores: CoFounderCandidate['scores']): number {
  const weights: Record<keyof CoFounderCandidate['scores'], number> = {
    integrity: 20,
    agency: 15,
    complementary: 15,
    aiLeadership: 15,
    judgment: 10,
    customerOrientation: 10,
    alignment: 10,
    collaboration: 5,
  };
  const keys = Object.keys(weights) as (keyof CoFounderCandidate['scores'])[];
  const total = keys.reduce((sum, k) => sum + ((scores[k] || 0) / 5) * weights[k], 0);
  return Math.round(total);
}

/**
 * Chapter 11: Distribution Channel Weighted Scorecard (100 points)
 * Audience Access 25%, Trust & Intent 20%, Testability 15%,
 * Acquisition Economics 20%, Capacity 10%, Resilience 10%
 */
export function calculateChannelScore(scores: DistributionChannel['scores']): number {
  const total =
    (scores.audienceAccess / 5) * 25 +
    (scores.trustIntent / 5) * 20 +
    (scores.testability / 5) * 15 +
    (scores.economics / 5) * 20 +
    (scores.capacity / 5) * 10 +
    (scores.resilience / 5) * 10;
  return Math.round(total);
}

/**
 * Chapter 12 & 15: Unit Economics, Break-even, Payback, Conservative LTV, Cash, & ARR Bridge
 */
export interface UnitEconomicsResult {
  humanReviewCostPerAccount: number;
  directDeliveryCostPerAccount: number;
  totalVariableCostPerAccount: number;
  grossProfitPerAccount: number;
  grossMarginPct: number;
  contributionPerAccount: number;
  contributionMarginPct: number;
  monthlyRevenue: number;
  annualRunRate: number;
  totalGrossProfit: number;
  totalContribution: number;
  monthlyOperatingResult: number;
  breakEvenAccountsBeforeAcq: number | null;
  breakEvenAccountsWithAcq: number | null;
  cac: number | null;
  cacPaybackMonths: number | null;
  ltv2Months: number;
  ltv6Months: number;
  ltv12Months: number;
  steadyStateLtv: number | null;
  endingCash: number;
  netCashChange: number;
  arrClosing: number;
  grrPct: number;
  nrrPct: number;
}

export function calculateUnitEconomics(model: FinancialModelState): UnitEconomicsResult {
  const humanReviewCostPerAccount =
    (model.humanReviewMinutesPerAccount / 60) * model.humanHourlyRate;
  const directDeliveryCostPerAccount =
    model.modelApiCostPerAccount +
    model.retryInfraCostPerAccount +
    humanReviewCostPerAccount +
    model.directSupportPerAccount;
  const totalVariableCostPerAccount =
    directDeliveryCostPerAccount + model.otherVariableCostPerAccount;

  const grossProfitPerAccount = model.pricePerAccount - directDeliveryCostPerAccount;
  const grossMarginPct =
    model.pricePerAccount > 0 ? (grossProfitPerAccount / model.pricePerAccount) * 100 : 0;

  const contributionPerAccount = model.pricePerAccount - totalVariableCostPerAccount;
  const contributionMarginPct =
    model.pricePerAccount > 0 ? (contributionPerAccount / model.pricePerAccount) * 100 : 0;

  const monthlyRevenue = model.activeAccounts * model.pricePerAccount;
  const annualRunRate = monthlyRevenue * 12;
  const totalGrossProfit = model.activeAccounts * grossProfitPerAccount;
  const totalContribution = model.activeAccounts * contributionPerAccount;
  const monthlyOperatingResult =
    totalContribution - model.fixedMonthlyOpex - model.monthlyAcquisitionSpend;

  const breakEvenAccountsBeforeAcq =
    contributionPerAccount > 0
      ? Math.ceil(model.fixedMonthlyOpex / contributionPerAccount)
      : null;
  const breakEvenAccountsWithAcq =
    contributionPerAccount > 0
      ? Math.ceil(
          (model.fixedMonthlyOpex + model.monthlyAcquisitionSpend) / contributionPerAccount
        )
      : null;

  const cac =
    model.newAccountsPerMonth > 0
      ? model.monthlyAcquisitionSpend / model.newAccountsPerMonth
      : null;
  const cacPaybackMonths =
    cac !== null && contributionPerAccount > 0 ? cac / contributionPerAccount : null;

  const ltv2Months = contributionPerAccount * 2;
  const ltv6Months = contributionPerAccount * 6;
  const ltv12Months = contributionPerAccount * 12;
  const steadyStateLtv =
    model.monthlyChurnRatePct > 0
      ? contributionPerAccount / (model.monthlyChurnRatePct / 100)
      : null;

  const netCashChange = model.monthlyCollections - model.monthlyCashPayments;
  const endingCash = model.openingCash + netCashChange;

  const arrClosing =
    model.arrOpening - model.arrChurnContraction + model.arrExpansion + model.arrNew;
  const grrPct =
    model.arrOpening > 0
      ? ((model.arrOpening - model.arrChurnContraction) / model.arrOpening) * 100
      : 0;
  const nrrPct =
    model.arrOpening > 0
      ? ((model.arrOpening - model.arrChurnContraction + model.arrExpansion) /
          model.arrOpening) *
        100
      : 0;

  return {
    humanReviewCostPerAccount,
    directDeliveryCostPerAccount,
    totalVariableCostPerAccount,
    grossProfitPerAccount,
    grossMarginPct,
    contributionPerAccount,
    contributionMarginPct,
    monthlyRevenue,
    annualRunRate,
    totalGrossProfit,
    totalContribution,
    monthlyOperatingResult,
    breakEvenAccountsBeforeAcq,
    breakEvenAccountsWithAcq,
    cac,
    cacPaybackMonths,
    ltv2Months,
    ltv6Months,
    ltv12Months,
    steadyStateLtv,
    endingCash,
    netCashChange,
    arrClosing,
    grrPct,
    nrrPct,
  };
}

/**
 * Section 9: Interactive Startup Simulator Engine
 */
export interface SimulatorInputs {
  customers: number;
  priceMonthly: number;
  cac: number;
  conversionRatePct: number;
  monthlyChurnPct: number;
  agentCostPerCustomer: number;
  humanStaffingMonthly: number;
  infrastructureMonthly: number;
  salesCycleDays: number;
  monthlyExpansionPct: number;
  otherFixedOpexMonthly: number;
  startingCash: number;
}

export interface SimulatorScenario {
  label: 'Downside' | 'Base' | 'Upside';
  endingCustomers12m: number;
  month12Revenue: number;
  month12Contribution: number;
  contributionMarginPct: number;
  month12OperatingResult: number;
  endingCash12m: number;
  paybackMonths: number | null;
  growthConstraint: string;
  monthlySeries: { month: number; customers: number; revenue: number; cash: number }[];
}

export function simulateScenario(
  inputs: SimulatorInputs,
  label: 'Downside' | 'Base' | 'Upside',
  multipliers: { demand: number; churn: number; agentCost: number; price: number }
): SimulatorScenario {
  let active = Math.max(1, inputs.customers);
  let cash = inputs.startingCash;
  const price = inputs.priceMonthly * multipliers.price;
  const churnRate = Math.min(0.4, Math.max(0.005, (inputs.monthlyChurnPct / 100) * multipliers.churn));
  const expansionRate = inputs.monthlyExpansionPct / 100;
  const agentVarCost = inputs.agentCostPerCustomer * multipliers.agentCost;
  const fixedMonthly =
    inputs.humanStaffingMonthly + inputs.infrastructureMonthly + inputs.otherFixedOpexMonthly;

  // Base monthly qualified leads inferred from conversion & sales cycle speed
  const cycleFactor = Math.max(0.4, 30 / Math.max(7, inputs.salesCycleDays));
  const baseNewPerMonth = Math.max(
    1,
    Math.round((inputs.conversionRatePct / 100) * 60 * cycleFactor * multipliers.demand)
  );

  const monthlySeries: { month: number; customers: number; revenue: number; cash: number }[] = [];
  let effectiveArpu = price;
  let lastRevenue = 0;
  let lastContribution = 0;
  let lastOpResult = 0;

  for (let m = 1; m <= 12; m++) {
    const churned = active * churnRate;
    active = Math.max(0, active - churned + baseNewPerMonth);
    effectiveArpu = effectiveArpu * (1 + expansionRate * 0.5);
    const revenue = active * effectiveArpu;
    const varCost = active * agentVarCost;
    const contribution = revenue - varCost;
    const acqCost = baseNewPerMonth * inputs.cac;
    const opResult = contribution - fixedMonthly - acqCost;
    cash += opResult;

    lastRevenue = revenue;
    lastContribution = contribution;
    lastOpResult = opResult;
    monthlySeries.push({
      month: m,
      customers: Math.round(active),
      revenue: Math.round(revenue),
      cash: Math.round(cash),
    });
  }

  const contribPerCustomer = effectiveArpu - agentVarCost;
  const contributionMarginPct = lastRevenue > 0 ? (lastContribution / lastRevenue) * 100 : 0;
  const paybackMonths = contribPerCustomer > 0 ? inputs.cac / contribPerCustomer : null;

  let growthConstraint = 'Balanced unit economics — test repeatable channel expansion';
  if (contribPerCustomer <= 0) {
    growthConstraint = 'Negative contribution margin — AI/delivery costs exceed price';
  } else if (churnRate >= 0.08) {
    growthConstraint = 'High churn eroding retention — fix onboarding and repeat value before scaling acquisition';
  } else if (cash < 0) {
    growthConstraint = 'Cash runway depleted — reduce fixed burn or improve CAC payback';
  } else if (paybackMonths !== null && paybackMonths > 9) {
    growthConstraint = 'Slow CAC payback — refine ICP, pricing, or lower-cost distribution';
  } else if (inputs.salesCycleDays > 45) {
    growthConstraint = 'Long sales cycle constraining cash velocity — test bounded paid pilot';
  }

  return {
    label,
    endingCustomers12m: Math.round(active),
    month12Revenue: Math.round(lastRevenue),
    month12Contribution: Math.round(lastContribution),
    contributionMarginPct,
    month12OperatingResult: Math.round(lastOpResult),
    endingCash12m: Math.round(cash),
    paybackMonths,
    growthConstraint,
    monthlySeries,
  };
}

export function calculateAllSimulatorScenarios(inputs: SimulatorInputs): SimulatorScenario[] {
  return [
    simulateScenario(inputs, 'Downside', { demand: 0.65, churn: 1.4, agentCost: 1.35, price: 0.9 }),
    simulateScenario(inputs, 'Base', { demand: 1.0, churn: 1.0, agentCost: 1.0, price: 1.0 }),
    simulateScenario(inputs, 'Upside', { demand: 1.35, churn: 0.75, agentCost: 0.85, price: 1.1 }),
  ];
}

/**
 * Section 12: Startup Health Dashboard Indicators (13 transparent decision-support signals)
 */
export interface HealthIndicator {
  id: string;
  label: string;
  scorePct: number;
  status: 'strong' | 'developing' | 'needs_evidence';
  summary: string;
  explanation: string;
}

export function computeStartupHealth(ws: WorkspaceState): HealthIndicator[] {
  const capValues = Object.values(ws.founderProfile.capabilities);
  const founderAvg = capValues.length
    ? capValues.reduce((a, b) => a + b, 0) / (capValues.length * 5)
    : 0;

  const interviewCount = ws.discovery.interviews.length;
  const behavioralSignals = ws.discovery.interviews.filter(
    (i) => i.signalStrength !== 'compliment'
  ).length;

  const verifiedHypotheses = ws.discovery.hypotheses.filter(
    (h) => h.status === 'supported' || h.status === 'contradicted'
  ).length;
  const hypRatio = ws.discovery.hypotheses.length
    ? verifiedHypotheses / ws.discovery.hypotheses.length
    : 0;

  const gatesPassed = ws.product.releaseGates.filter((g) => g.verified).length;
  const gateRatio = ws.product.releaseGates.length
    ? gatesPassed / ws.product.releaseGates.length
    : 0;

  const pmfSupported = ws.product.pmfDimensions.filter((d) => d.status === 'supported').length;
  const pmfRatio = ws.product.pmfDimensions.length
    ? pmfSupported / ws.product.pmfDimensions.length
    : 0;

  const activeChannels = ws.distribution.filter(
    (c) => c.experimentStatus === 'testing' || c.experimentStatus === 'proven'
  ).length;

  const paidAccounts = ws.sales.prospects.filter(
    (p) => p.stage === 'Paid' || p.stage === 'Retained'
  ).length;
  const cashCollected = ws.sales.prospects.reduce((s, p) => s + p.cashCollected, 0);

  const econ = calculateUnitEconomics(ws.finance);
  const econScore =
    econ.contributionMarginPct >= 60 ? 85 : econ.contributionMarginPct > 0 ? 55 : 20;

  const totalRuns = ws.agents.reduce((s, a) => s + a.totalRuns, 0);
  const acceptedRuns = ws.agents.reduce((s, a) => s + a.acceptedRuns, 0);
  const agentAcceptance = totalRuns > 0 ? (acceptedRuns / totalRuns) * 100 : 0;

  const assignedRoles = ws.teamRoles.filter((r) => r.ownerName.trim().length > 0).length;
  const teamScore = ws.teamRoles.length ? (assignedRoles / ws.teamRoles.length) * 100 : 0;

  const openHardBlockers = ws.risks.filter((r) => r.isHardBlocker && r.status !== 'resolved').length;
  const riskScore = Math.max(15, 100 - openHardBlockers * 35 - ws.risks.filter((r) => r.status === 'open').length * 10);

  const allPlanActions = ws.plan90.weeks.flatMap((w) => w.actions);
  const doneActions = allPlanActions.filter((a) => a.done).length;
  const commitmentScore = allPlanActions.length ? (doneActions / allPlanActions.length) * 100 : 0;

  const completedExperiments = ws.experiments.filter((e) => e.status === 'completed').length;
  const learningScore = Math.min(100, completedExperiments * 22 + ws.reviews.length * 18);

  const mkStatus = (pct: number): HealthIndicator['status'] =>
    pct >= 70 ? 'strong' : pct >= 40 ? 'developing' : 'needs_evidence';

  return [
    {
      id: 'founder_dev',
      label: 'Founder Development',
      scorePct: Math.round(founderAvg * 100),
      status: mkStatus(founderAvg * 100),
      summary: `${Math.round(founderAvg * 60)}/60 self-assessed readiness`,
      explanation: 'Reflects self-reported capabilities and active weekly skill practice; pair with external feedback.',
    },
    {
      id: 'customer_discovery',
      label: 'Customer Discovery Progress',
      scorePct: Math.min(100, interviewCount * 12),
      status: mkStatus(Math.min(100, interviewCount * 12)),
      summary: `${interviewCount} interviews (${behavioralSignals} behavioral signals)`,
      explanation: 'Measures real customer conversations distinguishing observed behavior from polite compliments.',
    },
    {
      id: 'demand_validation',
      label: 'Demand Validation Evidence',
      scorePct: Math.round(hypRatio * 100),
      status: mkStatus(hypRatio * 100),
      summary: `${verifiedHypotheses}/${ws.discovery.hypotheses.length} hypotheses tested`,
      explanation: 'Tracks how many core hypotheses have been supported or disproved by evidence rather than assumed.',
    },
    {
      id: 'product_readiness',
      label: 'Product Readiness',
      scorePct: Math.round(gateRatio * 100),
      status: mkStatus(gateRatio * 100),
      summary: `${gatesPassed}/${ws.product.releaseGates.length} release gates verified`,
      explanation: 'Counts human-verified quality, security, and evaluation gates passed before customer release.',
    },
    {
      id: 'pmf_evidence',
      label: 'Product-Market Fit Evidence',
      scorePct: Math.round(pmfRatio * 100),
      status: mkStatus(pmfRatio * 100),
      summary: `${pmfSupported}/${ws.product.pmfDimensions.length} dimensions supported`,
      explanation: 'Shows mutually reinforcing activation, retention, and commercial proof; small samples remain uncertain.',
    },
    {
      id: 'distribution',
      label: 'Distribution Experiments',
      scorePct: Math.min(100, activeChannels * 35),
      status: mkStatus(Math.min(100, activeChannels * 35)),
      summary: `${activeChannels} channels actively tested or proven`,
      explanation: 'Evaluates disciplined channel tests measured by qualified and retained buyers, not impressions.',
    },
    {
      id: 'sales_pipeline',
      label: 'Sales Pipeline',
      scorePct: Math.min(100, paidAccounts * 25 + ws.sales.prospects.length * 6),
      status: mkStatus(Math.min(100, paidAccounts * 25 + ws.sales.prospects.length * 6)),
      summary: `${paidAccounts} paid/retained • $${cashCollected.toLocaleString()} cash collected`,
      explanation: 'Separates verified cash collected from proposals or nonbinding buyer interest.',
    },
    {
      id: 'economics',
      label: 'Revenue & Economics',
      scorePct: econScore,
      status: mkStatus(econScore),
      summary: `${Math.round(econ.contributionMarginPct)}% contribution margin (${ws.finance.dataMode})`,
      explanation: 'Includes AI API, retry, human review, and support costs to confirm positive unit contribution.',
    },
    {
      id: 'agent_health',
      label: 'Human & Agent Workflow Health',
      scorePct: Math.round(agentAcceptance),
      status: mkStatus(agentAcceptance),
      summary: `${acceptedRuns}/${totalRuns} agent outputs accepted across ${ws.agents.length} agents`,
      explanation: 'Monitors evaluated output acceptance and human approval governance across active AI agents.',
    },
    {
      id: 'team_alignment',
      label: 'Team Alignment',
      scorePct: Math.round(teamScore),
      status: mkStatus(teamScore),
      summary: `${assignedRoles}/${ws.teamRoles.length} functions have single accountable owner`,
      explanation: 'Ensures every critical outcome has one human owner with clear D/C/S/J decision rights.',
    },
    {
      id: 'risks',
      label: 'Risk Posture',
      scorePct: Math.round(riskScore),
      status: openHardBlockers > 0 ? 'needs_evidence' : mkStatus(riskScore),
      summary: `${openHardBlockers} open hard blocker(s) • ${ws.risks.length} logged risks`,
      explanation: 'Hard blockers (data permissions, safety, unsustainable unit cost) cannot be averaged away.',
    },
    {
      id: 'commitments',
      label: 'Weekly Commitments',
      scorePct: Math.round(commitmentScore),
      status: mkStatus(commitmentScore),
      summary: `${doneActions}/${allPlanActions.length} 90-day actions completed`,
      explanation: 'Tracks consistent weekly execution discipline on the 90-Day Startup Challenge.',
    },
    {
      id: 'learning_velocity',
      label: 'Learning Velocity',
      scorePct: Math.round(learningScore),
      status: mkStatus(learningScore),
      summary: `${completedExperiments} experiments concluded • ${ws.reviews.length} weekly reviews`,
      explanation: 'Measures completed learning loops (including pivots/stops) rather than raw output volume.',
    },
  ];
}
