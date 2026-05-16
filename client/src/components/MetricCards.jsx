function MetricCard({ label, value, unit, color, bgColor, icon, sublabel, trend }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      boxShadow: 'var(--shadow-sm)',
      animation: 'fadeIn 0.35s ease forwards',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {label}
        </span>
        <div style={{
          width: 34, height: 34,
          background: bgColor,
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          {icon}
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{ fontSize: 30, fontWeight: 700, color, letterSpacing: '-0.02em', lineHeight: 1 }}>
            {value ?? '—'}
          </span>
          {unit && (
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>
              {unit}
            </span>
          )}
        </div>
        {sublabel && (
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  )
}

function getLeadTimeColor(v) {
  if (v > 14) return { color: 'var(--red)', bg: 'var(--red-light)' }
  if (v > 7)  return { color: 'var(--amber)', bg: 'var(--amber-light)' }
  return { color: 'var(--teal)', bg: 'var(--teal-light)' }
}
function getCycleTimeColor(v) {
  if (v > 10) return { color: 'var(--red)', bg: 'var(--red-light)' }
  if (v > 5)  return { color: 'var(--amber)', bg: 'var(--amber-light)' }
  return { color: 'var(--teal)', bg: 'var(--teal-light)' }
}
function getBugRateColor(v) {
  if (v > 20) return { color: 'var(--red)', bg: 'var(--red-light)' }
  if (v > 10) return { color: 'var(--amber)', bg: 'var(--amber-light)' }
  return { color: 'var(--teal)', bg: 'var(--teal-light)' }
}

const icons = {
  clock: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  refresh: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>
    </svg>
  ),
  bug: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="6" width="8" height="14" rx="4"/><path d="m19 7-3 2"/><path d="m5 7 3 2"/>
      <path d="m19 19-3-2"/><path d="m5 19 3-2"/><path d="M20 13h-4"/><path d="M4 13h4"/><path d="m10 4 1 2h2l1-2"/>
    </svg>
  ),
  rocket: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  ),
  git: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/>
      <line x1="6" y1="9" x2="6" y2="21"/>
    </svg>
  ),
}

export default function MetricCards({ metrics }) {
  const lt = getLeadTimeColor(metrics.leadTime)
  const ct = getCycleTimeColor(metrics.cycleTime)
  const br = getBugRateColor(metrics.bugRate)

  const cards = [
    {
      label: 'Lead Time',
      value: metrics.leadTime.toFixed(1),
      unit: 'days',
      color: lt.color, bgColor: lt.bg,
      icon: icons.clock(lt.color),
      sublabel: 'PR open → production deploy',
    },
    {
      label: 'Cycle Time',
      value: metrics.cycleTime.toFixed(1),
      unit: 'days',
      color: ct.color, bgColor: ct.bg,
      icon: icons.refresh(ct.color),
      sublabel: 'Issue start → done',
    },
    {
      label: 'Bug Rate',
      value: metrics.bugRate.toFixed(1),
      unit: '%',
      color: br.color, bgColor: br.bg,
      icon: icons.bug(br.color),
      sublabel: 'Production bugs / issues',
    },
    {
      label: 'Deployments',
      value: metrics.deploymentFrequency,
      unit: '',
      color: 'var(--purple)', bgColor: 'var(--purple-light)',
      icon: icons.rocket('var(--purple)'),
      sublabel: 'Successful deployments',
    },
    {
      label: 'PR Throughput',
      value: metrics.prThroughput,
      unit: '',
      color: 'var(--blue)', bgColor: 'var(--blue-light)',
      icon: icons.git('var(--blue)'),
      sublabel: 'Merged pull requests',
    },
  ]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      gap: 12,
    }}>
      {cards.map(c => <MetricCard key={c.label} {...c} />)}
    </div>
  )
}
