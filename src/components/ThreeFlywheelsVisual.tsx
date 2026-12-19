import React, { useState } from 'react';
import { Bot, Building2, RefreshCw, User } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';

type FlywheelKey = 'human' | 'agent' | 'org';

const FLYWHEELS: Record<
  FlywheelKey,
  {
    title: string;
    subtitle: string;
    color: string;
    capabilities: string[];
    weeklyPrompt: string;
  }
> = {
  human: {
    title: 'Human Improvement Flywheel',
    subtitle: 'Curiosity, High Agency, Judgment & Leadership',
    color: '#142F43',
    capabilities: [
      'Curiosity & deliberate exploration across real customer problems',
      'High agency: owning responsible next steps without waiting for permission',
      'First-principles judgment, taste, customer empathy & negotiation',
      'Leadership of people and AI agents while protecting rest and integrity',
    ],
    weeklyPrompt: 'What single founder skill or decision habit improved through real work this week?',
  },
  agent: {
    title: 'AI Agent Improvement Flywheel',
    subtitle: 'Context, Tools, Memory, Evaluations & Reliability',
    color: '#0F766E',
    capabilities: [
      'Sharper intent specifications and 10-field Agent Work Contracts',
      'Cleaner authoritative context retrieval and prompt-injection isolation',
      'Turning every real defect into a permanent held-out evaluation test',
      'Tracking true cost per accepted output (including retries and review time)',
    ],
    weeklyPrompt: 'Which agent instruction, context source, or evaluation test was strengthened this week?',
  },
  org: {
    title: 'Organizational Improvement Flywheel',
    subtitle: 'Workflows, Handoffs, Knowledge & Operating Cadence',
    color: '#B45309',
    capabilities: [
      'Observe → Reflect → Experiment → Verify → Embed verified learning',
      'Artifact-based cross-functional handoffs with single accountable owners',
      'Shared company memory separating temporary working notes from durable truth',
      'Governance, risk blockers, and disciplined Friday evidence reviews',
    ],
    weeklyPrompt: 'What shared workflow, handoff, or company practice improved this week?',
  },
};

interface ThreeFlywheelsProps {
  compact?: boolean;
  onLogReview?: () => void;
}

