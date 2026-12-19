export type EvidenceTag = 'verified_behavior' | 'customer_statement' | 'secondary_source' | 'hypothesis';

export type StageId =
  | 'curiosity'
  | 'discovery'
  | 'team_formation'
  | 'validation'
  | 'mvp_build'
  | 'pmf_search'
  | 'first_revenue'
  | 'scaling';

export type PersonaId =
  | 'no_idea'
  | 'idea_no_execution'
  | 'nontechnical_ai'
  | 'technical_commercial'
  | 'seeking_cofounders'
  | 'new_team'
  | 'searching_pmf'
  | 'seeking_first_customers'
  | 'scaling_revenue'
  | 'mentor_educator';

export interface ChapterDiagram {
  src: string;
  caption: string;
}

export interface ChapterData {
  number: number;
  partNumber: number;
  partTitle: string;
  title: string;
  subtitle: string;
  openingHook: string;
  keyConcept: string;
  whyItMatters: string;
  traditionalVsAiNative: {
    dimension: string;
    traditional: string;
    aiNative: string;
  }[];
  visualFrameworkTitle: string;
  visualFrameworkSteps: { label: string; detail: string }[];
  diagrams: ChapterDiagram[];
  practicalExample: {
    title: string;
    isFictional: true;
    narrative: string;
    keyNumbers: string[];
    decision: string;
  };
  workshopType: string;
  workshopTitle: string;
  workshopDescription: string;
  templateIds: string[];
  masterPromptTitle: string;
  masterPrompt: string;
  criticalReviewPrompt: string;
  founderActions: string[];
  evidenceRequired: string[];
  reflectionQuestions: string[];
  authorQuote: string;
}

export interface IdeaCandidate {
  id: string;
  title: string;
  segment: string;
  problem: string;
  currentAlternative: string;
  willingnessHypothesis: string;
  distributionFeasibility: string;
  scores: {
    severity: number;
    frequency: number;
    buyerWillingness: number;
    distribution: number;
    founderFit: number;
    differentiation: number;
    feasibility: number;
    economics: number;
  };
  evidenceConfidence: EvidenceTag;
  redFlags: string[];
  status: 'exploring' | 'selected' | 'parked' | 'stopped';
  nextExperiment: string;
}

export interface CoFounderCandidate {
  id: string;
  name: string;
  roleFocus: string;
  strengths: string[];
  scores: {
    integrity: number;
    agency: number;
    complementary: number;
    aiLeadership: number;
    judgment: number;
    customerOrientation: number;
    alignment: number;
    collaboration: number;
  };
  trialStatus: 'evaluating' | 'in_trial' | 'committed' | 'declined';
  trialNotes: string;
  unresolvedConcerns: string;
}

export interface TeamRoleAssignment {
  functionName: string;
  ownerName: string;
  accountableOutcome: string;
  aiSupport: string;
  escalationBoundary: string;
}

export interface DecisionRightRow {
  decisionArea: string;
  ceo: 'D' | 'C' | 'S' | 'J';
  cto: 'D' | 'C' | 'S' | 'J';
  cpo: 'D' | 'C' | 'S' | 'J';
}

export interface CustomerInterview {
  id: string;
  date: string;
  participant: string;
  segment: string;
  buyingRole: 'User' | 'Champion' | 'Buyer' | 'Gatekeeper';
  whatTheySaid: string;
  whatTheyDid: string;
  currentAlternative: string;
  signalStrength: 'compliment' | 'past_behavior' | 'time_committed' | 'paid_pilot' | 'renewal';
  contradiction: string;
}

export interface HypothesisItem {
  id: string;
  category: 'Problem' | 'Customer' | 'Buyer' | 'Offer/Price' | 'Distribution' | 'Feasibility' | 'Economics';
  statement: string;
  status: 'unverified' | 'supported' | 'mixed' | 'contradicted';
  evidenceSource: string;
  nextTest: string;
}

