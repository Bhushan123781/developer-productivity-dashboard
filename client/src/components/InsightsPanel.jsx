function getBadgeStyle(text) {
  if (text.startsWith('🚨')) return {
    bg: 'var(--red-light)', color: '#A32D2D',
    border: 'rgba(226,75,74,0.2)', dot: 'var(--red)',
  }
  if (text.startsWith('⚠️')) return {
    bg: 'var(--amber-light)', color: '#854F0B',
    border: 'rgba(186,117,23,0.2)', dot: 'var(--amber)',
  }
  if (text.startsWith('✅')) return {
    bg: 'var(--teal-light)', color: '#0F6E56',
    border: 'rgba(29,158,117,0.2)', dot: 'var(--teal)',
  }
  return {
    bg: 'var(--surface-2)', color: 'var(--text-secondary)',
    border: 'var(--border)', dot: 'var(--text-muted)',
  }
}

function Insight({ text }) {
  const s = getBadgeStyle(text)
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 10,
      padding: '10px 14px',
      background: s.bg,
      border: `1px solid ${s.border}`,
      borderRadius: 8,
      fontSize: 13,
      color: s.color,
      lineHeight: 1.5,
    }}>
      <span style={{
        width: 6, height: 6,
        background: s.dot,
        borderRadius: '50%',
        flexShrink: 0,
        marginTop: 5,
      }} />
      {text}
    </div>
  )
}

export default function InsightsPanel({ insights, recommendations }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      {/* Insights */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <div style={{
            width: 28, height: 28, background: 'var(--purple-light)',
            borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>AI Insights</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{insights.length} signal{insights.length !== 1 ? 's' : ''} detected</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {insights.map((ins, i) => <Insight key={i} text={ins} />)}
        </div>
      </div>

      {/* Recommendations */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <div style={{
            width: 28, height: 28, background: 'var(--amber-light)',
            borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Recommendations</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{recommendations.length} action{recommendations.length !== 1 ? 's' : ''} suggested</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {recommendations.map((r, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span style={{
                width: 20, height: 20, flexShrink: 0,
                background: 'var(--amber-light)',
                color: 'var(--amber)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 700, marginTop: 1,
              }}>
                {i + 1}
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
