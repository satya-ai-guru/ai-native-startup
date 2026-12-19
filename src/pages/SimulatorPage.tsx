import React, { useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw, Sliders, TrendingUp } from 'lucide-react';
import {
  calculateAllSimulatorScenarios,
  type SimulatorInputs,
} from '../utils/calculations';

const DEFAULT_SIM: SimulatorInputs = {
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
};

interface TradeoffChallenge {
  id: string;
  title: string;
  optionA: { label: string; apply: (i: SimulatorInputs) => SimulatorInputs; rationale: string };
  optionB: { label: string; apply: (i: SimulatorInputs) => SimulatorInputs; rationale: string };
}

const TRADEOFF_CHALLENGES: TradeoffChallenge[] = [
  {
    id: 'hire-vs-agent',
    title: '1. Hire a Full-Time Employee vs. Improve an Agent Workflow',
    optionA: {
      label: 'Hire Full-Time ($10K/mo)',
      apply: (i) => ({ ...i, humanStaffingMonthly: i.humanStaffingMonthly + 10000, conversionRatePct: Math.min(35, i.conversionRatePct + 3) }),
      rationale: 'Adds permanent fixed burn ($10K/mo) immediately. Only pays off if incremental retained contribution exceeds loaded salary.',
    },
    optionB: {
      label: 'Redesign Workflow + Agent',
      apply: (i) => ({ ...i, agentCostPerCustomer: Math.max(40, i.agentCostPerCustomer - 45), infrastructureMonthly: i.infrastructureMonthly + 400 }),
      rationale: 'Cuts per-account delivery/review cost by $45/mo across every customer while keeping fixed burn low — raising contribution margin sustainably.',
    },
  },
  {
    id: 'feature-vs-onboarding',
    title: '2. Build Another Feature vs. Improve Customer Onboarding',
    optionA: {
      label: 'Build New Feature',
      apply: (i) => ({ ...i, otherFixedOpexMonthly: i.otherFixedOpexMonthly + 1500, agentCostPerCustomer: i.agentCostPerCustomer + 20 }),
      rationale: 'Increases scope and inference/maintenance cost without fixing why activated users fail to reach first value.',
    },
    optionB: {
      label: 'Fix Onboarding & First Value',
      apply: (i) => ({ ...i, monthlyChurnPct: Math.max(1.5, i.monthlyChurnPct - 2), conversionRatePct: Math.min(35, i.conversionRatePct + 2) }),
      rationale: 'Cutting monthly churn by 2 points compounds customer count and LTV dramatically faster than adding untested features.',
    },
  },
  {
    id: 'acq-vs-retention',
    title: '3. Increase Acquisition Spend vs. Improve Retention',
    optionA: {
      label: 'Spend More on Acquisition',
      apply: (i) => ({ ...i, cac: i.cac + 250, conversionRatePct: Math.min(35, i.conversionRatePct + 4) }),
      rationale: 'Higher CAC into a leaky bucket drains cash upfront while churn erases gains within months.',
    },
    optionB: {
      label: 'Invest in Repeat Retention',
      apply: (i) => ({ ...i, monthlyChurnPct: Math.max(1.5, i.monthlyChurnPct - 2.5), monthlyExpansionPct: i.monthlyExpansionPct + 1.5 }),
      rationale: 'Retaining and expanding existing happy customers compounds recurring revenue without rising acquisition cost.',
    },
  },
  {
    id: 'expand-vs-deepen',
    title: '4. Expand into a New Market vs. Deepen Current Segment',
    optionA: {
      label: 'Expand New Market Early',
      apply: (i) => ({ ...i, salesCycleDays: i.salesCycleDays + 20, cac: i.cac + 300, agentCostPerCustomer: i.agentCostPerCustomer + 40 }),
      rationale: 'Lengthens sales cycles and raises custom support/delivery costs before core repeatability is proven.',
    },
    optionB: {
      label: 'Deepen Beachhead Segment',
      apply: (i) => ({ ...i, salesCycleDays: Math.max(10, i.salesCycleDays - 7), cac: Math.max(150, i.cac - 100), monthlyExpansionPct: i.monthlyExpansionPct + 2 }),
      rationale: 'Sharp ICP focus shortens sales cycles, lowers CAC via peer referrals, and unlocks second-workflow expansion.',
    },
  },
  {
    id: 'discount-vs-value',
    title: '5. Lower Prices vs. Strengthen Value Proposition',
    optionA: {
      label: 'Cut Price by 25%',
      apply: (i) => ({ ...i, priceMonthly: Math.round(i.priceMonthly * 0.75), conversionRatePct: Math.min(35, i.conversionRatePct + 3) }),
      rationale: 'Squeezes contribution margin steeply because AI inference and support costs do not fall when you discount price.',
    },
    optionB: {
      label: 'Strengthen Verified Outcome (+20% Price)',
      apply: (i) => ({ ...i, priceMonthly: Math.round(i.priceMonthly * 1.2), monthlyChurnPct: Math.max(1.5, i.monthlyChurnPct - 1) }),
      rationale: 'Pricing around measurable customer outcomes expands contribution per account, shortens CAC payback, and funds quality.',
    },
  },
];