export interface AgentRecord {
  id: string;
  name: string;
  role: 'Research' | 'Product' | 'Engineering' | 'Marketing' | 'Sales' | 'Customer Success' | 'Operations';
  humanOwner: string;
  purpose: string;
  intentGoals: string;
  requiredContext: string;
  knowledgeSources: string;
  skillsTools: string;
  permissionsConstraints: string;
  deliverables: string;
  evaluationCriteria: string;
  humanApprovalReq: string;
  feedbackMechanism: string;
  autonomyLevel: 'Draft Only' | 'Bounded Action' | 'Monitored Execution';
  acceptedRuns: number;
  totalRuns: number;
  pendingApprovalItem?: string;
}

export interface ExperimentItem {
  id: string;
  title: string;
  module: 'Discovery' | 'Product' | 'Sales' | 'Distribution' | 'Pricing' | 'Operations';
  hypothesis: string;
  method: string;
  successCriteria: string;
  stopCriteria: string;
  owner: string;
  dueDate: string;
  status: 'planned' | 'running' | 'awaiting_review' | 'completed';
  observedResult: string;
  decision: 'pending' | 'advance' | 'revise' | 'park' | 'stop';
}

export interface SalesProspect {
  id: string;
  account: string;
  buyer: string;
  stage: 'Identified' | 'Reached' | 'Discovery' | 'Qualified' | 'Proposal' | 'Paid' | 'Retained' | 'Lost';
  exitEvidence: string;
  intentValue: number;
  invoicedAmount: number;
  cashCollected: number;
  nextStep: string;
  owner: string;
  constraint: string;
}

export interface DistributionChannel {
  id: string;
  name: string;
  scores: {
    audienceAccess: number;
    trustIntent: number;
    testability: number;
    economics: number;
    capacity: number;
    resilience: number;
  };
  experimentStatus: 'not_started' | 'testing' | 'proven' | 'parked';
  budgetSpent: number;
  qualifiedLeads: number;
  paidCustomers: number;
  retainedCustomers: number;
  notes: string;
}

export interface RiskItem {
  id: string;
  title: string;
  category: 'Market' | 'Product' | 'Technical' | 'Security/Data' | 'Economics' | 'Team';
  severity: 'high' | 'medium' | 'low';
  isHardBlocker: boolean;
  owner: string;
  mitigation: string;
  status: 'open' | 'mitigating' | 'resolved';
}

export interface DecisionLogItem {
  id: string;
  date: string;
  title: string;
  decision: string;
  evidenceBasis: string;
  dissentOrRisk: string;
  owner: string;
  reviewDate: string;
}

export interface WeeklyReviewItem {
  id: string;
  weekEnding: string;
  intendedOutcome: string;
  actualOutcome: string;
  keyLearning: string;
  humanImprovement: string;
  agentImprovement: string;
  orgImprovement: string;
  nextCommitment: string;
}

export interface WeekPlanItem {
  week: number;
  phase: 'Discover' | 'Build & Validate' | 'Sell & Learn';
  title: string;
  goal: string;
  actions: { id: string; text: string; done: boolean }[];
  evidenceRequired: string;
  reflectionQuestion: string;
  notes: string;
}

export interface FinancialModelState {
  dataMode: 'actual' | 'scenario';
  pricingModel: 'subscription' | 'usage' | 'productized_service';
  activeAccounts: number;
  pricePerAccount: number;
  modelApiCostPerAccount: number;
  retryInfraCostPerAccount: number;
  humanReviewMinutesPerAccount: number;
  humanHourlyRate: number;
  directSupportPerAccount: number;
  otherVariableCostPerAccount: number;
  fixedMonthlyOpex: number;
  monthlyAcquisitionSpend: number;
  newAccountsPerMonth: number;
  monthlyChurnRatePct: number;
  openingCash: number;
  monthlyCollections: number;
  monthlyCashPayments: number;
  arrOpening: number;
  arrChurnContraction: number;
  arrExpansion: number;
  arrNew: number;
}

