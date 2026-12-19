# Product Requirements Document & Architecture
## The AI-Native Startup — From Curiosity to Company (Living Startup Operating System)

**Author of Source Book:** Satya Gunampalli  
**Source Corpus Analyzed:** Book Blueprint, Preface, Chapters 1–16 (~87,000+ words, 243 tables, 83 diagrams, 16 Master Prompts, FlowPilot AI running case study), and Conclusion.

---

## 1. Product Vision & Philosophy

Transform *The AI-Native Startup: From Curiosity to Company* from a static manuscript into a **living startup operating system** structured around the continuous improvement cycle:

> **Learn → Explore → Create → Validate → Act → Reflect → Improve**

### Core Non-Negotiable Principles
1. **Customer value over fundraising hype:** Prioritize earned revenue, learning, unit economics, and sustainable growth rather than venture capital narratives.
2. **Evidence over speculation:** Explicitly separate **Hypotheses**, **Verified Evidence**, and **Decisions** across every workspace module.
3. **Human judgment at the center:** AI agents execute bounded, evaluated work contracts under human ownership and approval gates; never misrepresent a rule-based system as live external AI.
4. **Actionable sessions:** Every chapter, tool, and workspace view produces a concrete real-world founder action, reusable artifact, or falsifiable experiment.
5. **Privacy & data integrity:** Private startup workspaces remain locally isolated in the user's browser with explicit export/import backups; fictional demonstration data (FlowPilot AI) is clearly labeled throughout.

---

## 2. Information Architecture

### Public Living Book & Discovery Experience
| Route | Section | Core Purpose |
|---|---|---|
| `/` | Home | Editorial landing, Continuous Improvement Cycle, Three Interconnected Flywheels, 10-Persona Path Finder, FlowPilot Demo CTA, 5-Part Book Overview |
| `/about-book` | About the Book | Preface, 10 Fundamental Principles, 9-Stage Journey, What the Book Avoids, Conclusion & First Commitment, Live-Book Index |
| `/about-author` | About the Author | Verified bio of Satya Gunampalli, 30+ years enterprise & AI transformation track record, G5InfoTech, Sunrise Foundation, bibliography |
| `/chapters` | Explore the Chapters | Interactive 5-Part / 16-Chapter library with filter by stage/part, progress indicators, and bookmarking |
| `/chapters/:num` | Chapter Experience (1–16) | 10-part interactive chapter layout: Concept, Why It Matters, Visual Framework + Book Diagrams, FlowPilot Example, Dedicated Interactive Chapter Workshop, Template Link, Verbatim Master Prompt + Live Auto-Fill, Real-World Actions, Stage-Exit Criteria, Reflection Questions |
| `/journey` | Founder Journey & Onboarding | Multi-step onboarding assessment covering stage, goals, experience, domain, weekly hours, team, and challenges → tailored 10-persona pathway & 90-Day Plan initialization |
| `/toolkit` | Interactive Startup Toolkit | 12 categories, 48+ reusable editable templates with Purpose, Instructions, Live Editable Fields, FlowPilot Fictional Example, AI Prompt, Quality Criteria, Next Actions, and MD/CSV/JSON/Print PDF exports |
| `/prompts` | AI Agent Prompt Library | All 16 verbatim Master Prompts + Critical Review Prompts with workspace-connected `[variable]` auto-fill & copy |
| `/simulator` | Startup Simulator | Interactive unit economics & growth simulator with 11 adjustable levers, Downside/Base/Upside scenarios, SVG charts, and 5 strategic trade-off challenges |
| `/challenge` | 90-Day Startup Challenge | Personalized 12-week execution roadmap (Days 1–30 Discover, 31–60 Build & Validate, 61–90 Sell & Learn, Days 85–90 Review Gate) adapting to stage & weekly hours |
| `/resources` | Founder Resources | Live-Book Index, First-Session Walkthrough, Accountability Partner System, Bookmarks, Printable Reference Sheets, Privacy & Data Governance Guide |