export const SimulatorPage: React.FC = () => {
  const [inputs, setInputs] = useState<SimulatorInputs>(DEFAULT_SIM);
  const [activeChallengeNote, setActiveChallengeNote] = useState<string>(
    'Adjust any of the 11 levers below or test one of the 5 founder trade-off challenges to observe hypothetical effects across Downside, Base, and Upside scenarios.'
  );

  const scenarios = useMemo(() => calculateAllSimulatorScenarios(inputs), [inputs]);
  const base = scenarios[1];

  const setField = (key: keyof SimulatorInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  // Build simple clean SVG polyline coordinates for 12-month Base/Downside/Upside revenue
  const maxRev = Math.max(
    10000,
    ...scenarios.flatMap((s) => s.monthlySeries.map((m) => m.revenue))
  );
  const toPoints = (series: { month: number; revenue: number }[]) =>
    series
      .map((pt, idx) => {
        const x = 42 + (idx / 11) * 440;
        const y = 185 - (pt.revenue / maxRev) * 155;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="container section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div style={{ maxWidth: '68ch' }}>
          <span className="badge badge-teal">EDUCATIONAL DECISION SIMULATOR</span>
          <h1 style={{ marginTop: '0.5rem' }}>Startup Economics &amp; Strategy Simulator</h1>
          <p style={{ marginBottom: 0 }}>
            Explore how customer acquisition, pricing, churn, AI inference costs, staffing, and sales cycles interact across 12-month <strong>Downside</strong>, <strong>Base</strong>, and <strong>Upside</strong> scenarios.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setInputs(DEFAULT_SIM);
            setActiveChallengeNote('Reset to default FlowPilot-inspired illustrative baseline.');
          }}
        >
          <RotateCcw size={14} /> Reset Baseline
        </button>
      </div>

      <div className="callout callout-amber" style={{ marginBottom: '1.5rem' }}>
        <div className="callout-title"><AlertTriangle size={15} /> Illustrative Hypothetical Model — Never a Forecast</div>
        <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>{activeChallengeNote}</p>
      </div>

      <div className="grid grid-sidebar" style={{ gridTemplateColumns: '340px minmax(0, 1fr)', alignItems: 'start', marginBottom: '2rem' }}>
        {/* 11 Interactive Levers */}
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Sliders size={18} color="var(--accent-teal)" /> 11 Decision Levers
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.75rem' }}>
            {[
              { key: 'customers' as const, label: 'Starting Customers', min: 1, max: 200, step: 1, suffix: '' },
              { key: 'priceMonthly' as const, label: 'Monthly Price ($)', min: 50, max: 3000, step: 25, suffix: '' },
              { key: 'cac' as const, label: 'Customer Acquisition Cost ($)', min: 50, max: 3000, step: 50, suffix: '' },
              { key: 'conversionRatePct' as const, label: 'Funnel Conversion Rate', min: 2, max: 35, step: 1, suffix: '%' },
              { key: 'monthlyChurnPct' as const, label: 'Monthly Churn Rate', min: 1, max: 20, step: 0.5, suffix: '%' },
              { key: 'agentCostPerCustomer' as const, label: 'AI Agent + Review Cost / Cust ($)', min: 10, max: 600, step: 10, suffix: '' },
              { key: 'humanStaffingMonthly' as const, label: 'Monthly Human Staffing ($)', min: 0, max: 60000, step: 1000, suffix: '' },
              { key: 'infrastructureMonthly' as const, label: 'Infrastructure Fixed ($/mo)', min: 200, max: 15000, step: 200, suffix: '' },
              { key: 'salesCycleDays' as const, label: 'Sales Cycle Length', min: 7, max: 90, step: 1, suffix: ' days' },
              { key: 'monthlyExpansionPct' as const, label: 'Monthly Account Expansion', min: 0, max: 10, step: 0.5, suffix: '%' },
              { key: 'otherFixedOpexMonthly' as const, label: 'Other Monthly Fixed OpEx ($)', min: 0, max: 20000, step: 500, suffix: '' },
            ].map((ctrl) => (
              <div key={ctrl.key}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.15rem' }}>
                  <span>{ctrl.label}</span>
                  <strong className="mono">{inputs[ctrl.key].toLocaleString()}{ctrl.suffix}</strong>
                </div>
                <input
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={inputs[ctrl.key]}
                  aria-label={ctrl.label}
                  onChange={(e) => setField(ctrl.key, Number(e.target.value))}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Live Outputs & Charts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', minWidth: 0 }}>
          {/* Base Summary KPIs */}
          <div className="grid grid-4">
            <div className="kpi-card">
              <div className="kpi-label">Base Month-12 Rev</div>
              <div className="kpi-value">${base.month12Revenue.toLocaleString()}</div>
              <div className="kpi-sub">{base.endingCustomers12m} active customers</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Contribution Margin</div>
              <div className="kpi-value" style={{ color: base.contributionMarginPct >= 50 ? 'var(--accent-teal)' : 'var(--accent-crimson)' }}>
                {Math.round(base.contributionMarginPct)}%
              </div>
              <div className="kpi-sub">${base.month12Contribution.toLocaleString()}/mo</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Ending Cash (M12)</div>
              <div className="kpi-value" style={{ color: base.endingCash12m >= 0 ? 'var(--accent-forest)' : 'var(--accent-crimson)' }}>
                ${base.endingCash12m.toLocaleString()}
              </div>
              <div className="kpi-sub">Start: ${inputs.startingCash.toLocaleString()}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">CAC Payback</div>
              <div className="kpi-value">
                {base.paybackMonths !== null ? `${base.paybackMonths.toFixed(1)} mo` : 'N/A'}
              </div>
              <div className="kpi-sub">Modeled contribution recovery</div>
            </div>
          </div>

          {/* Dominant Constraint Banner */}
          <div className="card" style={{ background: 'var(--bg-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <TrendingUp size={16} color="var(--accent-teal)" />
              <strong>Identified Base Growth Constraint:</strong>
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>{base.growthConstraint}</p>
          </div>

          {/* SVG 12-Month Scenario Trajectory Chart */}
          <div className="card">
            <h4>12-Month Monthly Revenue Trajectory (Downside / Base / Upside)</h4>
            <svg viewBox="0 0 510 215" style={{ width: '100%', height: 'auto', marginTop: '0.5rem' }} role="img" aria-label="12-month revenue comparison chart across downside, base, and upside scenarios">
              <line x1="42" y1="185" x2="482" y2="185" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="42" y1="30" x2="42" y2="185" stroke="var(--border-strong)" strokeWidth="1.2" />
              <text x="6" y="36" fontSize="10" fill="var(--ink-muted)">${Math.round(maxRev / 1000)}K</text>
              <text x="16" y="188" fontSize="10" fill="var(--ink-muted)">$0</text>
              <text x="42" y="205" fontSize="10" fill="var(--ink-muted)">M1</text>
              <text x="255" y="205" fontSize="10" fill="var(--ink-muted)">M6</text>
              <text x="466" y="205" fontSize="10" fill="var(--ink-muted)">M12</text>

              <polyline fill="none" stroke="#15803d" strokeWidth="2.2" strokeDasharray="5 4" points={toPoints(scenarios[2].monthlySeries)} />
              <polyline fill="none" stroke="#0f766e" strokeWidth="3" points={toPoints(scenarios[1].monthlySeries)} />
              <polyline fill="none" stroke="#b91c1c" strokeWidth="2.2" strokeDasharray="4 4" points={toPoints(scenarios[0].monthlySeries)} />
            </svg>
            <div className="btn-row" style={{ fontSize: '0.78rem', marginTop: '0.35rem' }}>
              <span className="badge badge-forest">Upside (dashed green)</span>
              <span className="badge badge-teal">Base (solid teal)</span>
              <span className="badge badge-crimson">Downside (dashed crimson)</span>
            </div>
          </div>

          {/* 3-Scenario Comparison Table */}
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Scenario</th>
                  <th>M12 Customers</th>
                  <th>M12 Revenue</th>
                  <th>Contrib Margin</th>
                  <th>M12 Op Result</th>
                  <th>Ending Cash (M12)</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((sc) => (
                  <tr key={sc.label}>
                    <td>
                      <span className={`badge ${sc.label === 'Downside' ? 'badge-crimson' : sc.label === 'Upside' ? 'badge-forest' : 'badge-teal'}`}>
                        {sc.label}
                      </span>
                    </td>
                    <td className="mono">{sc.endingCustomers12m}</td>
                    <td className="mono">${sc.month12Revenue.toLocaleString()}</td>
                    <td className="mono">{Math.round(sc.contributionMarginPct)}%</td>
                    <td className="mono" style={{ color: sc.month12OperatingResult >= 0 ? 'var(--accent-forest)' : 'var(--accent-crimson)' }}>
                      {sc.month12OperatingResult >= 0 ? '+' : '-'}${Math.abs(sc.month12OperatingResult).toLocaleString()}
                    </td>
                    <td className="mono"><strong>${sc.endingCash12m.toLocaleString()}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 5 Interactive Strategic Trade-Off Challenges */}
      <h2>Five Interactive Founder Trade-Off Challenges</h2>
      <p style={{ maxWidth: '68ch', marginBottom: '1.25rem' }}>
        Click either decision option to immediately apply its hypothetical economic trade-off to the simulator above and study why each choice helps or hurts your cash and capacity.
      </p>
      <div className="grid grid-2">
        {TRADEOFF_CHALLENGES.map((ch) => (
          <div key={ch.id} className="card">
            <h4>{ch.title}</h4>
            <div className="btn-row" style={{ margin: '0.75rem 0' }}>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => {
                  setInputs((prev) => ch.optionA.apply(prev));
                  setActiveChallengeNote(`Applied "${ch.optionA.label}": ${ch.optionA.rationale}`);
                }}
              >
                Test A: {ch.optionA.label}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => {
                  setInputs((prev) => ch.optionB.apply(prev));
                  setActiveChallengeNote(`Applied "${ch.optionB.label}": ${ch.optionB.rationale}`);
                }}
              >
                Test B: {ch.optionB.label}
              </button>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <div><strong>Trade-off A:</strong> {ch.optionA.rationale}</div>
              <div><strong>Trade-off B:</strong> {ch.optionB.rationale}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