export interface ProductState {
  prdTitle: string;
  targetUserJob: string;
  firstValueDefinition: string;
  mvpInScope: string[];
  mvpOutOfScope: string[];
  userJourneySteps: string[];
  releaseGates: { id: string; label: string; verified: boolean }[];
  pmfCohorts: {
    cohort: string;
    startCount: number;
    w1: number | null;
    w2: number | null;
    w3: number | null;
    w4: number | null;
  }[];
  pmfDimensions: {
    dimension: string;
    status: 'supported' | 'mixed' | 'weak' | 'not_observed';
    evidence: string;
  }[];
  pmfDecision: 'persevere' | 'pivot' | 'park' | 'stop';
}

export interface WorkspaceState {
  meta: {
    id: string;
    name: string;
    isDemo: boolean;
    updatedAt: string;
  };
  onboarding: {
    completed: boolean;
    persona: PersonaId;
    stage: StageId;
    weeklyHours: number;
    experience: string;
    domain: string;
    teamComposition: string;
    primaryChallenge: string;
    goal: string;
  };
  startup: {
    name: string;
    tagline: string;
    segment: string;
    problemStatement: string;
    valueHypothesis: string;
    stage: StageId;
    offerSummary: string;
  };
  founderProfile: {
    founderName: string;
    capabilities: Record<string, number>;
    topPriorities: [string, string];
    journalEntries: { id: string; date: string; prompt: string; entry: string }[];
    firstCommitment: {
      problem: string;
      personToLearnFrom: string;
      firstAssumption: string;
      nextAction: string;
      actionDate: string;
      accountabilityPartner: string;
      firstReviewDate: string;
    };
  };
  ideas: IdeaCandidate[];
  ideaWeights: {
    severity: number;
    frequency: number;
    buyerWillingness: number;
    distribution: number;
    founderFit: number;
    differentiation: number;
    feasibility: number;
    economics: number;
  };
  cofounders: CoFounderCandidate[];
  teamRoles: TeamRoleAssignment[];
  decisionMatrix: DecisionRightRow[];
  hiringDecisions: {
    id: string;
    constraint: string;
    alternativesTested: string;
    recommendation: 'workflow_fix' | 'agent' | 'fractional' | 'full_time' | 'defer';
    rationale: string;
    reviewDate: string;
  }[];
  discovery: {
    icpSegment: string;
    icpWorkflow: string;
    icpTrigger: string;
    icpAlternative: string;
    icpBuyerConstraints: string;
    icpExclusions: string;
    interviews: CustomerInterview[];
    hypotheses: HypothesisItem[];
    paidPilotChecklist: { id: string; label: string; checked: boolean }[];
  };
  product: ProductState;
  agents: AgentRecord[];
  experiments: ExperimentItem[];
  sales: {
    prospects: SalesProspect[];
    objections: { id: string; objection: string; evidence: string; responseExperiment: string }[];
    firstTenTarget: number;
  };
  distribution: DistributionChannel[];
  finance: FinancialModelState;
  risks: RiskItem[];
  decisions: DecisionLogItem[];
  plan90: {
    startedAt: string;
    weeklyHours: number;
    currentWeek: number;
    weeks: WeekPlanItem[];
    day90Decision: 'pending' | 'continue' | 'revise' | 'pause' | 'stop';
    day90Rationale: string;
  };
  reviews: WeeklyReviewItem[];
  actions: {
    completedChapterActions: Record<string, boolean>;
    bookmarks: string[];
    accountabilityPartnerName: string;
    accountabilityPartnerEmail: string;
    remindersOptIn: boolean;
  };
  savedTemplates: Record<string, Record<string, string>>;
}

export interface TemplateField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'number';
  placeholder?: string;
  options?: string[];
}

export interface StartupTemplate {
  id: string;
  category:
    | 'Founder development'
    | 'Idea discovery'
    | 'Founding team'
    | 'Customer discovery'
    | 'Product'
    | 'AI agents'
    | 'Sales'
    | 'Distribution'
    | 'Finance'
    | 'Organization'
    | 'Hiring'
    | 'Execution';
  title: string;
  chapterRef: number;
  purpose: string;
  instructions: string;
  fields: TemplateField[];
  fictionalExample: Record<string, string>;
  aiPrompt: string;
  qualityCriteria: string[];
  nextActions: string[];
}
