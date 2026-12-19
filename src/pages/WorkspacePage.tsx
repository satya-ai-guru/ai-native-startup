import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Bot,
  Briefcase,
  Calendar,
  CheckCircle2,
  Compass,
  DollarSign,
  Download,
  FlaskConical,
  Lightbulb,
  MessageSquare,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  TrendingUp,
  Upload,
  User,
  Users,
  Share2,
} from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { computeStartupHealth } from '../utils/calculations';
import { exportWorkspaceJson } from '../utils/exporters';
import {
  Ch1OpportunityWorkshop,
  Ch2MindsetWorkshop,
  Ch3AgentsWorkshop,
  Ch4IdeasWorkshop,
  Ch5CoFoundersWorkshop,
  Ch6TeamWorkshop,
  Ch7ValidationWorkshop,
  Ch8ProductWorkshop,
} from '../components/ChapterWorkshopsA';
import {
  Ch9PmfWorkshop,
  Ch10SalesWorkshop,
  Ch11DistributionWorkshop,
  Ch12EconomicsWorkshop,
  Ch13OrgWorkshop,
  Ch14HiringWorkshop,
  Ch15ScalingWorkshop,
  Ch16FlywheelsWorkshop,
} from '../components/ChapterWorkshopsB';
import { Challenge90Page } from './Challenge90Page';
import type { ExperimentItem, RiskItem, WorkspaceState } from '../types/startup';

export type WorkspaceModuleId =
  | 'dashboard'
  | 'startup'
  | 'profile'
  | 'ideas'
  | 'cofounders'
  | 'team'
  | 'discovery'
  | 'product'
  | 'agents'
  | 'experiments'
  | 'sales'
  | 'distribution'
  | 'finance'
  | 'risks'
  | 'plan90'
  | 'reviews';

const SIDEBAR_GROUPS: {
  group: string;
  items: { id: WorkspaceModuleId; label: string; icon: React.ReactNode }[];
}[] = [
  {
    group: 'Command Center',
    items: [
      { id: 'dashboard', label: 'Startup Dashboard', icon: <Activity size={15} /> },
      { id: 'startup', label: 'My Startup', icon: <Briefcase size={15} /> },
      { id: 'plan90', label: 'My 90-Day Plan', icon: <Calendar size={15} /> },
      { id: 'reviews', label: 'Weekly Reviews', icon: <RefreshCw size={15} /> },
    ],
  },
  {
    group: 'Founder & Team',
    items: [
      { id: 'profile', label: 'My Founder Profile', icon: <User size={15} /> },
      { id: 'cofounders', label: 'My Co-Founders', icon: <Users size={15} /> },
      { id: 'team', label: 'My Team', icon: <Compass size={15} /> },
      { id: 'agents', label: 'AI Agent Registry', icon: <Bot size={15} /> },
    ],
  },
  {
    group: 'Opportunity & Product',
    items: [
      { id: 'ideas', label: 'My Ideas', icon: <Lightbulb size={15} /> },
      { id: 'discovery', label: 'Customer Discoveries', icon: <MessageSquare size={15} /> },
      { id: 'product', label: 'Product Roadmap', icon: <Package size={15} /> },
      { id: 'experiments', label: 'Experiments', icon: <FlaskConical size={15} /> },
    ],
  },
  {
    group: 'Revenue & Governance',
    items: [
      { id: 'sales', label: 'Sales Pipeline', icon: <TrendingUp size={15} /> },
      { id: 'distribution', label: 'Distribution Strategy', icon: <Share2 size={15} /> },
      { id: 'finance', label: 'Financial Models', icon: <DollarSign size={15} /> },
      { id: 'risks', label: 'Risks & Decisions', icon: <ShieldAlert size={15} /> },
    ],
  },
];

interface WorkspacePageProps {
  moduleId: string;
  onNavigate: (path: string) => void;
  onOpenChief: () => void;
}