export const ThreeFlywheelsVisual: React.FC<ThreeFlywheelsProps> = ({ compact = false, onLogReview }) => {
  const { activeWorkspace } = useWorkspace();
  const [selected, setSelected] = useState<FlywheelKey>('human');
  const latest = activeWorkspace.reviews[0];
  const info = FLYWHEELS[selected];

  return (
    <div className="card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '1rem',
        }}
      >
        <div>
          <span className="badge badge-teal">SELF-IMPROVING SYSTEM</span>
          <h3 style={{ marginTop: '0.45rem', marginBottom: '0.25rem' }}>
            The Three Interconnected Improvement Flywheels
          </h3>
          <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>
            Better humans build better agents; together they build an organization that learns faster from verified customer outcomes.
          </p>
        </div>
        {onLogReview && (
          <button type="button" className="btn btn-primary btn-sm" onClick={onLogReview}>
            <RefreshCw size={14} /> Log Weekly Improvements
          </button>
        )}
      </div>

      <div className={compact ? 'grid grid-2' : 'grid grid-2'} style={{ alignItems: 'center' }}>
        {/* Interactive SVG Diagram */}
        <div
          style={{
            background: 'var(--bg-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 460 320"
            role="img"
            aria-label="Interactive diagram of Human, AI Agent, and Organizational Improvement Flywheels centered around Customer Value"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          >
            {/* Connecting cycle ring */}
            <circle
              cx="230"
              cy="170"
              r="98"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            {/* Directional arrows */}
            <path
              d="M 185 95 L 130 165"
              stroke="var(--accent-teal)"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M 165 235 L 295 235"
              stroke="var(--accent-teal)"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M 330 165 L 275 95"
              stroke="var(--accent-teal)"
              strokeWidth="2.5"
              fill="none"
            />

            {/* Center: Customer Value & Verified Feedback */}
            <circle cx="230" cy="172" r="48" fill="var(--bg-surface)" stroke="var(--accent-teal)" strokeWidth="2.5" />
            <text x="230" y="167" textAnchor="middle" fill="var(--ink-primary)" fontSize="11.5" fontWeight="700">
              CUSTOMER
            </text>
            <text x="230" y="182" textAnchor="middle" fill="var(--accent-teal)" fontSize="10.5" fontWeight="600">
              VALUE &amp; PROOF
            </text>

            {/* Top Node: Human Flywheel */}
            <g
              onClick={() => setSelected('human')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect Human Improvement Flywheel"
            >
              <rect
                x="130"
                y="16"
                width="200"
                height="68"
                rx="12"
                fill={selected === 'human' ? '#142F43' : 'var(--bg-surface)'}
                stroke="#142F43"
                strokeWidth={selected === 'human' ? '3' : '1.8'}
              />
              <text
                x="230"
                y="45"
                textAnchor="middle"
                fill={selected === 'human' ? '#ffffff' : 'var(--ink-primary)'}
                fontSize="13"
                fontWeight="700"
              >
                1. HUMAN IMPROVEMENT
              </text>
              <text
                x="230"
                y="65"
                textAnchor="middle"
                fill={selected === 'human' ? '#c2d4de' : 'var(--ink-muted)'}
                fontSize="10.5"
              >
                Agency • Curiosity • Judgment
              </text>
            </g>

            {/* Bottom Left: AI Agent Flywheel */}
            <g
              onClick={() => setSelected('agent')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect AI Agent Improvement Flywheel"
            >
              <rect
                x="14"
                y="214"
                width="196"
                height="72"
                rx="12"
                fill={selected === 'agent' ? '#0F766E' : 'var(--bg-surface)'}
                stroke="#0F766E"
                strokeWidth={selected === 'agent' ? '3' : '1.8'}
              />
              <text
                x="112"
                y="244"
                textAnchor="middle"
                fill={selected === 'agent' ? '#ffffff' : 'var(--ink-primary)'}
                fontSize="12.5"
                fontWeight="700"
              >
                2. AI AGENT FLYWHEEL
              </text>
              <text
                x="112"
                y="265"
                textAnchor="middle"
                fill={selected === 'agent' ? '#d7f4f0' : 'var(--ink-muted)'}
                fontSize="10"
              >
                Context • Tools • Evaluations
              </text>
            </g>

            {/* Bottom Right: Organizational Flywheel */}
            <g
              onClick={() => setSelected('org')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect Organizational Improvement Flywheel"
            >
              <rect
                x="250"
                y="214"
                width="196"
                height="72"
                rx="12"
                fill={selected === 'org' ? '#B45309' : 'var(--bg-surface)'}
                stroke="#B45309"
                strokeWidth={selected === 'org' ? '3' : '1.8'}
              />
              <text
                x="348"
                y="244"
                textAnchor="middle"
                fill={selected === 'org' ? '#ffffff' : 'var(--ink-primary)'}
                fontSize="12.5"
                fontWeight="700"
              >
                3. ORG IMPROVEMENT
              </text>
              <text
                x="348"
                y="265"
                textAnchor="middle"
                fill={selected === 'org' ? '#fef3c7' : 'var(--ink-muted)'}
                fontSize="10"
              >
                Workflows • Memory • Cadence
              </text>
            </g>
          </svg>
        </div>

        {/* Selected Flywheel Detail Panel */}
        <div>
          <div className="btn-row" style={{ marginBottom: '0.9rem' }}>
            <button
              type="button"
              className={`btn btn-sm ${selected === 'human' ? 'btn-navy' : 'btn-secondary'}`}
              onClick={() => setSelected('human')}
            >
              <User size={14} /> Human
            </button>
            <button
              type="button"
              className={`btn btn-sm ${selected === 'agent' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelected('agent')}
            >
              <Bot size={14} /> AI Agents
            </button>
            <button
              type="button"
              className={`btn btn-sm ${selected === 'org' ? 'btn-navy' : 'btn-secondary'}`}
              onClick={() => setSelected('org')}
            >
              <Building2 size={14} /> Organization
            </button>
          </div>

          <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{info.title}</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--accent-teal)', fontWeight: 600, marginBottom: '0.75rem' }}>
            {info.subtitle}
          </p>

          <ul style={{ paddingLeft: '1.15rem', margin: '0 0 1rem', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
            {info.capabilities.map((cap, idx) => (
              <li key={idx} style={{ marginBottom: '0.35rem' }}>
                {cap}
              </li>
            ))}
          </ul>

          <div className="callout" style={{ marginBottom: 0 }}>
            <div className="callout-title">
              Latest Logged Improvement ({activeWorkspace.meta.isDemo ? 'Fictional FlowPilot' : 'Your Workspace'})
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.86rem' }}>
              {latest
                ? selected === 'human'
                  ? latest.humanImprovement
                  : selected === 'agent'
                    ? latest.agentImprovement
                    : latest.orgImprovement
                : info.weeklyPrompt}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
