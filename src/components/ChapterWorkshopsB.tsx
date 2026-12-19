import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Plus } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { calculateChannelScore, calculateUnitEconomics } from '../utils/calculations';
import { REVENUE_STAGES } from '../data/chapters';
import { ThreeFlywheelsVisual } from './ThreeFlywheelsVisual';
import type { SalesProspect } from '../types/startup';

/* ============================================================================
 * CHAPTER 9: Product-Market Fit Evidence Dashboard
 * ============================================================================ */
export const Ch9PmfWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const { pmfCohorts, pmfDimensions, pmfDecision } = activeWorkspace.product;

  const cycleStatus = (
    cur: 'supported' | 'mixed' | 'weak' | 'not_observed'
  ): 'supported' | 'mixed' | 'weak' | 'not_observed' => {
    const order: ('supported' | 'mixed' | 'weak' | 'not_observed')[] = [
      'not_observed',
      'weak',
      'mixed',
      'supported',
    ];
    return order[(order.indexOf(cur) + 1) % order.length];
  };

  return (
    <div>
      <div className="callout callout-amber" style={{ marginTop: 0 }}>
        <div className="callout-title"><AlertTriangle size={15} /> Uncertainty &amp; Small-Sample Discipline</div>
        <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>
          Gray cells represent immature observation windows — never treat unobservable periods as zero churn or confirmed product-market fit. Recommend bounded experiments instead of prematurely declaring PMF.
        </p>
      </div>

      <h4>Cohort Retention Heatmap (Raw Counts Alongside Rates)</h4>
      <div className="table-wrap" style={{ marginBottom: '1.25rem' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Cohort</th>
              <th>Start (n)</th>
              <th>Cycle 1</th>
              <th>Cycle 2</th>
              <th>Cycle 3</th>
              <th>Cycle 4</th>
            </tr>
          </thead>
          <tbody>
            {pmfCohorts.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
                  No cohorts logged yet — activate your first design-partner cohort to track repeat behavior.
                </td>
              </tr>
            ) : (
              pmfCohorts.map((c) => (
                <tr key={c.cohort}>
                  <td><strong>{c.cohort}</strong></td>
                  <td className="mono">{c.startCount}</td>
                  {[c.w1, c.w2, c.w3, c.w4].map((val, i) => {
                    if (val === null) {
                      return (
                        <td key={i}>
                          <span className="cohort-cell cohort-immature">Unobserved</span>
                        </td>
                      );
                    }
                    const pct = c.startCount > 0 ? Math.round((val / c.startCount) * 100) : 0;
                    return (
                      <td key={i}>
                        <span
                          className="cohort-cell"
                          style={{
                            background: pct >= 60 ? 'var(--accent-teal-soft)' : 'var(--accent-amber-soft)',
                            color: pct >= 60 ? 'var(--accent-teal)' : 'var(--accent-amber)',
                          }}
                        >
                          {val}/{c.startCount} ({pct}%)
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h4>8 PMF Diagnostic Dimensions (Click to Update Status)</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.65rem' }}>
            {pmfDimensions.map((dim, idx) => (
              <div
                key={dim.dimension}
                className="panel-subtle"
                style={{ padding: '0.65rem 0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}
              >
                <div>
                  <strong style={{ fontSize: '0.86rem' }}>{dim.dimension}</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{dim.evidence}</div>
                </div>
                <button
                  type="button"
                  className={`badge ${
                    dim.status === 'supported'
                      ? 'badge-forest'
                      : dim.status === 'mixed'
                        ? 'badge-amber'
                        : dim.status === 'weak'
                          ? 'badge-crimson'
                          : 'badge-neutral'
                  }`}
                  style={{ border: 'none', cursor: 'pointer', flexShrink: 0 }}
                  onClick={() =>
                    updateWorkspace((prev) => ({
                      ...prev,
                      product: {
                        ...prev.product,
                        pmfDimensions: prev.product.pmfDimensions.map((d, i) =>
                          i === idx ? { ...d, status: cycleStatus(d.status) } : d
                        ),
                      },
                    }))
                  }
                >
                  {dim.status.replace('_', ' ')}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h4>Evidence-Based Working Decision</h4>
          <p style={{ fontSize: '0.85rem' }}>
            Choose your next commitment strictly from customer behavior, retention, and economics — not sunk effort.
          </p>
          <div className="btn-row" style={{ marginBottom: '1rem' }}>
            {(['persevere', 'pivot', 'park', 'stop'] as const).map((dec) => (
              <button
                key={dec}
                type="button"
                className={`btn btn-sm ${pmfDecision === dec ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() =>
                  updateWorkspace((prev) => ({
                    ...prev,
                    product: { ...prev.product, pmfDecision: dec },
                  }))
                }
              >
                {dec.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="callout">
            <div className="callout-title">Recommended Next Experiment</div>
            <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>
              {pmfDecision === 'persevere'
                ? 'Target the #1 activation or repeat-use friction point with a 14-day bounded experiment while expanding outside your personal network.'
                : pmfDecision === 'pivot'
                  ? 'Change exactly ONE central hypothesis (segment, workflow, or delivery model such as productized service) and re-run neutral buyer tests.'
                  : pmfDecision === 'park'
                    ? 'Document the exact access or timing blocker and schedule a clear revisit trigger.'
                    : 'Preserve every customer lesson cleanly — stopping an unpromising direction with evidence is high-agency founder judgment.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 10: Founder-Led Sales & First 10 Customers Workspace
 * ============================================================================ */
export const Ch10SalesWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [account, setAccount] = useState('');
  const [buyer, setBuyer] = useState('');
  const [intentVal, setIntentVal] = useState(500);

  const paidCount = activeWorkspace.sales.prospects.filter(
    (p) => p.stage === 'Paid' || p.stage === 'Retained'
  ).length;
  const totalCash = activeWorkspace.sales.prospects.reduce((s, p) => s + p.cashCollected, 0);
  const totalIntent = activeWorkspace.sales.prospects.reduce((s, p) => s + p.intentValue, 0);

  const addProspect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!account.trim()) return;
    const next: SalesProspect = {
      id: `sp-${Date.now()}`,
      account: account.trim(),
      buyer: buyer.trim() || 'Budget Owner TBD',
      stage: 'Discovery',
      exitEvidence: 'Initial discovery scheduled — verify recent incident & buyer authority.',
      intentValue: intentVal,
      invoicedAmount: 0,
      cashCollected: 0,
      nextStep: 'Run 25-min discovery & confirm supported input format.',
      owner: activeWorkspace.founderProfile.founderName,
      constraint: 'Verify data approval gatekeeper',
    };
    updateWorkspace((prev) => ({
      ...prev,
      sales: { ...prev.sales, prospects: [next, ...prev.sales.prospects] },
    }));
    setAccount('');
    setBuyer('');
  };

  const updateStage = (id: string, stage: SalesProspect['stage']) => {
    updateWorkspace((prev) => ({
      ...prev,
      sales: {
        ...prev.sales,
        prospects: prev.sales.prospects.map((p) => {
          if (p.id !== id) return p;
          const cash = stage === 'Paid' || stage === 'Retained' ? Math.max(p.cashCollected, p.intentValue) : p.cashCollected;
          return { ...p, stage, cashCollected: cash };
        }),
      },
    }));
  };

  return (
    <div>
      <div className="grid grid-3" style={{ marginBottom: '1.25rem' }}>
        <div className="kpi-card">
          <div className="kpi-label">First 10 Customers Challenge</div>
          <div className="kpi-value">{paidCount} / {activeWorkspace.sales.firstTenTarget}</div>
          <div className="progress-track" style={{ marginTop: '0.45rem' }}>
            <div className="progress-fill" style={{ width: `${Math.min(100, (paidCount / 10) * 100)}%` }} />
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Actual Cash Collected</div>
          <div className="kpi-value" style={{ color: 'var(--accent-teal)' }}>${totalCash.toLocaleString()}</div>
          <div className="kpi-sub">Verified receipts only</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Nonbinding Intent / Pipeline</div>
          <div className="kpi-value">${totalIntent.toLocaleString()}</div>
          <div className="kpi-sub">Never count intent as revenue</div>
        </div>
      </div>

      <form onSubmit={addProspect} className="panel-subtle" style={{ marginBottom: '1rem' }}>
        <div className="grid grid-4" style={{ alignItems: 'end' }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Prospect Account</label>
            <input className="input" value={account} onChange={(e) => setAccount(e.target.value)} placeholder="Account name" required />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Authorized Buyer</label>
            <input className="input" value={buyer} onChange={(e) => setBuyer(e.target.value)} placeholder="VP Ops / COO" />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Bounded Offer Value ($)</label>
            <input type="number" className="input" value={intentVal} onChange={(e) => setIntentVal(Number(e.target.value) || 0)} />
          </div>
          <button type="submit" className="btn btn-primary">
            <Plus size={14} /> Add Account
          </button>
        </div>
      </form>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Account &amp; Buyer</th>
              <th>Stage</th>
              <th>Exit Evidence</th>
              <th>Cash Collected</th>
              <th>Next Step</th>
            </tr>
          </thead>
          <tbody>
            {activeWorkspace.sales.prospects.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong>{p.account}</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{p.buyer}</div>
                </td>
                <td>
                  <select
                    className="select"
                    style={{ width: '130px', padding: '0.35rem' }}
                    value={p.stage}
                    onChange={(e) => updateStage(p.id, e.target.value as SalesProspect['stage'])}
                  >
                    {['Identified', 'Reached', 'Discovery', 'Qualified', 'Proposal', 'Paid', 'Retained', 'Lost'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </td>
                <td style={{ fontSize: '0.82rem' }}>{p.exitEvidence}</td>
                <td className="mono"><strong>${p.cashCollected.toLocaleString()}</strong></td>
                <td style={{ fontSize: '0.82rem' }}>{p.nextStep}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 11: Distribution Strategy Laboratory
 * ============================================================================ */
export const Ch11DistributionWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const sorted = [...activeWorkspace.distribution].sort(
    (a, b) => calculateChannelScore(b.scores) - calculateChannelScore(a.scores)
  );

  return (
    <div>
      <p style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>
        Compare all 10 channels using Chapter 11&apos;s transparent scorecard (Audience Access 25%, Trust 20%, Economics 20%, Testability 15%, Capacity 10%, Resilience 10%). Run 1 primary + 1 comparison test at a time.
      </p>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Channel</th>
              <th>Score / 100</th>
              <th>Access (1–5)</th>
              <th>Trust (1–5)</th>
              <th>Status</th>
              <th>Paid / Retained</th>
              <th>Spend ($)</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((ch) => {
              const score = calculateChannelScore(ch.scores);
              return (
                <tr key={ch.id}>
                  <td>
                    <strong>{ch.name}</strong>
                    {ch.notes && <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)' }}>{ch.notes}</div>}
                  </td>
                  <td><span className="badge badge-teal">{score}/100</span></td>
                  <td>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={ch.scores.audienceAccess}
                      style={{ width: '74px' }}
                      aria-label={`${ch.name} audience access`}
                      onChange={(e) =>
                        updateWorkspace((prev) => ({
                          ...prev,
                          distribution: prev.distribution.map((c) =>
                            c.id === ch.id
                              ? { ...c, scores: { ...c.scores, audienceAccess: Number(e.target.value) } }
                              : c
                          ),
                        }))
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={ch.scores.trustIntent}
                      style={{ width: '74px' }}
                      aria-label={`${ch.name} trust intent`}
                      onChange={(e) =>
                        updateWorkspace((prev) => ({
                          ...prev,
                          distribution: prev.distribution.map((c) =>
                            c.id === ch.id
                              ? { ...c, scores: { ...c.scores, trustIntent: Number(e.target.value) } }
                              : c
                          ),
                        }))
                      }
                    />
                  </td>
                  <td>
                    <select
                      className="select"
                      style={{ width: '125px', padding: '0.32rem' }}
                      value={ch.experimentStatus}
                      onChange={(e) =>
                        updateWorkspace((prev) => ({
                          ...prev,
                          distribution: prev.distribution.map((c) =>
                            c.id === ch.id
                              ? { ...c, experimentStatus: e.target.value as typeof c.experimentStatus }
                              : c
                          ),
                        }))
                      }
                    >
                      <option value="not_started">Not Started</option>
                      <option value="testing">Testing</option>
                      <option value="proven">Proven</option>
                      <option value="parked">Parked</option>
                    </select>
                  </td>
                  <td className="mono">{ch.paidCustomers} / {ch.retainedCustomers}</td>
                  <td className="mono">${ch.budgetSpent}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 12: Business Models & Unit Economics Calculator
 * ============================================================================ */
export const Ch12EconomicsWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const f = activeWorkspace.finance;
  const econ = calculateUnitEconomics(f);

  const setNum = (key: keyof typeof f, val: number) => {
    updateWorkspace((prev) => ({
      ...prev,
      finance: { ...prev.finance, [key]: val },
    }));
  };

  return (
    <div>
      <div
        className={`callout ${f.dataMode === 'scenario' ? 'callout-amber' : ''}`}
        style={{ marginTop: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}
      >
        <div>
          <div className="callout-title">
            {f.dataMode === 'actual' ? 'Actual Observed Operating Records' : 'Hypothetical Planning Scenario (Not Confirmed Actuals)'}
          </div>
          <p style={{ marginBottom: 0, fontSize: '0.82rem' }}>
            Always distinguish verified accounting records from planning assumptions. Includes AI inference, retries, human review, and support.
          </p>
        </div>
        <div className="btn-row">
          <button
            type="button"
            className={`btn btn-sm ${f.dataMode === 'actual' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => updateWorkspace((p) => ({ ...p, finance: { ...p.finance, dataMode: 'actual' } }))}
          >
            Actual Data
          </button>
          <button
            type="button"
            className={`btn btn-sm ${f.dataMode === 'scenario' ? 'btn-navy' : 'btn-secondary'}`}
            onClick={() => updateWorkspace((p) => ({ ...p, finance: { ...p.finance, dataMode: 'scenario' } }))}
          >
            Hypothetical Scenario
          </button>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="panel-subtle">
          <h4>Model Inputs (Per Account / Month)</h4>
          <div className="grid grid-2">
            <div className="field">
              <label>Pricing Model</label>
              <select
                className="select"
                value={f.pricingModel}
                onChange={(e) =>
                  updateWorkspace((p) => ({
                    ...p,
                    finance: { ...p.finance, pricingModel: e.target.value as typeof f.pricingModel },
                  }))
                }
              >
                <option value="subscription">Subscription</option>
                <option value="usage">Usage-Based</option>
                <option value="productized_service">Productized Service</option>
              </select>
            </div>
            <div className="field">
              <label>Active Paying Accounts</label>
              <input type="number" className="input" value={f.activeAccounts} onChange={(e) => setNum('activeAccounts', Number(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Monthly Price / Account ($)</label>
              <input type="number" className="input" value={f.pricePerAccount} onChange={(e) => setNum('pricePerAccount', Number(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>AI Model / API Cost ($)</label>
              <input type="number" className="input" value={f.modelApiCostPerAccount} onChange={(e) => setNum('modelApiCostPerAccount', Number(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Retries, Tools &amp; Infra ($)</label>
              <input type="number" className="input" value={f.retryInfraCostPerAccount} onChange={(e) => setNum('retryInfraCostPerAccount', Number(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Human Review Minutes / Mo</label>
              <input type="number" className="input" value={f.humanReviewMinutesPerAccount} onChange={(e) => setNum('humanReviewMinutesPerAccount', Number(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Direct Support / Other Var ($)</label>
              <input type="number" className="input" value={f.directSupportPerAccount + f.otherVariableCostPerAccount} onChange={(e) => setNum('directSupportPerAccount', Math.max(0, (Number(e.target.value) || 0) - f.otherVariableCostPerAccount))} />
            </div>
            <div className="field">
              <label>Fixed Monthly OpEx ($)</label>
              <input type="number" className="input" value={f.fixedMonthlyOpex} onChange={(e) => setNum('fixedMonthlyOpex', Number(e.target.value) || 0)} />
            </div>
          </div>
        </div>

        <div className="grid grid-2" style={{ alignContent: 'start' }}>
          <div className="kpi-card">
            <div className="kpi-label">Direct Delivery Cost / Acct</div>
            <div className="kpi-value">${Math.round(econ.directDeliveryCostPerAccount)}</div>
            <div className="kpi-sub">Incl. ${Math.round(econ.humanReviewCostPerAccount)} human review</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Gross Margin</div>
            <div className="kpi-value">{Math.round(econ.grossMarginPct)}%</div>
            <div className="kpi-sub">${Math.round(econ.grossProfitPerAccount)}/acct gross profit</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Contribution / Account</div>
            <div className="kpi-value" style={{ color: econ.contributionPerAccount > 0 ? 'var(--accent-teal)' : 'var(--accent-crimson)' }}>
              ${Math.round(econ.contributionPerAccount)}
            </div>
            <div className="kpi-sub">{Math.round(econ.contributionMarginPct)}% contribution margin</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Monthly Break-Even</div>
            <div className="kpi-value">{econ.breakEvenAccountsBeforeAcq ?? 'N/A'} accts</div>
            <div className="kpi-sub">{econ.breakEvenAccountsWithAcq ?? 'N/A'} incl. acquisition spend</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Monthly Operating Result</div>
            <div className="kpi-value" style={{ color: econ.monthlyOperatingResult >= 0 ? 'var(--accent-forest)' : 'var(--accent-crimson)' }}>
              {econ.monthlyOperatingResult >= 0 ? '+' : '-'}${Math.abs(Math.round(econ.monthlyOperatingResult)).toLocaleString()}
            </div>
            <div className="kpi-sub">Rev ${econ.monthlyRevenue.toLocaleString()}/mo</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">CAC &amp; Conservative LTV</div>
            <div className="kpi-value">{econ.cac !== null ? `$${Math.round(econ.cac)}` : 'N/A'}</div>
            <div className="kpi-sub">
              Payback: {econ.cacPaybackMonths !== null ? `${econ.cacPaybackMonths.toFixed(1)} mo` : 'N/A'} • 6m LTV: ${Math.round(econ.ltv6Months).toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 13: AI-Native Organizational Architecture Designer
 * ============================================================================ */
export const Ch13OrgWorkshop: React.FC = () => {
  const { activeWorkspace } = useWorkspace();
  const [checkedGov, setCheckedGov] = useState<Record<string, boolean>>({
    identity: true,
    data: true,
    eval: true,
    limits: true,
  });

  const govControls = [
    { id: 'identity', label: 'Identity & Least-Privilege Tool Access (enforced in code, not prompts alone)' },
    { id: 'data', label: 'Data Stewardship: Sensitive PII & credentials excluded from general agent memory' },
    { id: 'eval', label: 'Quality Evaluations: Held-out reference cases run before expanding agent autonomy' },
    { id: 'limits', label: 'Spend, Retry & Runtime Caps active on every long-running workflow' },
    { id: 'observability', label: 'Observability: Traceable logs linking outputs to source records and human approvals' },
    { id: 'incident', label: 'Incident Response: Single named human can immediately suspend any agent workflow' },
    { id: 'review', label: 'Weekly Governance Review: Stale context archived; verified learning embedded' },
  ];

  const domains = [
    { name: '1. Strategy & Goals', owner: activeWorkspace.teamRoles[0]?.ownerName || 'CEO', freshness: 'Weekly' },
    { name: '2. Customer Evidence', owner: activeWorkspace.teamRoles[2]?.ownerName || 'CPO', freshness: 'Per interview' },
    { name: '3. Product & Specs', owner: activeWorkspace.teamRoles[2]?.ownerName || 'CPO', freshness: 'Per sprint' },
    { name: '4. Architecture & Code', owner: activeWorkspace.teamRoles[1]?.ownerName || 'CTO', freshness: 'Per release' },
    { name: '5. Commercial & Cash', owner: activeWorkspace.teamRoles[0]?.ownerName || 'CEO', freshness: 'Weekly' },
    { name: '6. Agent Contracts & Evals', owner: activeWorkspace.teamRoles[8]?.ownerName || 'CTO', freshness: 'Friday review' },
  ];

  return (
    <div className="grid grid-2">
      <div className="card">
        <h4>6-Domain Shared Context Architecture</h4>
        <p style={{ fontSize: '0.83rem' }}>
          Prevent sales, product, and engineering agents from reading stale or conflicting records.
        </p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Authoritative Domain</th>
                <th>Human Owner</th>
                <th>Refresh Cadence</th>
              </tr>
            </thead>
            <tbody>
              {domains.map((d) => (
                <tr key={d.name}>
                  <td><strong>{d.name}</strong></td>
                  <td>{d.owner}</td>
                  <td><span className="badge badge-neutral">{d.freshness}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h4>NIST AI RMF-Aligned Governance Checklist</h4>
        <ul className="checklist" style={{ marginTop: '0.65rem' }}>
          {govControls.map((c) => (
            <li key={c.id} className={`checklist-item ${checkedGov[c.id] ? 'checked' : ''}`}>
              <input
                type="checkbox"
                checked={!!checkedGov[c.id]}
                onChange={() => setCheckedGov((p) => ({ ...p, [c.id]: !p[c.id] }))}
              />
              <span style={{ fontSize: '0.83rem' }}>{c.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 14: Hiring & Leadership Evolution Studio
 * ============================================================================ */
export const Ch14HiringWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [founderHours, setFounderHours] = useState(60);
  const [agentHoursLeft, setAgentHoursLeft] = useState(24);
  const [agentCost, setAgentCost] = useState(400);
  const [fullTimeLoaded, setFullTimeLoaded] = useState(10000);
  const [cmPct, setCmPct] = useState(70);
  const [constraintText, setConstraintText] = useState('');

  const founderImputed = founderHours * 100;
  const agentOptionCost = agentHoursLeft * 100 + agentCost;
  const incrementalRevNeeded = cmPct > 0 ? Math.ceil(fullTimeLoaded / (cmPct / 100)) : 0;

  const logHiringDecision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!constraintText.trim()) return;
    updateWorkspace((prev) => ({
      ...prev,
      hiringDecisions: [
        {
          id: `hire-${Date.now()}`,
          constraint: constraintText.trim(),
          alternativesTested: `Compared founder (${founderHours}h/mo) vs. workflow+agent ($${agentOptionCost}/mo) vs. full-time ($${fullTimeLoaded}/mo).`,
          recommendation: agentOptionCost < fullTimeLoaded * 0.5 ? 'fractional' : 'full_time',
          rationale: `Full-time role requires $${incrementalRevNeeded.toLocaleString()}/mo incremental revenue at ${cmPct}% CM to break even.`,
          reviewDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
        },
        ...prev.hiringDecisions,
      ],
    }));
    setConstraintText('');
  };

  return (
    <div className="grid grid-2">
      <div className="panel-subtle">
        <h4>Human vs. Agent vs. Full-Time Capacity Comparator</h4>
        <div className="field">
          <label>Current Founder Bottleneck Hours / Mo: <strong>{founderHours}h</strong> (${founderImputed.toLocaleString()} imputed)</label>
          <input type="range" min={10} max={120} value={founderHours} onChange={(e) => setFounderHours(Number(e.target.value))} />
        </div>
        <div className="field">
          <label>Hours Remaining After Workflow Redesign + Agent: <strong>{agentHoursLeft}h</strong></label>
          <input type="range" min={0} max={80} value={agentHoursLeft} onChange={(e) => setAgentHoursLeft(Number(e.target.value))} />
        </div>
        <div className="grid grid-3">
          <div className="field">
            <label>Agent Cost ($/mo)</label>
            <input type="number" className="input" value={agentCost} onChange={(e) => setAgentCost(Number(e.target.value) || 0)} />
          </div>
          <div className="field">
            <label>Full-Time Loaded ($)</label>
            <input type="number" className="input" value={fullTimeLoaded} onChange={(e) => setFullTimeLoaded(Number(e.target.value) || 0)} />
          </div>
          <div className="field">
            <label>Contrib Margin (%)</label>
            <input type="number" className="input" value={cmPct} onChange={(e) => setCmPct(Number(e.target.value) || 1)} />
          </div>
        </div>
        <div className="callout">
          <div className="callout-title">Economic Breakeven Check</div>
          <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>
            Redesign + Agent modeled cost: <strong>${agentOptionCost.toLocaleString()}/mo</strong>. A full-time hire at <strong>${fullTimeLoaded.toLocaleString()}/mo</strong> requires <strong>${incrementalRevNeeded.toLocaleString()}/mo</strong> in incremental retained or new revenue at {cmPct}% contribution margin.
          </p>
        </div>
      </div>

      <div className="card">
        <h4>Record a Bottleneck-Driven Hiring Decision</h4>
        <form onSubmit={logHiringDecision} style={{ marginBottom: '0.85rem' }}>
          <div className="field">
            <label>Recurring Customer/Business Bottleneck (Operating Data)</label>
            <input className="input" value={constraintText} onChange={(e) => setConstraintText(e.target.value)} placeholder="e.g., Onboarding takes 60 founder hrs/mo and slows demo follow-up" required />
          </div>
          <button type="submit" className="btn btn-primary btn-sm">
            <Plus size={14} /> Save Hiring Decision Memo
          </button>
        </form>
        {activeWorkspace.hiringDecisions.map((h) => (
          <div key={h.id} className="panel-subtle" style={{ marginBottom: '0.6rem', padding: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.4rem' }}>
              <strong style={{ fontSize: '0.86rem' }}>{h.constraint}</strong>
              <span className="badge badge-teal">{h.recommendation.replace('_', ' ')}</span>
            </div>
            <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0' }}>{h.rationale}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 15: Zero to $100M Interactive Revenue Growth Roadmap
 * ============================================================================ */
export const Ch15ScalingWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [selectedStage, setSelectedStage] = useState(3);
  const stageObj = REVENUE_STAGES.find((s) => s.stage === selectedStage) || REVENUE_STAGES[0];
  const f = activeWorkspace.finance;
  const econ = calculateUnitEconomics(f);

  return (
    <div>
      <div className="callout callout-amber" style={{ marginTop: 0 }}>
        <div className="callout-title">Illustrative Revenue Stages — Never Guaranteed</div>
        <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>
          A profitable $300K solo business or $3M niche company is an extraordinary outcome. Progress only when Market, Economics, Delivery, and Leadership stage gates are earned with evidence.
        </p>
      </div>

      <div className="btn-row" style={{ marginBottom: '1rem' }}>
        {REVENUE_STAGES.map((st) => (
          <button
            key={st.stage}
            type="button"
            className={`btn btn-sm ${selectedStage === st.stage ? 'btn-navy' : 'btn-secondary'}`}
            onClick={() => setSelectedStage(st.stage)}
          >
            S{st.stage}: {st.title}
          </button>
        ))}
      </div>

      <div className="grid grid-2" style={{ marginBottom: '1.25rem' }}>
        <div className="card">
          <span className="badge badge-teal">{stageObj.band}</span>
          <h4 style={{ fontSize: '1.15rem', marginTop: '0.45rem' }}>{stageObj.title}</h4>
          <p style={{ fontSize: '0.88rem' }}><strong>Primary Capability:</strong> {stageObj.primaryCapability}</p>
          <p style={{ fontSize: '0.84rem' }}><strong>Customer &amp; Distribution:</strong> {stageObj.customerDistributionReqs}</p>
          <p style={{ fontSize: '0.84rem' }}><strong>Organization:</strong> {stageObj.orgNeeds}</p>
          <p style={{ fontSize: '0.84rem' }}><strong>Economics:</strong> {stageObj.economicConsiderations}</p>
          <div className="callout" style={{ marginBottom: 0 }}>
            <div className="callout-title"><CheckCircle2 size={14} /> Readiness Gate</div>
            <p style={{ marginBottom: 0, fontSize: '0.83rem' }}>{stageObj.readinessGate}</p>
          </div>
        </div>

        <div className="card">
          <h4>Opening-to-Closing ARR Bridge Calculator (Illustrative)</h4>
          <div className="grid grid-2" style={{ marginTop: '0.6rem' }}>
            <div className="field">
              <label>Opening ARR ($)</label>
              <input type="number" className="input" value={f.arrOpening} onChange={(e) => updateWorkspace((p) => ({ ...p, finance: { ...p.finance, arrOpening: Number(e.target.value) || 0 } }))} />
            </div>
            <div className="field">
              <label>Churn &amp; Contraction ($)</label>
              <input type="number" className="input" value={f.arrChurnContraction} onChange={(e) => updateWorkspace((p) => ({ ...p, finance: { ...p.finance, arrChurnContraction: Number(e.target.value) || 0 } }))} />
            </div>
            <div className="field">
              <label>Expansion ARR ($)</label>
              <input type="number" className="input" value={f.arrExpansion} onChange={(e) => updateWorkspace((p) => ({ ...p, finance: { ...p.finance, arrExpansion: Number(e.target.value) || 0 } }))} />
            </div>
            <div className="field">
              <label>New Customer ARR ($)</label>
              <input type="number" className="input" value={f.arrNew} onChange={(e) => updateWorkspace((p) => ({ ...p, finance: { ...p.finance, arrNew: Number(e.target.value) || 0 } }))} />
            </div>
          </div>
          <div className="grid grid-3">
            <div className="kpi-card">
              <div className="kpi-label">Closing ARR</div>
              <div className="kpi-value">${(econ.arrClosing / 1000).toFixed(0)}K</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">GRR</div>
              <div className="kpi-value">{Math.round(econ.grrPct)}%</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">NRR</div>
              <div className="kpi-value" style={{ color: econ.nrrPct >= 100 ? 'var(--accent-teal)' : 'var(--accent-amber)' }}>
                {Math.round(econ.nrrPct)}%
              </div>
            </div>
          </div>
          <div style={{ marginTop: '0.85rem', fontSize: '0.82rem' }}>
            <strong>Stage Key Risks:</strong> {stageObj.keyRisks.join(' • ')}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 16: Self-Improving Company Command Center
 * ============================================================================ */
export const Ch16FlywheelsWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [intended, setIntended] = useState('');
  const [actual, setActual] = useState('');
  const [humanImp, setHumanImp] = useState('');
  const [agentImp, setAgentImp] = useState('');
  const [orgImp, setOrgImp] = useState('');
  const [nextCommit, setNextCommit] = useState('');

  const addReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!humanImp.trim() && !agentImp.trim() && !orgImp.trim()) return;
    updateWorkspace((prev) => ({
      ...prev,
      reviews: [
        {
          id: `rev-${Date.now()}`,
          weekEnding: new Date().toISOString().slice(0, 10),
          intendedOutcome: intended.trim() || 'Weekly experiment',
          actualOutcome: actual.trim() || 'Observed outcome logged',
          keyLearning: actual.trim() || 'Verified weekly learning',
          humanImprovement: humanImp.trim() || 'Practiced one founder capability',
          agentImprovement: agentImp.trim() || 'Refined one agent contract/eval',
          orgImprovement: orgImp.trim() || 'Updated one shared workflow',
          nextCommitment: nextCommit.trim() || 'Next Monday priority',
        },
        ...prev.reviews,
      ],
    }));
    setIntended('');
    setActual('');
    setHumanImp('');
    setAgentImp('');
    setOrgImp('');
    setNextCommit('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <ThreeFlywheelsVisual />
      <form onSubmit={addReview} className="panel-subtle">
        <h4>Log This Week&apos;s Three-Flywheel Improvements</h4>
        <div className="grid grid-2" style={{ marginTop: '0.6rem' }}>
          <div className="field">
            <label>Intended Weekly Outcome</label>
            <input className="input" value={intended} onChange={(e) => setIntended(e.target.value)} placeholder="What we committed to on Monday" />
          </div>
          <div className="field">
            <label>Actual Verified Result</label>
            <input className="input" value={actual} onChange={(e) => setActual(e.target.value)} placeholder="Honest result including surprises" />
          </div>
        </div>
        <div className="grid grid-3">
          <div className="field">
            <label>1. Human Improvement</label>
            <textarea className="textarea" rows={2} value={humanImp} onChange={(e) => setHumanImp(e.target.value)} placeholder="Skill, judgment, or agency improved..." required />
          </div>
          <div className="field">
            <label>2. AI Agent Improvement</label>
            <textarea className="textarea" rows={2} value={agentImp} onChange={(e) => setAgentImp(e.target.value)} placeholder="Prompt, context, tool, or eval added..." required />
          </div>
          <div className="field">
            <label>3. Organizational Improvement</label>
            <textarea className="textarea" rows={2} value={orgImp} onChange={(e) => setOrgImp(e.target.value)} placeholder="Handoff, shared record, or workflow fixed..." required />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <input className="input" style={{ flex: 1, minWidth: '240px' }} value={nextCommit} onChange={(e) => setNextCommit(e.target.value)} placeholder="Next week's single most important commitment..." />
          <button type="submit" className="btn btn-primary">
            <Plus size={15} /> Save Weekly Review ({activeWorkspace.reviews.length} logged)
          </button>
        </div>
      </form>
    </div>
  );
};