export const WorkspacePage: React.FC<WorkspacePageProps> = ({
  moduleId,
  onNavigate,
  onOpenChief,
}) => {
  const {
    workspaces,
    activeWorkspace,
    switchWorkspace,
    createNewWorkspace,
    resetDemoWorkspace,
    updateWorkspace,
    importWorkspace,
  } = useWorkspace();

  const activeMod: WorkspaceModuleId = SIDEBAR_GROUPS.some((g) =>
    g.items.some((i) => i.id === moduleId)
  )
    ? (moduleId as WorkspaceModuleId)
    : 'dashboard';

  const [newWsName, setNewWsName] = useState('');
  const [importError, setImportError] = useState('');

  // Quick add states for Experiments, Risks, Decisions
  const [expTitle, setExpTitle] = useState('');
  const [expHyp, setExpHyp] = useState('');
  const [riskTitle, setRiskTitle] = useState('');
  const [riskBlocker, setRiskBlocker] = useState(false);
  const [decTitle, setDecTitle] = useState('');
  const [decText, setDecText] = useState('');

  const healthIndicators = computeStartupHealth(activeWorkspace);
  const pendingAgentApprovals = activeWorkspace.agents.filter((a) => a.pendingApprovalItem);
  const unverifiedHyps = activeWorkspace.discovery.hypotheses.filter((h) => h.status === 'unverified');
  const runningExperiments = activeWorkspace.experiments.filter(
    (e) => e.status === 'running' || e.status === 'awaiting_review'
  );
  const currentWeek = activeWorkspace.plan90.weeks.find(
    (w) => w.week === activeWorkspace.plan90.currentWeek
  );

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as WorkspaceState;
        if (!parsed.startup || !parsed.plan90) {
          setImportError('Invalid workspace JSON structure.');
          return;
        }
        importWorkspace(parsed);
        setImportError('');
      } catch {
        setImportError('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="workspace-shell">
      {/* Persistent Connected Workspace Sidebar */}
      <aside className="workspace-sidebar no-print" aria-label="Workspace modules">
        <div style={{ padding: '0 0.5rem 0.75rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '0.5rem' }}>
          <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)', marginBottom: '0.35rem' }}>
            ACTIVE WORKSPACE
          </div>
          <select
            className="select"
            aria-label="Switch active startup workspace"
            value={activeWorkspace.meta.id}
            onChange={(e) => switchWorkspace(e.target.value)}
            style={{ fontSize: '0.84rem', padding: '0.45rem' }}
          >
            {workspaces.map((w) => (
              <option key={w.meta.id} value={w.meta.id}>
                {w.meta.isDemo ? '★ ' : ''}{w.startup.name}
              </option>
            ))}
          </select>
        </div>

        {SIDEBAR_GROUPS.map((grp) => (
          <div key={grp.group}>
            <div className="ws-group-title">{grp.group}</div>
            {grp.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ws-nav-btn ${activeMod === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(`/workspace/${item.id}`)}
              >
                <span className="ws-nav-left">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.id === 'agents' && pendingAgentApprovals.length > 0 && (
                  <span className="badge badge-amber">{pendingAgentApprovals.length}</span>
                )}
              </button>
            ))}
          </div>
        ))}
      </aside>

      {/* Main Workspace Canvas */}
      <div className="workspace-main">
        {activeWorkspace.meta.isDemo && (
          <div className="callout callout-amber" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
            <div className="callout-title">Fictional Startup Demonstration — FlowPilot AI</div>
            <p style={{ marginBottom: 0, fontSize: '0.83rem' }}>
              All data shown here belongs to <strong>FlowPilot AI</strong>, the fictional startup from Satya Gunampalli&apos;s book. You can explore or edit freely, reset anytime, or switch to your own isolated Private Local Workspace in the sidebar.
            </p>
          </div>
        )}

        {/* 1. STARTUP DASHBOARD & ACTION CENTER */}
        {activeMod === 'dashboard' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-teal">CONNECTED STARTUP OS</span>
                <h1 style={{ marginTop: '0.35rem', marginBottom: '0.2rem' }}>{activeWorkspace.startup.name} — Dashboard</h1>
                <p style={{ marginBottom: 0 }}>{activeWorkspace.startup.tagline}</p>
              </div>
              <div className="btn-row">
                <button type="button" className="btn btn-sm btn-secondary" onClick={onOpenChief}>
                  Ask Chief of Staff
                </button>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => onNavigate('/workspace/reviews')}>
                  Friday Review
                </button>
              </div>
            </div>

            {/* Personalized Action Center (Section 11) */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.35rem' }}>Personalized Founder Action Center</h2>
              <div className="grid grid-4" style={{ marginTop: '0.85rem' }}>
                <div className="panel-subtle">
                  <div className="kpi-label">Today&apos;s Recommended Action</div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-primary)', fontWeight: 600, marginBottom: '0.4rem' }}>
                    {activeWorkspace.founderProfile.firstCommitment.nextAction ||
                      currentWeek?.actions.find((a) => !a.done)?.text ||
                      'Schedule 1 neutral customer conversation.'}
                  </p>
                  <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('/workspace/plan90')}>
                    Open 90-Day Plan
                  </button>
                </div>
                <div className="panel-subtle">
                  <div className="kpi-label">This Week&apos;s Key Outcome</div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-primary)', marginBottom: '0.4rem' }}>
                    <strong>Week {activeWorkspace.plan90.currentWeek}:</strong> {currentWeek?.title}
                  </p>
                  <span className="badge badge-teal">{currentWeek?.phase}</span>
                </div>
                <div className="panel-subtle">
                  <div className="kpi-label">Experiments &amp; Unverified Hypotheses</div>
                  <p style={{ fontSize: '0.84rem', marginBottom: '0.4rem' }}>
                    <strong>{runningExperiments.length}</strong> experiments active/awaiting review • <strong>{unverifiedHyps.length}</strong> unverified hypotheses
                  </p>
                  <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('/workspace/experiments')}>
                    Review Experiments
                  </button>
                </div>
                <div className="panel-subtle">
                  <div className="kpi-label">Agent Outputs Requiring Approval</div>
                  <p style={{ fontSize: '0.84rem', marginBottom: '0.4rem' }}>
                    <strong>{pendingAgentApprovals.length}</strong> pending human authorization
                  </p>
                  <button type="button" className="btn btn-sm btn-primary" onClick={() => onNavigate('/workspace/agents')}>
                    Inspect Approvals
                  </button>
                </div>
              </div>
            </div>

            {/* 13 Startup Health Indicators (Section 12) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 0 }}>13-Indicator Startup Health Dashboard</h2>
              <span className="badge badge-neutral">Decision-support diagnostics — not success predictions</span>
            </div>
            <div className="grid grid-3">
              {healthIndicators.map((ind) => (
                <div key={ind.id} className="card" style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <strong style={{ fontSize: '0.88rem' }}>{ind.label}</strong>
                    <span
                      className={`badge ${
                        ind.status === 'strong'
                          ? 'badge-forest'
                          : ind.status === 'developing'
                            ? 'badge-amber'
                            : 'badge-crimson'
                      }`}
                    >
                      {ind.scorePct}%
                    </span>
                  </div>
                  <div className="progress-track" style={{ marginBottom: '0.45rem' }}>
                    <div className="progress-fill" style={{ width: `${ind.scorePct}%` }} />
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink-primary)', marginBottom: '0.25rem' }}>
                    {ind.summary}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{ind.explanation}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. MY STARTUP & WORKSPACE ISOLATION */}
        {activeMod === 'startup' && (
          <div>
            <h1>My Startup &amp; Workspace Settings</h1>
            <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
              <div className="card">
                <h3>Core Startup Brief (Shared Across All Modules &amp; Prompts)</h3>
                <div className="field">
                  <label>Startup Name</label>
                  <input
                    className="input"
                    value={activeWorkspace.startup.name}
                    onChange={(e) =>
                      updateWorkspace((p) => ({
                        ...p,
                        startup: { ...p.startup, name: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label>Tagline / One-Line Summary</label>
                  <input
                    className="input"
                    value={activeWorkspace.startup.tagline}
                    onChange={(e) =>
                      updateWorkspace((p) => ({
                        ...p,
                        startup: { ...p.startup, tagline: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label>Narrow Target Segment</label>
                  <textarea
                    className="textarea"
                    rows={2}
                    value={activeWorkspace.startup.segment}
                    onChange={(e) =>
                      updateWorkspace((p) => ({
                        ...p,
                        startup: { ...p.startup, segment: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label>Problem Statement</label>
                  <textarea
                    className="textarea"
                    rows={2}
                    value={activeWorkspace.startup.problemStatement}
                    onChange={(e) =>
                      updateWorkspace((p) => ({
                        ...p,
                        startup: { ...p.startup, problemStatement: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label>Value Hypothesis &amp; Bounded Offer</label>
                  <textarea
                    className="textarea"
                    rows={2}
                    value={activeWorkspace.startup.offerSummary}
                    onChange={(e) =>
                      updateWorkspace((p) => ({
                        ...p,
                        startup: { ...p.startup, offerSummary: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="card">
                  <h3>Isolated Workspaces &amp; Backup</h3>
                  <p style={{ fontSize: '0.86rem' }}>
                    Each startup team workspace is isolated locally in browser storage. Export JSON backups regularly so you keep a durable private archive.
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newWsName.trim()) return;
                      createNewWorkspace(newWsName);
                      setNewWsName('');
                    }}
                    style={{ display: 'flex', gap: '0.45rem', marginBottom: '1rem' }}
                  >
                    <input
                      className="input"
                      value={newWsName}
                      onChange={(e) => setNewWsName(e.target.value)}
                      placeholder="Create new isolated startup workspace..."
                    />
                    <button type="submit" className="btn btn-primary btn-sm">
                      <Plus size={14} /> Create
                    </button>
                  </form>

                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => exportWorkspaceJson(activeWorkspace)}
                    >
                      <Download size={14} /> Export Workspace JSON
                    </button>
                    <label className="btn btn-sm btn-secondary" style={{ cursor: 'pointer' }}>
                      <Upload size={14} /> Import JSON
                      <input type="file" accept="application/json" style={{ display: 'none' }} onChange={handleImportJson} />
                    </label>
                    {activeWorkspace.meta.isDemo && (
                      <button type="button" className="btn btn-sm btn-danger" onClick={resetDemoWorkspace}>
                        <RotateCcw size={14} /> Reset FlowPilot Demo
                      </button>
                    )}
                  </div>
                  {importError && <p style={{ color: 'var(--accent-crimson)', fontSize: '0.82rem', marginTop: '0.5rem' }}>{importError}</p>}
                </div>

                <div className="card">
                  <h4>First Entrepreneurial Action &amp; Leverage</h4>
                  <Ch1OpportunityWorkshop />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. MY FOUNDER PROFILE */}
        {activeMod === 'profile' && (
          <div>
            <h1>My Founder Profile &amp; Journal</h1>
            <Ch2MindsetWorkshop />
            <div className="card" style={{ marginTop: '1.5rem' }}>
              <h3>Founder Reflection Journal ({activeWorkspace.founderProfile.journalEntries.length})</h3>
              {activeWorkspace.founderProfile.journalEntries.length === 0 ? (
                <p>No journal entries yet. Save reflections from any chapter or weekly review.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {activeWorkspace.founderProfile.journalEntries.map((j) => (
                    <div key={j.id} className="panel-subtle">
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: '0.25rem' }}>
                        {j.date} • <strong>{j.prompt}</strong>
                      </div>
                      <p style={{ marginBottom: 0, fontSize: '0.88rem' }}>{j.entry}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. MY IDEAS */}
        {activeMod === 'ideas' && (
          <div>
            <h1>My Ideas &amp; Problem Discovery Lab</h1>
            <Ch4IdeasWorkshop />
          </div>
        )}

        {/* 5. MY CO-FOUNDERS */}
        {activeMod === 'cofounders' && (
          <div>
            <h1>My Co-Founders &amp; 30-Day Working Trial</h1>
            <Ch5CoFoundersWorkshop />
          </div>
        )}

        {/* 6. MY TEAM & HIRING */}
        {activeMod === 'team' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h1>My Founding Team &amp; Decision Rights</h1>
              <Ch6TeamWorkshop />
            </div>
            <div>
              <h2>Hiring &amp; Leadership Evolution (Chapter 14)</h2>
              <Ch14HiringWorkshop />
            </div>
          </div>
        )}

        {/* 7. CUSTOMER DISCOVERIES */}
        {activeMod === 'discovery' && (
          <div>
            <h1>Customer Discoveries &amp; Hypothesis Registry</h1>
            <Ch7ValidationWorkshop />
            <div className="card" style={{ marginTop: '1.5rem' }}>
              <h3>Hypothesis Registry ({activeWorkspace.discovery.hypotheses.length})</h3>
              <div className="table-wrap" style={{ marginTop: '0.75rem' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Hypothesis</th>
                      <th>Status</th>
                      <th>Evidence &amp; Next Test</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeWorkspace.discovery.hypotheses.map((h) => (
                      <tr key={h.id}>
                        <td><span className="badge badge-neutral">{h.category}</span></td>
                        <td><strong>{h.statement}</strong></td>
                        <td>
                          <select
                            className="select"
                            style={{ width: '130px', padding: '0.32rem' }}
                            value={h.status}
                            onChange={(e) =>
                              updateWorkspace((prev) => ({
                                ...prev,
                                discovery: {
                                  ...prev.discovery,
                                  hypotheses: prev.discovery.hypotheses.map((item) =>
                                    item.id === h.id
                                      ? { ...item, status: e.target.value as typeof item.status }
                                      : item
                                  ),
                                },
                              }))
                            }
                          >
                            <option value="unverified">Unverified</option>
                            <option value="supported">Supported</option>
                            <option value="mixed">Mixed</option>
                            <option value="contradicted">Contradicted</option>
                          </select>
                        </td>
                        <td style={{ fontSize: '0.82rem' }}>
                          <div>{h.evidenceSource}</div>
                          <div style={{ color: 'var(--accent-teal)' }}>Next: {h.nextTest}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 8. PRODUCT ROADMAP & PMF */}
        {activeMod === 'product' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h1>Product Roadmap &amp; Spec-Driven MVP Studio</h1>
              <Ch8ProductWorkshop />
            </div>
            <div>
              <h2>Product-Market Fit Evidence Dashboard (Chapter 9)</h2>
              <Ch9PmfWorkshop />
            </div>
          </div>
        )}

        {/* 9. AI AGENT REGISTRY & ORG ARCHITECTURE */}
        {activeMod === 'agents' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h1>AI Agent Registry &amp; Work Contracts</h1>
              <Ch3AgentsWorkshop />
            </div>
            <div>
              <h2>AI-Native Organizational Context &amp; Governance (Chapter 13)</h2>
              <Ch13OrgWorkshop />
            </div>
          </div>
        )}

        {/* 10. EXPERIMENTS */}
        {activeMod === 'experiments' && (
          <div>
            <h1>Cross-Functional Experiment Log</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!expTitle.trim()) return;
                const next: ExperimentItem = {
                  id: `exp-${Date.now()}`,
                  title: expTitle.trim(),
                  module: 'Discovery',
                  hypothesis: expHyp.trim() || 'Define falsifiable hypothesis',
                  method: 'Bounded 14-day real-world test',
                  successCriteria: 'Pre-registered behavioral threshold',
                  stopCriteria: 'Clear revise/stop threshold',
                  owner: activeWorkspace.founderProfile.founderName,
                  dueDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
                  status: 'running',
                  observedResult: 'In progress — awaiting real evidence',
                  decision: 'pending',
                };
                updateWorkspace((p) => ({ ...p, experiments: [next, ...p.experiments] }));
                setExpTitle('');
                setExpHyp('');
              }}
              className="panel-subtle"
              style={{ marginBottom: '1.25rem' }}
            >
              <h4>Pre-Register a New Bounded Experiment</h4>
              <div className="grid grid-2" style={{ marginTop: '0.5rem' }}>
                <div className="field">
                  <label>Experiment Title</label>
                  <input className="input" value={expTitle} onChange={(e) => setExpTitle(e.target.value)} placeholder="e.g., Test $500 recurring offer with 5 buyers" required />
                </div>
                <div className="field">
                  <label>Falsifiable Hypothesis</label>
                  <input className="input" value={expHyp} onChange={(e) => setExpHyp(e.target.value)} placeholder="What must be true, and what disproves it?" />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={14} /> Add Experiment
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {activeWorkspace.experiments.map((exp) => (
                <div key={exp.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <span className="badge badge-teal">{exp.module}</span>{' '}
                      <strong style={{ marginLeft: '0.35rem' }}>{exp.title}</strong>
                    </div>
                    <select
                      className="select"
                      style={{ width: '150px', padding: '0.3rem' }}
                      value={exp.decision}
                      onChange={(e) =>
                        updateWorkspace((p) => ({
                          ...p,
                          experiments: p.experiments.map((item) =>
                            item.id === exp.id
                              ? {
                                  ...item,
                                  decision: e.target.value as ExperimentItem['decision'],
                                  status: e.target.value === 'pending' ? 'running' : 'completed',
                                }
                              : item
                          ),
                        }))
                      }
                    >
                      <option value="pending">Decision: Pending</option>
                      <option value="advance">Advance</option>
                      <option value="revise">Revise</option>
                      <option value="park">Park</option>
                      <option value="stop">Stop (Preserved Learning)</option>
                    </select>
                  </div>
                  <p style={{ fontSize: '0.84rem', margin: '0.5rem 0 0.25rem' }}>
                    <strong>Hypothesis:</strong> {exp.hypothesis}
                  </p>
                  <p style={{ fontSize: '0.83rem', margin: '0 0 0.25rem' }}>
                    <strong>Success / Stop:</strong> {exp.successCriteria} | <em>Stop: {exp.stopCriteria}</em>
                  </p>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--ink-primary)' }}>
                    <strong>Observed Result:</strong> {exp.observedResult}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 11. SALES PIPELINE */}
        {activeMod === 'sales' && (
          <div>
            <h1>Founder-Led Sales Pipeline</h1>
            <Ch10SalesWorkshop />
          </div>
        )}

        {/* 12. DISTRIBUTION STRATEGY */}
        {activeMod === 'distribution' && (
          <div>
            <h1>Distribution Strategy Laboratory</h1>
            <Ch11DistributionWorkshop />
          </div>
        )}

        {/* 13. FINANCIAL MODELS & SCALING */}
        {activeMod === 'finance' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h1>Financial Models &amp; Unit Economics</h1>
              <Ch12EconomicsWorkshop />
            </div>
            <div>
              <h2>Zero to $100M Growth Roadmap &amp; ARR Bridge (Chapter 15)</h2>
              <Ch15ScalingWorkshop />
            </div>
          </div>
        )}

        {/* 14. RISKS & DECISIONS */}
        {activeMod === 'risks' && (
          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            <div>
              <h2>Startup Risk Register</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!riskTitle.trim()) return;
                  const next: RiskItem = {
                    id: `risk-${Date.now()}`,
                    title: riskTitle.trim(),
                    category: 'Market',
                    severity: riskBlocker ? 'high' : 'medium',
                    isHardBlocker: riskBlocker,
                    owner: activeWorkspace.founderProfile.founderName,
                    mitigation: 'Define concrete mitigation experiment & review date',
                    status: 'open',
                  };
                  updateWorkspace((p) => ({ ...p, risks: [next, ...p.risks] }));
                  setRiskTitle('');
                  setRiskBlocker(false);
                }}
                className="panel-subtle"
                style={{ marginBottom: '1rem' }}
              >
                <div className="field">
                  <label>Log Risk or Hard Blocker</label>
                  <input className="input" value={riskTitle} onChange={(e) => setRiskTitle(e.target.value)} placeholder="Describe risk..." required />
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', marginBottom: '0.7rem' }}>
                  <input type="checkbox" checked={riskBlocker} onChange={() => setRiskBlocker((v) => !v)} />
                  Mark as Hard Blocker (cannot be averaged away)
                </label>
                <button type="submit" className="btn btn-primary btn-sm">Add Risk</button>
              </form>

              {activeWorkspace.risks.map((r) => (
                <div key={r.id} className="card" style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <strong>{r.title}</strong>
                    <div>
                      {r.isHardBlocker && <span className="badge badge-crimson"><AlertTriangle size={12} /> BLOCKER</span>}{' '}
                      <span className="badge badge-neutral">{r.status}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: '0.4rem 0 0' }}>
                    <strong>Owner:</strong> {r.owner} • {r.mitigation}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h2>Immutable Decision Log</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!decTitle.trim()) return;
                  updateWorkspace((p) => ({
                    ...p,
                    decisions: [
                      {
                        id: `dec-${Date.now()}`,
                        date: new Date().toISOString().slice(0, 10),
                        title: decTitle.trim(),
                        decision: decText.trim() || decTitle.trim(),
                        evidenceBasis: 'Logged from workspace evidence',
                        dissentOrRisk: 'Note dissenting concerns to revisit on review date',
                        owner: activeWorkspace.founderProfile.founderName,
                        reviewDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
                      },
                      ...p.decisions,
                    ],
                  }));
                  setDecTitle('');
                  setDecText('');
                }}
                className="panel-subtle"
                style={{ marginBottom: '1rem' }}
              >
                <div className="field">
                  <label>Decision Title</label>
                  <input className="input" value={decTitle} onChange={(e) => setDecTitle(e.target.value)} placeholder="e.g., Defer custom integrations until 5 renewals" required />
                </div>
                <div className="field">
                  <label>Decision &amp; Supporting Evidence</label>
                  <textarea className="textarea" rows={2} value={decText} onChange={(e) => setDecText(e.target.value)} placeholder="Rationale and dissent recorded..." />
                </div>
                <button type="submit" className="btn btn-primary btn-sm">Append Decision</button>
              </form>

              {activeWorkspace.decisions.map((d) => (
                <div key={d.id} className="card" style={{ marginBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{d.date} • Owner: {d.owner} • Review: {d.reviewDate}</div>
                  <h4 style={{ margin: '0.25rem 0' }}>{d.title}</h4>
                  <p style={{ fontSize: '0.83rem', marginBottom: '0.3rem' }}>{d.decision}</p>
                  <p style={{ fontSize: '0.8rem', marginBottom: 0, color: 'var(--ink-muted)' }}>
                    <strong>Evidence:</strong> {d.evidenceBasis}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 15. MY 90-DAY PLAN */}
        {activeMod === 'plan90' && <Challenge90Page />}

        {/* 16. WEEKLY REVIEWS & THREE FLYWHEELS */}
        {activeMod === 'reviews' && (
          <div>
            <h1>Weekly Reviews &amp; Three Improvement Flywheels</h1>
            <Ch16FlywheelsWorkshop />
            <div style={{ marginTop: '1.5rem' }}>
              <h3>Logged Weekly Reviews ({activeWorkspace.reviews.length})</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {activeWorkspace.reviews.map((rev) => (
                  <div key={rev.id} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <strong>Week Ending {rev.weekEnding}</strong>
                      <span className="badge badge-forest"><CheckCircle2 size={12} /> 3 Flywheels Logged</span>
                    </div>
                    <p style={{ fontSize: '0.84rem', marginBottom: '0.35rem' }}>
                      <strong>Intended:</strong> {rev.intendedOutcome} | <strong>Actual:</strong> {rev.actualOutcome}
                    </p>
                    <div className="grid grid-3" style={{ marginTop: '0.6rem' }}>
                      <div className="panel-subtle" style={{ padding: '0.65rem', fontSize: '0.8rem' }}>
                        <strong>Human:</strong> {rev.humanImprovement}
                      </div>
                      <div className="panel-subtle" style={{ padding: '0.65rem', fontSize: '0.8rem' }}>
                        <strong>AI Agent:</strong> {rev.agentImprovement}
                      </div>
                      <div className="panel-subtle" style={{ padding: '0.65rem', fontSize: '0.8rem' }}>
                        <strong>Organization:</strong> {rev.orgImprovement}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
