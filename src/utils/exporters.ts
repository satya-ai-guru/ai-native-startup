import type { StartupTemplate, WorkspaceState } from '../types/startup';

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function templateToMarkdown(
  template: StartupTemplate,
  values: Record<string, string>,
  isFictional: boolean
): string {
  const lines = [
    `# ${template.title}`,
    `**Category:** ${template.category} | **Book Reference:** Chapter ${template.chapterRef}`,
    isFictional ? '> *Note: Populated with fictional FlowPilot AI example data.*' : '',
    '',
    `## Purpose`,
    template.purpose,
    '',
    `## Completed Fields`,
    ...template.fields.map(
      (f) => `### ${f.label}\n${(values[f.key] || '_Not yet filled_').trim()}\n`
    ),
    `## Quality & Validation Criteria`,
    ...template.qualityCriteria.map((c) => `- [ ] ${c}`),
    '',
    `## Suggested Next Actions`,
    ...template.nextActions.map((a) => `- ${a}`),
    '',
    `## Associated AI Agent Prompt`,
    '```text',
    template.aiPrompt,
    '```',
  ];
  return lines.filter((l) => l !== undefined).join('\n');
}

export function templateToCsv(
  template: StartupTemplate,
  values: Record<string, string>
): string {
  const escapeCsv = (s: string) => `"${(s || '').replace(/"/g, '""')}"`;
  const rows = [
    ['Template', 'Category', 'Field', 'Value'],
    ...template.fields.map((f) => [
      template.title,
      template.category,
      f.label,
      values[f.key] || '',
    ]),
  ];
  return rows.map((r) => r.map(escapeCsv).join(',')).join('\n');
}

export function exportTemplateMarkdown(
  template: StartupTemplate,
  values: Record<string, string>,
  isFictional: boolean
) {
  const md = templateToMarkdown(template, values, isFictional);
  triggerDownload(`${template.id}.md`, md, 'text/markdown;charset=utf-8');
}

export function exportTemplateCsv(
  template: StartupTemplate,
  values: Record<string, string>
) {
  const csv = templateToCsv(template, values);
  triggerDownload(`${template.id}.csv`, csv, 'text/csv;charset=utf-8');
}

export function exportTemplateJson(
  template: StartupTemplate,
  values: Record<string, string>
) {
  const payload = {
    templateId: template.id,
    title: template.title,
    category: template.category,
    chapterRef: template.chapterRef,
    exportedAt: new Date().toISOString(),
    fields: values,
  };
  triggerDownload(
    `${template.id}.json`,
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8'
  );
}

export function exportWorkspaceJson(ws: WorkspaceState) {
  const safeName = ws.startup.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'startup-workspace';
  triggerDownload(
    `${safeName}-workspace.json`,
    JSON.stringify(ws, null, 2),
    'application/json;charset=utf-8'
  );
}

export function generateWeeklyAccountabilitySummary(ws: WorkspaceState): string {
  const latestReview = ws.reviews[0];
  const paidAccounts = ws.sales.prospects.filter(
    (p) => p.stage === 'Paid' || p.stage === 'Retained'
  ).length;
  const cashCollected = ws.sales.prospects.reduce((s, p) => s + p.cashCollected, 0);
  const openRisks = ws.risks.filter((r) => r.status !== 'resolved');

  return [
    `# Weekly Founder Accountability Update — ${ws.startup.name}`,
    ws.meta.isDemo ? '*(Fictional FlowPilot AI Demonstration Workspace)*' : '',
    `Date: ${new Date().toISOString().slice(0, 10)} | Stage: ${ws.startup.stage}`,
    `Prepared for: ${ws.actions.accountabilityPartnerName || 'Accountability Partner'}`,
    '',
    `## 1. Intended vs. Actual This Week`,
    latestReview
      ? `- **Intended:** ${latestReview.intendedOutcome}\n- **Actual:** ${latestReview.actualOutcome}\n- **Key Learning:** ${latestReview.keyLearning}`
      : '- No weekly review logged yet. Record your first Friday review in Weekly Reviews.',
    '',
    `## 2. Verified Customer & Commercial Evidence`,
    `- Customer interviews logged: ${ws.discovery.interviews.length}`,
    `- Hypotheses tested: ${ws.discovery.hypotheses.filter((h) => h.status !== 'unverified').length}/${ws.discovery.hypotheses.length}`,
    `- Paid/retained accounts: ${paidAccounts} | Cash collected: $${cashCollected.toLocaleString()}`,
    `- Active experiments: ${ws.experiments.filter((e) => e.status === 'running' || e.status === 'awaiting_review').length}`,
    '',
    `## 3. Three-Flywheel Improvements`,
    latestReview
      ? `- **Human:** ${latestReview.humanImprovement}\n- **AI Agent:** ${latestReview.agentImprovement}\n- **Organization:** ${latestReview.orgImprovement}`
      : '- Log one improvement per flywheel this Friday.',
    '',
    `## 4. Top Risk / Where I Need Your Challenge`,
    openRisks.length > 0
      ? `- ${openRisks[0].title} (${openRisks[0].isHardBlocker ? 'HARD BLOCKER' : openRisks[0].severity}) — Mitigation: ${openRisks[0].mitigation}`
      : '- No open risks logged yet — ask me what assumption I might be ignoring.',
    '',
    `## 5. Next Week's Single Commitment`,
    latestReview?.nextCommitment || ws.founderProfile.firstCommitment.nextAction || 'Define Monday priority.',
  ]
    .filter(Boolean)
    .join('\n');
}

export function printDocument() {
  window.print();
}