### Connected Private Startup Workspace (`/workspace/:module`)
16 interconnected modules sharing a single reactive `WorkspaceState` store:
1. `dashboard` — Startup Health Dashboard (13 transparent indicators + Action Center + Accountability Share)
2. `startup` — My Startup (Company Brief, Workspace Switcher, Isolation & JSON Export/Import)
3. `profile` — My Founder Profile (12-Capability Readiness Assessment, 2-Priority Plan, Founder Journal)
4. `ideas` — My Ideas (Problem Discovery Journal, 8-Criterion Evidence-Aware Weighted Matrix, Red-Flag Blockers)
5. `cofounders` — My Co-Founders (Weighted Scorecard, Skills Matrix, 7 Uncomfortable Conversations, 30-Day Working Trial)
6. `team` — My Team (Org Designer with multi-hat roles, D/C/S/J Decision Rights Matrix, Role Charters, Hiring Decision Canvas)
7. `discovery` — Customer Discoveries (Neutral Interview Generator, Say vs. Do Evidence Tracker, Hypothesis Registry, ICP & Paid-Pilot Checklist)
8. `product` — Product Roadmap (Spec-Driven PRD & MVP Builder, 9-Gate Release Readiness, PMF Evidence Dashboard & Cohort Heatmap)
9. `agents` — AI Agent Registry (7+ Preconfigured Role Templates, 10-Field Work Contracts, Staged Autonomy, Human Approval Queue, Evaluations)
10. `experiments` — Experiments (Cross-module Experiment Log with pre-registered success/stop criteria & outcomes)
11. `sales` — Sales Pipeline (ICP, Strict Exit-Evidence Pipeline separating Intent/Invoiced/Cash, Outreach, Objections, First 10 Customers Challenge)
12. `distribution` — Distribution Strategy (10-Channel Lab, 6-Criteria Weighted Scorecard, Channel Experiments, CAC vs. Retained Value)
13. `finance` — Financial Models (Actuals vs. Scenarios Pricing/Unit Economics, AI Inference+Retry+Review Cost, Break-even, 3-Month Rolling Cash, 7-Stage 0→$100M Roadmap & ARR Bridge)
14. `risks` — Risks & Decisions (Hard-Blocker Risk Register + Immutable Decision Log)
15. `plan90` — My 90-Day Plan (Connected weekly milestones, action items, evidence gates, Continue/Revise/Pause/Stop review)
16. `reviews` — Weekly Reviews & Three Flywheels (Human / AI Agent / Organization weekly improvement logger + Friday Review)

Plus a globally accessible **AI Founder Chief of Staff** drawer (deterministic rule-based intelligence engine reading live workspace state, with clear transparency badge).

---

## 3. Target User Journeys (10 Personas)

1. **Curiosity Explorer (No Idea Yet)** → Ch. 1–4, Problem Journal, Idea Matrix, 14-Day Discovery Sprint.
2. **Idea Holder (Unsure How to Execute)** → Ch. 2, 4, 7, 16, Hypothesis Registry, Interview Generator, 90-Day Challenge.
3. **Nontechnical Builder Using AI** → Ch. 1, 3, 7, 8, Agent Work Contracts, Spec-Driven PRD, Concierge MVP.
4. **Technical Founder Needing Commercial Skills** → Ch. 4, 7, 10, 11, 12, Founder-Led Sales, Pricing & Economics.
5. **Solo Founder Seeking Co-Founders** → Ch. 5–6, Capability Gap Map, Co-Founder Scorecard, 30-Day Working Trial.
6. **Newly Formed Founding Team** → Ch. 6, 7, 8, Operating Charter, D/C/S/J Decision Rights, Weekly Cadence.
7. **Post-MVP Searching for PMF** → Ch. 9, Activation/Cohort Heatmap, Survey Analysis, Persevere/Pivot/Park/Stop.
8. **Seeking First Paying Customers** → Ch. 10–11, First 10 Customers Challenge, Offer Builder, Outreach & Pipeline.
9. **Revenue Business Scaling Sustainably** → Ch. 12–15, Unit Economics, Org Architecture, Hiring Canvas, 0→$100M Roadmap.
10. **Mentor / Advisor / Educator** → FlowPilot AI Demo Sandbox, Accountability Reviews, Printable Templates & Rubrics.

---

## 4. Connected Data Model & Cross-Module Integration

