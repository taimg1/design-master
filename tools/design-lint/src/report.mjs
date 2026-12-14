// Markdown rendering of a lint report, for PR job summaries and the Critic.
const fmt = e => {
  const val = e.kind ? `${e.kind} \`${e.value}\`${e.count > 1 ? ` ×${e.count}` : ''}` : e.value ? `\`${String(e.value).slice(0, 140)}\`` : '';
  const where = e.examples?.length ? ` — ${e.examples.map(x => `\`${x}\``).join(', ')}` : '';
  return `- **${e.check}** ${val}${where}${e.hint ? ` _(${e.hint})_` : ''}`;
};

export function toMarkdown(report) {
  const out = [];
  const { errors, warnings } = report.summary;
  out.push(`## design-lint: ${errors ? `❌ ${errors} error(s)` : '✅ no errors'}${warnings ? `, ${warnings} warning(s)` : ''}`);
  out.push('', `Target \`${report.target}\` · tokens \`${report.tokens}\`${report.catalog ? ` · catalog \`${report.catalog}\`` : ''}`);
  for (const vp of report.viewports) {
    out.push('', `### ${vp.name} (${vp.width}×${vp.height})`, '', '| # | section | errors | warnings |', '|---|---|---|---|');
    for (const s of vp.sections) out.push(`| ${s.index + 1} | \`${s.type || '—'}\` | ${s.errors.length || '·'} | ${s.warnings.length || '·'} |`);
    if (vp.pageLevel.length) { out.push('', '**Page level**', ...vp.pageLevel.map(fmt)); }
    if (vp.pageErrors.length) { out.push('', '**Script errors on the page**', ...vp.pageErrors.map(e => `- \`${e.slice(0, 200)}\``)); }
    for (const s of vp.sections.filter(s => s.errors.length || s.warnings.length)) {
      out.push('', `**${s.index + 1}. \`${s.type}\`**${s.screenshot ? ` · screenshot \`${s.screenshot}\`` : ''}`, ...s.errors.map(fmt), ...s.warnings.map(w => fmt(w).replace('- **', '- ⚠️ **')));
    }
  }
  return out.join('\n') + '\n';
}
