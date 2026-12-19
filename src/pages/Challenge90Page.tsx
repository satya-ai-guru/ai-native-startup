import React, { useState } from 'react';
import { Award, CheckCircle2, RefreshCw, Target } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { build90DayWeeks } from '../data/workspaces';

export const Challenge90Page: React.FC = () => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [phaseFilter, setPhaseFilter] = useState<'All' | 'Discover' | 'Build & Validate' | 'Sell & Learn'>('All');
  const plan = activeWorkspace.plan90;

  const allActions = plan.weeks.flatMap((w) => w.actions);
  const doneCount = allActions.filter((a) => a.done).length;
  const pct = allActions.length ? Math.round((doneCount / allActions.length) * 100) : 0;

  const visibleWeeks =
    phaseFilter === 'All' ? plan.weeks : plan.weeks.filter((w) => w.phase === phaseFilter);

  const toggleAction = (weekNum: number, actionId: string) => {
    updateWorkspace((prev) => ({
      ...prev,
      plan90: {
        ...prev.plan90,
        weeks: prev.plan90.weeks.map((w) =>
          w.week === weekNum
            ? {
                ...w,
                actions: w.actions.map((a) => (a.id === actionId ? { ...a, done: !a.done } : a)),
              }
            : w
        ),
      },
    }));
  };

  const updateWeekNotes = (weekNum: number, notes: string) => {
    updateWorkspace((prev) => ({
      ...prev,
      plan90: {
        ...prev.plan90,
        weeks: prev.plan90.weeks.map((w) => (w.week === weekNum ? { ...w, notes } : w)),
      },
    }));
  };

  const adaptHours = (hours: number) => {
    updateWorkspace((prev) => {
      const rebuilt = build90DayWeeks(hours, false);
      return {
        ...prev,
        plan90: {
          ...prev.plan90,
          weeklyHours: hours,
          weeks: prev.plan90.weeks.map((existing, idx) => ({
            ...existing,
            goal: rebuilt[idx]?.goal || existing.goal,
          })),
        },
      };
    });
  };

  return (
    <div className="container section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ maxWidth: '68ch' }}>
          <span className="badge badge-teal">FLAGSHIP EXECUTION SYSTEM • 12 WEEKS</span>
          <h1 style={{ marginTop: '0.5rem' }}>The 90-Day Startup Execution Challenge</h1>
          <p style={{ marginBottom: 0 }}>
            Move systematically from curiosity to verified customer evidence across <strong>Days 1–30 (Discover)</strong>, <strong>Days 31–60 (Build &amp; Validate)</strong>, and <strong>Days 61–90 (Sell &amp; Learn)</strong>. Meaningful learning — including an honest pivot or stop — is celebrated as progress.
          </p>
        </div>

        <div className="card" style={{ minWidth: '250px', padding: '0.9rem 1.1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.35rem' }}>
            <span><strong>Execution Progress</strong></span>
            <span className="mono">{doneCount}/{allActions.length} ({pct}%)</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)', marginTop: '0.4rem' }}>
            Current Focus: Week {plan.currentWeek} • {plan.weeklyHours} hrs/week
          </div>
        </div>
      </div>

      {/* Adapt Pace & Phase Controls */}
      <div className="panel-subtle" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="btn-row">
          {(['All', 'Discover', 'Build & Validate', 'Sell & Learn'] as const).map((ph) => (
            <button
              key={ph}
              type="button"
              className={`btn btn-sm ${phaseFilter === ph ? 'btn-navy' : 'btn-secondary'}`}
              onClick={() => setPhaseFilter(ph)}
            >
              {ph === 'All'
                ? 'All 12 Weeks'
                : ph === 'Discover'
                  ? 'Days 1–30: Discover'
                  : ph === 'Build & Validate'
                    ? 'Days 31–60: Build & Validate'
                    : 'Days 61–90: Sell & Learn'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <RefreshCw size={14} color="var(--accent-teal)" />
          <label htmlFor="plan-hours" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Adapt Weekly Hours:</label>
          <select
            id="plan-hours"
            className="select"
            style={{ width: '130px', padding: '0.35rem' }}
            value={plan.weeklyHours}
            onChange={(e) => adaptHours(Number(e.target.value))}
          >
            <option value={5}>5 hrs / wk</option>
            <option value={10}>10 hrs / wk</option>
            <option value={20}>20 hrs / wk</option>
            <option value={40}>40 hrs / wk</option>
          </select>
        </div>
      </div>

      {/* Weekly Cards */}
      <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
        {visibleWeeks.map((week) => {
          const wDone = week.actions.filter((a) => a.done).length;
          const isCurrent = week.week === plan.currentWeek;
          return (
            <div
              key={week.week}
              className="card"
              style={{
                borderColor: isCurrent ? 'var(--accent-teal)' : undefined,
                borderWidth: isCurrent ? '2px' : '1px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                <div>
                  <span className="badge badge-teal">Week {week.week} • {week.phase}</span>
                  {isCurrent && <span className="badge badge-amber" style={{ marginLeft: '0.4rem' }}>Active Week</span>}
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() =>
                    updateWorkspace((p) => ({
                      ...p,
                      plan90: { ...p.plan90, currentWeek: week.week },
                    }))
                  }
                >
                  <Target size={13} /> {isCurrent ? 'Current' : 'Set Active'}
                </button>
              </div>

              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>{week.title}</h3>
              <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>{week.goal}</p>

              <ul className="checklist" style={{ marginBottom: '0.85rem' }}>
                {week.actions.map((act) => (
                  <li key={act.id} className={`checklist-item ${act.done ? 'checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={act.done}
                      onChange={() => toggleAction(week.week, act.id)}
                    />
                    <span style={{ fontSize: '0.83rem' }}>{act.text}</span>
                  </li>
                ))}
              </ul>

              <div className="panel-subtle" style={{ padding: '0.7rem 0.85rem', fontSize: '0.8rem', marginBottom: '0.7rem' }}>
                <div><strong>Evidence Required:</strong> {week.evidenceRequired}</div>
                <div style={{ marginTop: '0.3rem' }}><strong>Reflection:</strong> <em>{week.reflectionQuestion}</em></div>
              </div>

              <div className="field" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.78rem' }}>Your Week {week.week} Evidence &amp; Adaptation Notes ({wDone}/{week.actions.length} done)</label>
                <input
                  className="input"
                  value={week.notes}
                  onChange={(e) => updateWeekNotes(week.week, e.target.value)}
                  placeholder="Record observed customer behavior, pivots, or blockers..."
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Days 85-90 Honest Decision Gate */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
          <Award size={20} color="var(--accent-teal)" />
          <h2 style={{ marginBottom: 0 }}>Days 85–90 Evidence Review &amp; Strategic Gate</h2>
        </div>
        <p style={{ maxWidth: '72ch' }}>
          A launch or revenue milestone within 90 days is never guaranteed. Choose your next commitment honestly based on customer evidence — pivoting or discontinuing an unpromising idea with documented learning is a major founder victory.
        </p>

        <div className="btn-row" style={{ marginBottom: '1rem' }}>
          {(['pending', 'continue', 'revise', 'pause', 'stop'] as const).map((dec) => (
            <button
              key={dec}
              type="button"
              className={`btn btn-sm ${plan.day90Decision === dec ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() =>
                updateWorkspace((p) => ({
                  ...p,
                  plan90: { ...p.plan90, day90Decision: dec },
                }))
              }
            >
              {plan.day90Decision === dec && <CheckCircle2 size={14} />}
              {dec.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="field" style={{ marginBottom: 0 }}>
          <label>Day-90 Evidence Rationale &amp; Next 90-Day Focus</label>
          <textarea
            className="textarea"
            value={plan.day90Rationale}
            onChange={(e) =>
              updateWorkspace((p) => ({
                ...p,
                plan90: { ...p.plan90, day90Rationale: e.target.value },
              }))
            }
            placeholder="Summarize verified customer value, unit economics, and why you chose Continue, Revise, Pause, or Stop..."
          />
        </div>
      </div>
    </div>
  );
};
