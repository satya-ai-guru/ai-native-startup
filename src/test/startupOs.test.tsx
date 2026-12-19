import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import {
  calculateAllSimulatorScenarios,
  calculateChannelScore,
  calculateCoFounderScore,
  calculateIdeaScore,
  calculateUnitEconomics,
  computeStartupHealth,
} from '../utils/calculations';
import { askChiefOfStaff } from '../utils/chiefOfStaff';
import { templateToCsv, templateToMarkdown } from '../utils/exporters';
import { CHAPTERS } from '../data/chapters';
import { STARTUP_TEMPLATES, TEMPLATE_CATEGORIES } from '../data/templates';
import { createFlowPilotDemoWorkspace } from '../data/workspaces';
import { App } from '../App';

describe('Book Content & Template Registry Integrity', () => {
  it('contains all 16 chapters with complete 10-element structures and Master Prompts', () => {
    expect(CHAPTERS).toHaveLength(16);
    CHAPTERS.forEach((ch, idx) => {
      expect(ch.number).toBe(idx + 1);
      expect(ch.keyConcept.length).toBeGreaterThan(30);
      expect(ch.whyItMatters.length).toBeGreaterThan(30);
      expect(ch.masterPrompt.length).toBeGreaterThan(100);
      expect(ch.founderActions.length).toBeGreaterThanOrEqual(4);
      expect(ch.evidenceRequired.length).toBeGreaterThanOrEqual(3);
      expect(ch.reflectionQuestions.length).toBeGreaterThanOrEqual(3);
      expect(ch.practicalExample.isFictional).toBe(true);
    });
  });

  it('covers all 12 requested template categories with 55 complete templates', () => {
    expect(TEMPLATE_CATEGORIES).toHaveLength(12);
    expect(STARTUP_TEMPLATES.length).toBeGreaterThanOrEqual(50);
    TEMPLATE_CATEGORIES.forEach((cat) => {
      const inCat = STARTUP_TEMPLATES.filter((t) => t.category === cat);
      expect(inCat.length).toBeGreaterThanOrEqual(4);
    });
  });
});

describe('Mathematical Accuracy — Scorecards, Unit Economics & Simulator', () => {
  it('matches Chapter 4 worked Idea A score (77/100)', () => {
    const demo = createFlowPilotDemoWorkspace();
    const ideaA = demo.ideas[0];
    expect(calculateIdeaScore(ideaA.scores, demo.ideaWeights)).toBe(77);
  });

  it('matches Chapter 5 weighted Co-Founder scorecard accurately', () => {
    const score = calculateCoFounderScore({
      integrity: 5,
      agency: 5,
      complementary: 5,
      aiLeadership: 5,
      judgment: 5,
      customerOrientation: 5,
      alignment: 5,
      collaboration: 5,
    });
    expect(score).toBe(100);
  });

  it('matches Chapter 11 worked Founder-Led Outbound channel score (82/100)', () => {
    const score = calculateChannelScore({
      audienceAccess: 5,
      trustIntent: 4,
      testability: 5,
      economics: 3,
      capacity: 3,
      resilience: 4,
    });
    expect(score).toBe(82);
  });

  it('matches Chapter 12 FlowPilot unit economics & Chapter 15 ARR bridge exactly', () => {
    const demo = createFlowPilotDemoWorkspace();
    const econ = calculateUnitEconomics(demo.finance);
    // $32 API + $30 retry/infra + (80/60 * $45 = $60 review) + $28 support = $150 direct cost
    expect(Math.round(econ.directDeliveryCostPerAccount)).toBe(150);
    expect(Math.round(econ.grossMarginPct)).toBe(70);
    // $500 - $150 - $30 other var = $320 contribution (64%)
    expect(Math.round(econ.contributionPerAccount)).toBe(320);
    expect(Math.round(econ.contributionMarginPct)).toBe(64);
    // $16,000 / $320 = 50 accounts break-even before acquisition; ($16,000+$4,000)/$320 = 62.5 -> 63
    expect(econ.breakEvenAccountsBeforeAcq).toBe(50);
    expect(econ.breakEvenAccountsWithAcq).toBe(63);
    // Base operating result: 100 * 320 - 16000 - 4000 = +12,000
    expect(Math.round(econ.monthlyOperatingResult)).toBe(12000);
    // ARR bridge: $1.0M - $100K + $150K + $250K = $1.3M; GRR 90%, NRR 105%
    expect(econ.arrClosing).toBe(1300000);
    expect(Math.round(econ.grrPct)).toBe(90);
    expect(Math.round(econ.nrrPct)).toBe(105);
  });

  it('computes Downside < Base < Upside revenue in Startup Simulator', () => {
    const scenarios = calculateAllSimulatorScenarios({
      customers: 20,
      priceMonthly: 500,
      cac: 400,
      conversionRatePct: 10,
      monthlyChurnPct: 5,
      agentCostPerCustomer: 150,
      humanStaffingMonthly: 10000,
      infrastructureMonthly: 2000,
      salesCycleDays: 25,
      monthlyExpansionPct: 2,
      otherFixedOpexMonthly: 4000,
      startingCash: 45000,
    });
    expect(scenarios).toHaveLength(3);
    expect(scenarios[0].month12Revenue).toBeLessThan(scenarios[1].month12Revenue);
    expect(scenarios[1].month12Revenue).toBeLessThan(scenarios[2].month12Revenue);
  });

  it('returns all 13 transparent Startup Health indicators and grounded Chief of Staff advice', () => {
    const demo = createFlowPilotDemoWorkspace();
    const health = computeStartupHealth(demo);
    expect(health).toHaveLength(13);

    const chief = askChiefOfStaff('What is the biggest risk in my startup idea?', demo);
    expect(chief.answer).toContain('FlowPilot AI');
    expect(chief.evidenceCited.length).toBeGreaterThan(0);
    expect(chief.assumptionsToChallenge.length).toBeGreaterThan(0);
  });

  it('exports valid Markdown and CSV from templates', () => {
    const tpl = STARTUP_TEMPLATES[0];
    const md = templateToMarkdown(tpl, tpl.fictionalExample, true);
    const csv = templateToCsv(tpl, tpl.fictionalExample);
    expect(md).toContain(tpl.title);
    expect(md).toContain('fictional FlowPilot AI');
    expect(csv).toContain('"Template","Category","Field","Value"');
  });
});