```
WorkspaceState (isolated per workspaceId in localStorage)
├── meta: { id, name, isDemo, createdAt, updatedAt, privacyAcknowledged }
├── onboarding: { persona, stage, weeklyHours, experience, domain, teamType, challenges[], completed }
├── startup: { name, tagline, segment, problemStatement, valueHypothesis, stage, billingModel, targetPrice }
├── founderProfile: { name, scores[12], priorities[2], journalEntries[], firstCommitment }
├── ideas[]: { id, title, segment, problem, alternative, scores[8], weights[8], confidence, redFlags[], status }
│     └── promotes into → startup.problemStatement, hypotheses[], product.prd
├── cofounders[]: { id, name, capabilities[], scorecard[8], trialTasks[], status }
├── team: { members[], roleAssignments (CEO/CTO/CPO/Mktg/Rev/GTM/CS/Ops/AI), decisionMatrix[11], hiringDecisions[] }
├── discovery: { icp, interviews[] (said vs did), hypotheses[] (status: unverified/supported/contradicted), pilotChecklist[] }
├── product: { prd, mvpScope[], userJourney[], releaseGates[9], pmfCohorts[], pmfDimensions[8], pmfDecision }
├── agents[]: { id, name, role, owner, purpose, intent, context, tools, permissions, deliverables, evalCriteria, approvalGate, feedbackLoop, autonomyLevel, pendingApprovals[] }
├── experiments[]: { id, title, module, hypothesis, method, successCriteria, stopCriteria, observedResult, decision, owner, dueDate }
├── sales: { prospects[] (stage, intentAmount, invoicedAmount, cashCollected), objections[], outreachDrafts[], firstTenCount }
├── distribution: { channels[10] (scores[6]), channelExperiments[] }
├── finance: { mode: 'actual'|'scenario', accounts, price, directAiCost, retryCost, reviewMinutes, hourlyRate, otherVarCost, fixedOpex, acqSpend, newAccounts, cashMonths[3], arrBridge }
├── risks[]: { id, title, severity, isHardBlocker, mitigation, owner, status }
├── decisions[]: { id, date, title, decision, evidence, dissent, owner, reviewDate }
├── plan90: { startDate, weeklyHours, currentWeek, phases[3], weeks[12], day90Decision }
├── reviews[]: { id, weekEnding, intended, actual, learned, humanImprovement, agentImprovement, orgImprovement, nextAction }
├── actions: { completedChapterActions{}, bookmarks[], accountabilityPartner }
└── templateInstances: { [templateId]: { fields, updatedAt }[] }
```

---

## 5. Visual Design System

- **Aesthetic Direction:** Warm Editorial Operating System (inspired by Stripe Press, Harvard Business Review, and the book's own Slate-Navy + Emerald-Teal diagrams).
- **Color Palette (Light Mode):**
  - Canvas: `#FAF9F6` (warm alabaster paper)
  - Surface: `#FFFFFF` | Subtle Tint: `#EFF6F5` (soft mint-mist)
  - Primary Ink: `#142F43` (deep editorial slate-navy)
  - Secondary Ink: `#475D6E`
  - Primary Accent: `#0F766E` (emerald-teal)
  - Hypothesis / Caution: `#B45309` (warm amber)
  - Risk / Blocker: `#B91C1C` (editorial crimson)
- **Color Palette (Dark Mode):**
  - Canvas: `#0B1822` (deep oceanic slate — zero purple/violet!)
  - Surface: `#122330` | Elevated: `#182E3F`
  - Primary Ink: `#F1F5F4` | Accent: `#2DD4BF`
- **Typography:** `Newsreader` (editorial serif headings & quotes) + `Plus Jakarta Sans` (clean readable body & UI) + `JetBrains Mono` (numbers, formulas, prompts).
- **Accessibility:** WCAG AA contrast, semantic landmarks, keyboard navigation, skip-to-content, responsive breakpoints (mobile, tablet, desktop), `@media print` for clean PDF output.

---

## 6. Acceptance Criteria

- All 16 chapters include all 10 required elements and a working chapter-specific interactive workshop.
- All 12 template categories (48+ templates) support live editing, FlowPilot fictional examples, AI prompts, and Markdown/CSV/JSON/Print export.
- All mathematical calculators (Idea Scorecard, Channel Scorecard, Unit Economics, Break-even, CAC Payback, LTV, ARR Bridge, Startup Simulator) are verified by automated Vitest tests.
- Connected workspace propagates updates across modules (e.g., Ideas → Discovery → Product → Sales → 90-Day Plan → Dashboard → Chief of Staff).
- FlowPilot AI fictional demonstration workspace is fully populated and explicitly labeled fictional on every screen.
- Zero broken internal routes, zero console errors, responsive across mobile and desktop, light/dark modes functional.
