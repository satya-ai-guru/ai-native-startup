import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Plus, Trash2, ArrowUpRight } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { calculateCoFounderScore, calculateIdeaScore } from '../utils/calculations';
import { DEFAULT_AGENT_TEMPLATES } from '../data/workspaces';
import type { AgentRecord, CustomerInterview, DecisionRightRow, IdeaCandidate } from '../types/startup';

/* ============================================================================
 * CHAPTER 1: Opportunity Exploration & AI Leverage Workshop
 * ============================================================================ */
export const Ch1OpportunityWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [manualHours, setManualHours] = useState(40);
  const [aiHours, setAiHours] = useState(12);
  const [reworkHours, setReworkHours] = useState(4);
  const [hourlyRate, setHourlyRate] = useState(50);
  const [aiToolCost, setAiToolCost] = useState(60);

  const manualCost = manualHours * hourlyRate;
  const aiTotalCost = (aiHours + reworkHours) * hourlyRate + aiToolCost;
  const netSavings = manualCost - aiTotalCost;
  const commitment = activeWorkspace.founderProfile.firstCommitment;

  const updateCommitment = (field: keyof typeof commitment, value: string) => {
    updateWorkspace((prev) => ({
      ...prev,
      founderProfile: {
        ...prev.founderProfile,
        firstCommitment: { ...prev.founderProfile.firstCommitment, [field]: value },
      },
    }));
  };

  return (
    <div className="grid grid-2">
      <div className="panel-subtle">
        <h4>AI Experiment Leverage Calculator (Illustrative)</h4>
        <p style={{ fontSize: '0.84rem' }}>
          Model Chapter 1&apos;s experimentation economics — including the rework trap when first drafts lack quality gates.
        </p>
        <div className="field">
          <label>Traditional Human Hours: <strong>{manualHours}h</strong></label>
          <input type="range" min={8} max={120} value={manualHours} onChange={(e) => setManualHours(Number(e.target.value))} />
        </div>
        <div className="field">
          <label>AI-Assisted Hours (Directing + Review): <strong>{aiHours}h</strong></label>
          <input type="range" min={2} max={60} value={aiHours} onChange={(e) => setAiHours(Number(e.target.value))} />
        </div>
        <div className="field">
          <label>Unexpected Rework Hours (Weak Spec/Eval): <strong>{reworkHours}h</strong></label>
          <input type="range" min={0} max={50} value={reworkHours} onChange={(e) => setReworkHours(Number(e.target.value))} />
        </div>
        <div className="grid grid-2">
          <div className="field">
            <label>Imputed Hourly Rate ($)</label>
            <input type="number" className="input" value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value) || 0)} />
          </div>
          <div className="field">
            <label>AI / Tool Cost ($)</label>
            <input type="number" className="input" value={aiToolCost} onChange={(e) => setAiToolCost(Number(e.target.value) || 0)} />
          </div>
        </div>
        <div className="grid grid-3" style={{ marginTop: '0.5rem' }}>
          <div className="kpi-card">
            <div className="kpi-label">Traditional</div>
            <div className="kpi-value">${manualCost.toLocaleString()}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">AI-Assisted</div>
            <div className="kpi-value">${aiTotalCost.toLocaleString()}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Net Leverage</div>
            <div className="kpi-value" style={{ color: netSavings >= 0 ? 'var(--accent-teal)' : 'var(--accent-crimson)' }}>
              {netSavings >= 0 ? `+$${netSavings.toLocaleString()}` : `-$${Math.abs(netSavings).toLocaleString()}`}
            </div>
          </div>
        </div>
        {netSavings < 0 && (
          <div className="callout callout-crimson" style={{ marginTop: '0.85rem' }}>
            <div className="callout-title"><AlertTriangle size={15} /> Rework Trap Detected</div>
            <p style={{ marginBottom: 0, fontSize: '0.82rem' }}>
              Speed at a first draft is not speed to a reliable outcome. Tighten your specification and evaluation checks before running more generations.
            </p>
          </div>
        )}
      </div>

      <div className="panel-subtle">
        <h4>My First Entrepreneurial Action Worksheet</h4>
        <p style={{ fontSize: '0.84rem' }}>
          Saved automatically to your workspace and surfaced in your Startup Dashboard Action Center.
        </p>
        <div className="field">
          <label>Problem I Want to Investigate</label>
          <textarea className="textarea" rows={2} value={commitment.problem} onChange={(e) => updateCommitment('problem', e.target.value)} placeholder="Describe one recurring workplace friction without prescribing a solution..." />
        </div>
        <div className="field">
          <label>Person / Organization to Learn From</label>
          <input className="input" value={commitment.personToLearnFrom} onChange={(e) => updateCommitment('personToLearnFrom', e.target.value)} placeholder="Specific user or budget buyer role" />
        </div>
        <div className="field">
          <label>First Testable Assumption</label>
          <input className="input" value={commitment.firstAssumption} onChange={(e) => updateCommitment('firstAssumption', e.target.value)} placeholder="What could prove this wrong within 7 days?" />
        </div>
        <div className="field">
          <label>Concrete Next Real-World Action</label>
          <input className="input" value={commitment.nextAction} onChange={(e) => updateCommitment('nextAction', e.target.value)} />
        </div>
        <div className="grid grid-2">
          <div className="field">
            <label>Action Date</label>
            <input type="date" className="input" value={commitment.actionDate} onChange={(e) => updateCommitment('actionDate', e.target.value)} />
          </div>
          <div className="field">
            <label>First Weekly Review Date</label>
            <input type="date" className="input" value={commitment.firstReviewDate} onChange={(e) => updateCommitment('firstReviewDate', e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 2: High-Agency Founder Mindset Assessment
 * ============================================================================ */
export const Ch2MindsetWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const caps = activeWorkspace.founderProfile.capabilities;
  const entries = Object.entries(caps);
  const total = entries.reduce((s, [, v]) => s + v, 0);
  const maxTotal = entries.length * 5;
  const sortedLowest = [...entries].sort((a, b) => a[1] - b[1]).slice(0, 2);

  const setScore = (key: string, val: number) => {
    updateWorkspace((prev) => ({
      ...prev,
      founderProfile: {
        ...prev.founderProfile,
        capabilities: { ...prev.founderProfile.capabilities, [key]: val },
      },
    }));
  };

  return (
    <div>
      <div className="callout callout-amber" style={{ marginTop: 0 }}>
        <div className="callout-title">Reflection Tool — Not a Personality Verdict</div>
        <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>
          Rate each capability from 1 (needs deliberate practice) to 5 (consistently demonstrated in real work). Invite a trusted colleague to challenge your self-rating with examples.
        </p>
      </div>

      <div className="grid grid-2">
        {entries.map(([name, value]) => (
          <div key={name} className="panel-subtle" style={{ padding: '0.8rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <strong style={{ fontSize: '0.88rem' }}>{name}</strong>
              <span className="badge badge-teal">{value} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={value}
              aria-label={`Rate ${name}`}
              onChange={(e) => setScore(name, Number(e.target.value))}
            />
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '1.25rem', background: 'var(--bg-subtle)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h4 style={{ marginBottom: '0.25rem' }}>Individualized 30-Day Improvement Plan</h4>
            <p style={{ marginBottom: 0, fontSize: '0.86rem' }}>
              Self-reported baseline: <strong>{total} / {maxTotal}</strong>. Focus on exactly 2 priorities this month rather than chasing a high score:
            </p>
          </div>
          <span className="badge badge-navy" style={{ background: 'var(--bg-navy)', color: '#fff' }}>
            2 Active Priorities
          </span>
        </div>
        <div className="grid grid-2" style={{ marginTop: '1rem' }}>
          {sortedLowest.map(([capName, score], idx) => (
            <div key={capName} className="card">
              <span className="badge badge-amber">Priority #{idx + 1} • Current {score}/5</span>
              <h4 style={{ marginTop: '0.5rem' }}>Strengthen {capName}</h4>
              <p style={{ fontSize: '0.84rem', marginBottom: '0.5rem' }}>
                Tie one concrete weekly startup deliverable directly to practicing <strong>{capName}</strong>, pair it with an AI-assisted prep task + human quality gate, and review actual evidence on Friday.
              </p>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() =>
                  updateWorkspace((prev) => ({
                    ...prev,
                    founderProfile: {
                      ...prev.founderProfile,
                      topPriorities: [
                        sortedLowest[0]?.[0] || 'Initiative',
                        sortedLowest[1]?.[0] || 'AI Fluency',
                      ],
                    },
                  }))
                }
              >
                <CheckCircle2 size={14} /> Lock as Active 30-Day Priorities
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 3: AI Agent Management Studio
 * ============================================================================ */
export const Ch3AgentsWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [selectedRole, setSelectedRole] = useState<AgentRecord['role']>('Research');
  const [customName, setCustomName] = useState('');
  const [customOwner, setCustomOwner] = useState(activeWorkspace.founderProfile.founderName);

  const addFromTemplate = () => {
    const tpl = DEFAULT_AGENT_TEMPLATES.find((t) => t.role === selectedRole) || DEFAULT_AGENT_TEMPLATES[0];
    const next: AgentRecord = {
      ...tpl,
      id: `agent-${Date.now()}`,
      name: customName.trim() || tpl.name,
      humanOwner: customOwner.trim() || 'Founder',
      acceptedRuns: 0,
      totalRuns: 0,
    };
    updateWorkspace((prev) => ({ ...prev, agents: [next, ...prev.agents] }));
    setCustomName('');
  };

  const logRun = (id: string, accepted: boolean) => {
    updateWorkspace((prev) => ({
      ...prev,
      agents: prev.agents.map((a) =>
        a.id === id
          ? { ...a, totalRuns: a.totalRuns + 1, acceptedRuns: a.acceptedRuns + (accepted ? 1 : 0) }
          : a
      ),
    }));
  };

  const approvePending = (id: string) => {
    updateWorkspace((prev) => ({
      ...prev,
      agents: prev.agents.map((a) =>
        a.id === id
          ? { ...a, pendingApprovalItem: undefined, totalRuns: a.totalRuns + 1, acceptedRuns: a.acceptedRuns + 1 }
          : a
      ),
    }));
  };

  return (
    <div>
      <div className="panel-subtle" style={{ marginBottom: '1.25rem' }}>
        <h4>Instantiate an Agent Work Contract from 7 Preconfigured Templates</h4>
        <div className="grid grid-3" style={{ alignItems: 'end', marginTop: '0.75rem' }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Role Template</label>
            <select
              className="select"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as AgentRecord['role'])}
            >
              {DEFAULT_AGENT_TEMPLATES.map((t) => (
                <option key={t.role} value={t.role}>
                  {t.role} — {t.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Custom Agent Name (Optional)</label>
            <input className="input" value={customName} onChange={(e) => setCustomName(e.target.value)} placeholder="e.g., Weekly Discovery Critic" />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Accountable Human Owner</label>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <input className="input" value={customOwner} onChange={(e) => setCustomOwner(e.target.value)} />
              <button type="button" className="btn btn-primary" onClick={addFromTemplate}>
                <Plus size={15} /> Add
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        {activeWorkspace.agents.map((agent) => {
          const rate = agent.totalRuns > 0 ? Math.round((agent.acceptedRuns / agent.totalRuns) * 100) : 0;
          return (
            <div key={agent.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                <div>
                  <span className="badge badge-teal">{agent.role}</span>{' '}
                  <span className="badge badge-neutral">{agent.autonomyLevel}</span>
                </div>
                <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                  {agent.acceptedRuns}/{agent.totalRuns} ({rate}%)
                </span>
              </div>
              <h4 style={{ marginTop: '0.6rem', marginBottom: '0.2rem' }}>{agent.name}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: '0.6rem' }}>
                Owner: <strong>{agent.humanOwner}</strong>
              </p>
              <div style={{ fontSize: '0.83rem', display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                <div><strong>Purpose:</strong> {agent.purpose}</div>
                <div><strong>Context &amp; Sources:</strong> {agent.requiredContext}</div>
                <div><strong>Permissions &amp; Limits:</strong> {agent.permissionsConstraints}</div>
                <div><strong>Evaluation Criteria:</strong> {agent.evaluationCriteria}</div>
                <div><strong>Human Approval:</strong> {agent.humanApprovalReq}</div>
              </div>
              {agent.pendingApprovalItem && (
                <div className="callout callout-amber" style={{ marginTop: '0.75rem', padding: '0.7rem' }}>
                  <div className="callout-title">Awaiting Human Approval</div>
                  <p style={{ fontSize: '0.8rem', marginBottom: '0.45rem' }}>{agent.pendingApprovalItem}</p>
                  <button type="button" className="btn btn-sm btn-primary" onClick={() => approvePending(agent.id)}>
                    <CheckCircle2 size={14} /> Verify &amp; Approve Output
                  </button>
                </div>
              )}
              <div className="btn-row" style={{ marginTop: '0.85rem' }}>
                <button type="button" className="btn btn-sm btn-secondary" onClick={() => logRun(agent.id, true)}>
                  + Accepted Run
                </button>
                <button type="button" className="btn btn-sm btn-secondary" onClick={() => logRun(agent.id, false)}>
                  + Failed / Rework
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 4: Idea Exploration & Weighted Evaluation Lab
 * ============================================================================ */
export const Ch4IdeasWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [title, setTitle] = useState('');
  const [segment, setSegment] = useState('');
  const [problem, setProblem] = useState('');
  const [alternative, setAlternative] = useState('');
  const [redFlag, setRedFlag] = useState('');

  const addIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const next: IdeaCandidate = {
      id: `idea-${Date.now()}`,
      title: title.trim(),
      segment: segment.trim() || 'Narrow segment TBD',
      problem: problem.trim() || 'Describe concrete recurring workflow pain',
      currentAlternative: alternative.trim() || 'Manual spreadsheets / doing nothing',
      willingnessHypothesis: 'Untested — define bounded pilot price hypothesis',
      distributionFeasibility: 'Untested — identify reachable buyer channel',
      scores: { severity: 3, frequency: 3, buyerWillingness: 2, distribution: 3, founderFit: 3, differentiation: 3, feasibility: 3, economics: 3 },
      evidenceConfidence: 'hypothesis',
      redFlags: redFlag.trim() ? [redFlag.trim()] : [],
      status: 'exploring',
      nextExperiment: 'Conduct 5 neutral customer interviews on recent incidents.',
    };
    updateWorkspace((prev) => ({ ...prev, ideas: [next, ...prev.ideas] }));
    setTitle('');
    setSegment('');
    setProblem('');
    setAlternative('');
    setRedFlag('');
  };

  const updateIdeaScore = (id: string, key: keyof IdeaCandidate['scores'], val: number) => {
    updateWorkspace((prev) => ({
      ...prev,
      ideas: prev.ideas.map((idea) =>
        idea.id === id ? { ...idea, scores: { ...idea.scores, [key]: val } } : idea
      ),
    }));
  };

  const promoteIdea = (idea: IdeaCandidate) => {
    updateWorkspace((prev) => ({
      ...prev,
      startup: {
        ...prev.startup,
        segment: idea.segment,
        problemStatement: idea.problem,
      },
      discovery: {
        ...prev.discovery,
        icpSegment: idea.segment,
        icpAlternative: idea.currentAlternative,
      },
      ideas: prev.ideas.map((i) => ({
        ...i,
        status: i.id === idea.id ? 'selected' : i.status === 'selected' ? 'exploring' : i.status,
      })),
    }));
  };

  return (
    <div>
      <div className="callout callout-amber" style={{ marginTop: 0 }}>
        <div className="callout-title"><AlertTriangle size={15} /> High Scores Do Not Prove Market Demand</div>
        <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>
          Use this transparent weighted matrix to compare ideas and expose unknowns. Red flags (data blockers, legal barriers, no budget buyer) cannot be averaged away.
        </p>
      </div>

      <form onSubmit={addIdea} className="panel-subtle" style={{ marginBottom: '1.25rem' }}>
        <h4>Add Problem / Opportunity to Discovery Journal</h4>
        <div className="grid grid-2" style={{ marginTop: '0.6rem' }}>
          <div className="field">
            <label>Opportunity Title</label>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Weekly vendor invoice exception reconciliation" required />
          </div>
          <div className="field">
            <label>Narrow Customer Segment</label>
            <input className="input" value={segment} onChange={(e) => setSegment(e.target.value)} placeholder="e.g., 30–100 staff wholesale distributors" />
          </div>
          <div className="field">
            <label>Recurring Problem (No Solution Prescribed)</label>
            <input className="input" value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="What breaks every week and what does it cost?" />
          </div>
          <div className="field">
            <label>Current Alternative &amp; Red Flag (Optional)</label>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <input className="input" value={alternative} onChange={(e) => setAlternative(e.target.value)} placeholder="Current workaround" />
              <input className="input" value={redFlag} onChange={(e) => setRedFlag(e.target.value)} placeholder="Key red flag" />
            </div>
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-sm">
          <Plus size={14} /> Add Opportunity to Matrix
        </button>
      </form>

      {/* Adjustable Weights */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h4>Adjustable Criteria Weights (Transparent Rubric)</h4>
        <div className="grid grid-4" style={{ marginTop: '0.6rem' }}>
          {(Object.keys(activeWorkspace.ideaWeights) as (keyof IdeaCandidate['scores'])[]).map((k) => (
            <div key={k} className="field" style={{ marginBottom: 0 }}>
              <label style={{ textTransform: 'capitalize' }}>
                {k.replace(/([A-Z])/g, ' $1')}: <strong>{activeWorkspace.ideaWeights[k]}%</strong>
              </label>
              <input
                type="range"
                min={5}
                max={35}
                step={5}
                value={activeWorkspace.ideaWeights[k]}
                onChange={(e) =>
                  updateWorkspace((prev) => ({
                    ...prev,
                    ideaWeights: { ...prev.ideaWeights, [k]: Number(e.target.value) },
                  }))
                }
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-1" style={{ gap: '1rem' }}>
        {activeWorkspace.ideas.map((idea) => {
          const score = calculateIdeaScore(idea.scores, activeWorkspace.ideaWeights);
          return (
            <div key={idea.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div className="btn-row" style={{ marginBottom: '0.35rem' }}>
                    <span className={`badge ${idea.status === 'selected' ? 'badge-forest' : idea.status === 'stopped' ? 'badge-crimson' : 'badge-neutral'}`}>
                      {idea.status.toUpperCase()}
                    </span>
                    <span className="badge badge-amber">Evidence: {idea.evidenceConfidence.replace('_', ' ')}</span>
                  </div>
                  <h4 style={{ fontSize: '1.08rem', marginBottom: '0.2rem' }}>{idea.title}</h4>
                  <p style={{ fontSize: '0.84rem', marginBottom: '0.35rem' }}>
                    <strong>Segment:</strong> {idea.segment} • <strong>Alternative:</strong> {idea.currentAlternative}
                  </p>
                  <p style={{ fontSize: '0.84rem', marginBottom: 0 }}>{idea.problem}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="kpi-value" style={{ color: 'var(--accent-teal)' }}>{score}/100</div>
                  <div className="kpi-sub">Prioritization index only</div>
                </div>
              </div>

              <div className="grid grid-4" style={{ marginTop: '0.9rem' }}>
                {(Object.keys(idea.scores) as (keyof IdeaCandidate['scores'])[]).map((k) => (
                  <div key={k} style={{ fontSize: '0.78rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ textTransform: 'capitalize' }}>{k.replace(/([A-Z])/g, ' $1')}</span>
                      <strong>{idea.scores[k]}/5</strong>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={idea.scores[k]}
                      onChange={(e) => updateIdeaScore(idea.id, k, Number(e.target.value))}
                    />
                  </div>
                ))}
              </div>

              {idea.redFlags.length > 0 && (
                <div className="callout callout-crimson" style={{ marginTop: '0.75rem', padding: '0.6rem 0.85rem' }}>
                  <strong style={{ fontSize: '0.8rem' }}>Red Flag Blocker:</strong>{' '}
                  <span style={{ fontSize: '0.82rem' }}>{idea.redFlags.join(' • ')}</span>
                </div>
              )}

              <div className="btn-row" style={{ marginTop: '0.85rem' }}>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => promoteIdea(idea)}>
                  <ArrowUpRight size={14} /> Promote to Startup Focus &amp; Discovery
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() =>
                    updateWorkspace((prev) => ({
                      ...prev,
                      ideas: prev.ideas.filter((i) => i.id !== idea.id),
                    }))
                  }
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 5: Co-Founder Matching & Working Trial Workspace
 * ============================================================================ */
export const Ch5CoFoundersWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [name, setName] = useState('');
  const [roleFocus, setRoleFocus] = useState('CTO — Technology & Trust');

  const addCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateWorkspace((prev) => ({
      ...prev,
      cofounders: [
        ...prev.cofounders,
        {
          id: `cf-${Date.now()}`,
          name: name.trim(),
          roleFocus,
          strengths: ['Observe through 30-day working trial'],
          scores: { integrity: 4, agency: 4, complementary: 4, aiLeadership: 3, judgment: 4, customerOrientation: 3, alignment: 4, collaboration: 4 },
          trialStatus: 'in_trial',
          trialNotes: '4-week trial initialized: joint customer calls + synthetic prototype + disagreement review.',
          unresolvedConcerns: 'Confirm weekly hours and ambition alignment ($3M vs $100M).',
        },
      ],
    }));
    setName('');
  };

  return (
    <div>
      <form onSubmit={addCandidate} className="panel-subtle" style={{ marginBottom: '1.25rem' }}>
        <h4>Add Prospective Co-Founder for 30-Day Working Trial Evaluation</h4>
        <div className="grid grid-3" style={{ alignItems: 'end', marginTop: '0.6rem' }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Partner Name</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Complementary Capability Focus</label>
            <select className="select" value={roleFocus} onChange={(e) => setRoleFocus(e.target.value)}>
              <option>CEO — Market &amp; Business</option>
              <option>CTO — Technology &amp; Trust</option>
              <option>CPO — Product &amp; Learning</option>
              <option>Commercial / GTM Partner</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">
            <Plus size={15} /> Add to Trial Scorecard
          </button>
        </div>
      </form>

      <div className="grid grid-2">
        {activeWorkspace.cofounders.map((cf) => {
          const weighted = calculateCoFounderScore(cf.scores);
          return (
            <div key={cf.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ marginBottom: '0.15rem' }}>{cf.name}</h4>
                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{cf.roleFocus}</span>
                </div>
                <span className="badge badge-teal">{weighted}/100</span>
              </div>
              <div className="grid grid-2" style={{ marginTop: '0.75rem', gap: '0.5rem' }}>
                {(Object.keys(cf.scores) as (keyof typeof cf.scores)[]).map((k) => (
                  <div key={k} style={{ fontSize: '0.77rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ textTransform: 'capitalize' }}>{k.replace(/([A-Z])/g, ' $1')}</span>
                      <strong>{cf.scores[k]}/5</strong>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={cf.scores[k]}
                      onChange={(e) =>
                        updateWorkspace((prev) => ({
                          ...prev,
                          cofounders: prev.cofounders.map((item) =>
                            item.id === cf.id
                              ? { ...item, scores: { ...item.scores, [k]: Number(e.target.value) } }
                              : item
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.82rem', marginTop: '0.65rem', marginBottom: '0.35rem' }}>
                <strong>Observed Trial Evidence:</strong> {cf.trialNotes}
              </p>
              <p style={{ fontSize: '0.82rem', marginBottom: 0, color: 'var(--accent-amber)' }}>
                <strong>Resolve Before Formalizing:</strong> {cf.unresolvedConcerns}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 6: Founding Team Role & D/C/S/J Decision-Rights Designer
 * ============================================================================ */
export const Ch6TeamWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();

  const cycleRight = (cur: DecisionRightRow['ceo']): DecisionRightRow['ceo'] => {
    const order: DecisionRightRow['ceo'][] = ['D', 'C', 'S', 'J'];
    return order[(order.indexOf(cur) + 1) % order.length];
  };

  return (
    <div>
      <div className="table-wrap" style={{ marginBottom: '1.25rem' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Function (Multi-Hat Allowed)</th>
              <th>Single Accountable Owner</th>
              <th>Accountable Outcome</th>
              <th>AI Support &amp; Escalation</th>
            </tr>
          </thead>
          <tbody>
            {activeWorkspace.teamRoles.map((role, idx) => (
              <tr key={role.functionName}>
                <td><strong>{role.functionName}</strong></td>
                <td>
                  <input
                    className="input"
                    value={role.ownerName}
                    aria-label={`Owner for ${role.functionName}`}
                    onChange={(e) =>
                      updateWorkspace((prev) => ({
                        ...prev,
                        teamRoles: prev.teamRoles.map((r, i) =>
                          i === idx ? { ...r, ownerName: e.target.value } : r
                        ),
                      }))
                    }
                  />
                </td>
                <td>{role.accountableOutcome}</td>
                <td style={{ fontSize: '0.82rem' }}>
                  <div>{role.aiSupport}</div>
                  <div style={{ color: 'var(--ink-muted)' }}>{role.escalationBoundary}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4>Interactive D / C / S / J Decision-Rights Matrix</h4>
      <p style={{ fontSize: '0.84rem' }}>
        Click any cell to cycle: <strong>D</strong> = Single Decision Owner, <strong>C</strong> = Consulted, <strong>S</strong> = Supports, <strong>J</strong> = Joint Approval.
      </p>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Decision Area</th>
              <th>CEO</th>
              <th>CTO</th>
              <th>CPO</th>
            </tr>
          </thead>
          <tbody>
            {activeWorkspace.decisionMatrix.map((row, idx) => (
              <tr key={row.decisionArea}>
                <td>{row.decisionArea}</td>
                {(['ceo', 'cto', 'cpo'] as const).map((col) => (
                  <td key={col}>
                    <button
                      type="button"
                      className={`btn btn-sm ${
                        row[col] === 'D' ? 'btn-primary' : row[col] === 'J' ? 'btn-navy' : 'btn-secondary'
                      }`}
                      onClick={() =>
                        updateWorkspace((prev) => ({
                          ...prev,
                          decisionMatrix: prev.decisionMatrix.map((r, i) =>
                            i === idx ? { ...r, [col]: cycleRight(r[col]) } : r
                          ),
                        }))
                      }
                    >
                      {row[col]}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 7: Customer Discovery & Demand Validation Lab
 * ============================================================================ */
export const Ch7ValidationWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [participant, setParticipant] = useState('');
  const [buyingRole, setBuyingRole] = useState<CustomerInterview['buyingRole']>('Buyer');
  const [whatSaid, setWhatSaid] = useState('');
  const [whatDid, setWhatDid] = useState('');
  const [signalStrength, setSignalStrength] = useState<CustomerInterview['signalStrength']>('past_behavior');

  const addInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!participant.trim()) return;
    const next: CustomerInterview = {
      id: `int-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      participant: participant.trim(),
      segment: activeWorkspace.startup.segment,
      buyingRole,
      whatTheySaid: whatSaid.trim() || 'Recorded neutral notes',
      whatTheyDid: whatDid.trim() || 'Observed past behavior / commitment',
      currentAlternative: activeWorkspace.discovery.icpAlternative || 'Manual process',
      signalStrength,
      contradiction: '',
    };
    updateWorkspace((prev) => ({
      ...prev,
      discovery: {
        ...prev.discovery,
        interviews: [next, ...prev.discovery.interviews],
      },
    }));
    setParticipant('');
    setWhatSaid('');
    setWhatDid('');
  };

  return (
    <div className="grid grid-2">
      <div>
        <form onSubmit={addInterview} className="panel-subtle" style={{ marginBottom: '1rem' }}>
          <h4>Log Customer Interview (What They Said vs. What They Did)</h4>
          <div className="grid grid-2" style={{ marginTop: '0.5rem' }}>
            <div className="field">
              <label>Participant &amp; Org</label>
              <input className="input" value={participant} onChange={(e) => setParticipant(e.target.value)} placeholder="e.g., Ops Lead — Acme Freight" required />
            </div>
            <div className="field">
              <label>Buying Role</label>
              <select className="select" value={buyingRole} onChange={(e) => setBuyingRole(e.target.value as CustomerInterview['buyingRole'])}>
                <option>User</option>
                <option>Champion</option>
                <option>Buyer</option>
                <option>Gatekeeper</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label>What They Said (Words / Opinions)</label>
            <input className="input" value={whatSaid} onChange={(e) => setWhatSaid(e.target.value)} placeholder="Direct quote or reaction..." />
          </div>
          <div className="field">
            <label>What They Actually Did (Behavior / Time / Payment)</label>
            <input className="input" value={whatDid} onChange={(e) => setWhatDid(e.target.value)} placeholder="Walked through spreadsheet, booked buyer, paid pilot, or declined..." />
          </div>
          <div className="field">
            <label>Evidence Signal Ladder Level</label>
            <select className="select" value={signalStrength} onChange={(e) => setSignalStrength(e.target.value as CustomerInterview['signalStrength'])}>
              <option value="compliment">1. Compliment / Interest (Weak)</option>
              <option value="past_behavior">2. Concrete Past Behavior / Workaround</option>
              <option value="time_committed">3. Time or Warm Buyer Intro Committed</option>
              <option value="paid_pilot">4. Paid Pilot / Cash Collected</option>
              <option value="renewal">5. Repeat Use &amp; Paid Renewal</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-sm">
            <Plus size={14} /> Log Interview Evidence
          </button>
        </form>

        <div className="card">
          <h4>Paid-Pilot Readiness Checklist</h4>
          <ul className="checklist" style={{ marginTop: '0.6rem' }}>
            {activeWorkspace.discovery.paidPilotChecklist.map((item) => (
              <li key={item.id} className={`checklist-item ${item.checked ? 'checked' : ''}`}>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() =>
                    updateWorkspace((prev) => ({
                      ...prev,
                      discovery: {
                        ...prev.discovery,
                        paidPilotChecklist: prev.discovery.paidPilotChecklist.map((c) =>
                          c.id === item.id ? { ...c, checked: !c.checked } : c
                        ),
                      },
                    }))
                  }
                />
                <span style={{ fontSize: '0.85rem' }}>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <h4>Interview Evidence Log ({activeWorkspace.discovery.interviews.length})</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.75rem' }}>
          {activeWorkspace.discovery.interviews.map((item) => (
            <div key={item.id} className="panel-subtle" style={{ padding: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                <strong>{item.participant}</strong>
                <div>
                  <span className="badge badge-neutral">{item.buyingRole}</span>{' '}
                  <span className={`badge ${item.signalStrength === 'compliment' ? 'badge-amber' : 'badge-teal'}`}>
                    {item.signalStrength.replace('_', ' ')}
                  </span>
                </div>
              </div>
              <p style={{ fontSize: '0.82rem', margin: '0.45rem 0 0.25rem' }}>
                <strong>Said:</strong> {item.whatTheySaid}
              </p>
              <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--ink-primary)' }}>
                <strong>Did:</strong> {item.whatTheyDid}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * CHAPTER 8: AI-Native Product Development Studio
 * ============================================================================ */
export const Ch8ProductWorkshop: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [newScopeItem, setNewScopeItem] = useState('');
  const [scopeBucket, setScopeBucket] = useState<'in' | 'out'>('in');

  const gatesVerified = activeWorkspace.product.releaseGates.filter((g) => g.verified).length;

  const addScope = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScopeItem.trim()) return;
    updateWorkspace((prev) => ({
      ...prev,
      product: {
        ...prev.product,
        mvpInScope: scopeBucket === 'in' ? [...prev.product.mvpInScope, newScopeItem.trim()] : prev.product.mvpInScope,
        mvpOutOfScope: scopeBucket === 'out' ? [...prev.product.mvpOutOfScope, newScopeItem.trim()] : prev.product.mvpOutOfScope,
      },
    }));
    setNewScopeItem('');
  };

  return (
    <div className="grid grid-2">
      <div className="panel-subtle">
        <h4>Spec-Driven MVP Builder</h4>
        <div className="field">
          <label>PRD Title</label>
          <input
            className="input"
            value={activeWorkspace.product.prdTitle}
            onChange={(e) =>
              updateWorkspace((prev) => ({
                ...prev,
                product: { ...prev.product, prdTitle: e.target.value },
              }))
            }
          />
        </div>
        <div className="field">
          <label>Target User Job &amp; First Meaningful Value</label>
          <textarea
            className="textarea"
            rows={2}
            value={activeWorkspace.product.firstValueDefinition}
            onChange={(e) =>
              updateWorkspace((prev) => ({
                ...prev,
                product: { ...prev.product, firstValueDefinition: e.target.value },
              }))
            }
          />
        </div>
        <form onSubmit={addScope} style={{ display: 'flex', gap: '0.45rem', marginBottom: '0.85rem' }}>
          <select className="select" style={{ width: '130px' }} value={scopeBucket} onChange={(e) => setScopeBucket(e.target.value as 'in' | 'out')}>
            <option value="in">In Scope</option>
            <option value="out">Out of Scope</option>
          </select>
          <input className="input" value={newScopeItem} onChange={(e) => setNewScopeItem(e.target.value)} placeholder="Add boundary item..." />
          <button type="submit" className="btn btn-primary btn-sm">Add</button>
        </form>
        <div className="grid grid-2">
          <div className="card" style={{ padding: '0.85rem' }}>
            <span className="badge badge-forest">IN SCOPE (MVP)</span>
            <ul style={{ paddingLeft: '1.1rem', fontSize: '0.82rem', marginTop: '0.5rem' }}>
              {activeWorkspace.product.mvpInScope.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
          </div>
          <div className="card" style={{ padding: '0.85rem' }}>
            <span className="badge badge-crimson">EXPLICITLY OUT</span>
            <ul style={{ paddingLeft: '1.1rem', fontSize: '0.82rem', marginTop: '0.5rem' }}>
              {activeWorkspace.product.mvpOutOfScope.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
          <h4 style={{ marginBottom: 0 }}>9 Human Release Readiness Gates</h4>
          <span className={`badge ${gatesVerified === 9 ? 'badge-forest' : 'badge-amber'}`}>
            {gatesVerified}/9 Verified
          </span>
        </div>
        <p style={{ fontSize: '0.82rem' }}>
          A checked box means a human inspected actual test/eval logs — never rely on unverified agent claims.
        </p>
        <ul className="checklist">
          {activeWorkspace.product.releaseGates.map((gate) => (
            <li key={gate.id} className={`checklist-item ${gate.verified ? 'checked' : ''}`}>
              <input
                type="checkbox"
                checked={gate.verified}
                onChange={() =>
                  updateWorkspace((prev) => ({
                    ...prev,
                    product: {
                      ...prev.product,
                      releaseGates: prev.product.releaseGates.map((g) =>
                        g.id === gate.id ? { ...g, verified: !g.verified } : g
                      ),
                    },
                  }))
                }
              />
              <span style={{ fontSize: '0.82rem' }}>{gate.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