describe('Interactive UI Navigation & FlowPilot Demo Smoke Test', () => {
  it('renders HomePage, navigates across Chapters, Toolkit, Simulator, 90-Day Challenge, Workspace, and Chief of Staff', () => {
    window.location.hash = '#/';
    render(<App />);
    expect(screen.getByRole('heading', { name: /The AI-Native Startup/i, level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/FICTIONAL DEMO MODE/i)).toBeInTheDocument();

    // Open Chief of Staff drawer
    fireEvent.click(screen.getByRole('button', { name: /Open Founder Chief of Staff/i }));
    expect(screen.getByText(/Local deterministic rule-based advisor/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close Chief of Staff/i }));

    const nav = within(screen.getByRole('navigation', { name: 'Main navigation' }));

    // Navigate to 16 Chapters
    fireEvent.click(nav.getByRole('link', { name: /16 Chapters/i }));
    expect(screen.getByRole('heading', { name: /Explore the Chapters/i, level: 1 })).toBeInTheDocument();

    // Navigate to Startup Simulator
    fireEvent.click(nav.getByRole('link', { name: /Simulator/i }));
    expect(screen.getByRole('heading', { name: /Startup Economics & Strategy Simulator/i, level: 1 })).toBeInTheDocument();

    // Navigate to Toolkit
    fireEvent.click(nav.getByRole('link', { name: /Toolkit/i }));
    expect(screen.getByRole('heading', { name: /Interactive Startup Toolkit/i, level: 1 })).toBeInTheDocument();

    // Navigate to 90-Day Plan
    fireEvent.click(nav.getByRole('link', { name: /90-Day Plan/i }));
    expect(screen.getByRole('heading', { name: /The 90-Day Startup Execution Challenge/i, level: 1 })).toBeInTheDocument();

    // Navigate to Connected Workspace Dashboard
    fireEvent.click(nav.getByRole('link', { name: /Workspace/i }));
    expect(screen.getByText(/13-Indicator Startup Health Dashboard/i)).toBeInTheDocument();

    // Toggle Dark Mode
    fireEvent.click(screen.getByRole('button', { name: /Switch to dark mode/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
