import { useState } from 'react'

function Avatar({ name, color }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div style={{
      width: 36, height: 36, borderRadius: '50%',
      background: color + '22', color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 12, fontWeight: 600, flexShrink: 0,
    }}>
      {initials}
    </div>
  )
}

function MiniMetric({ label, value, unit, color }) {
  return (
    <div style={{
      background: 'var(--surface-2)', borderRadius: 8,
      padding: '10px 12px', textAlign: 'center',
    }}>
      <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: color || 'var(--text-primary)', letterSpacing: '-0.02em' }}>
        {value}<span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-muted)' }}>{unit}</span>
      </div>
    </div>
  )
}

const AVATAR_COLORS = ['var(--purple)', 'var(--teal)', 'var(--blue)', 'var(--coral)', 'var(--amber)']

function DevCard({ dev, idx }) {
  const [expanded, setExpanded] = useState(false)
  const { developer, team, metrics, insights, recommendations } = dev
  const color = AVATAR_COLORS[idx % AVATAR_COLORS.length]
  const bugColor = metrics.bugRate > 20 ? 'var(--red)' : metrics.bugRate > 10 ? 'var(--amber)' : 'var(--teal)'

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)',
      transition: 'box-shadow 0.15s',
    }}>
      {/* Header row */}
      <div
        onClick={() => setExpanded(e => !e)}
        style={{
          padding: '14px 16px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          cursor: 'pointer',
          background: expanded ? 'var(--surface-2)' : 'transparent',
          transition: 'background 0.15s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name={developer} color={color} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{developer}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{team}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Bug Rate</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: bugColor }}>{metrics.bugRate.toFixed(1)}%</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>PRs</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{metrics.prThroughput}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Lead Time</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{metrics.leadTime.toFixed(1)}d</div>
          </div>
          <svg
            width="16" height="16"
            viewBox="0 0 24 24" fill="none"
            stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}
          >
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div
          style={{
            borderTop: '1px solid var(--border)',
            padding: '16px',
            animation: 'slideDown 0.2s ease forwards',
          }}
        >
          {/* Mini metrics grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginBottom: 16 }}>
            <MiniMetric label="Lead Time" value={metrics.leadTime.toFixed(1)} unit="d"
              color={metrics.leadTime > 7 ? 'var(--red)' : 'var(--teal)'} />
            <MiniMetric label="Cycle Time" value={metrics.cycleTime.toFixed(1)} unit="d"
              color={metrics.cycleTime > 5 ? 'var(--amber)' : 'var(--teal)'} />
            <MiniMetric label="Bug Rate" value={metrics.bugRate.toFixed(1)} unit="%" color={bugColor} />
            <MiniMetric label="Deployments" value={metrics.deploymentFrequency} unit="" color="var(--purple)" />
            <MiniMetric label="PRs Merged" value={metrics.prThroughput} unit="" color="var(--blue)" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {/* Insights */}
            {insights.length > 0 && (
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                  Signals
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {insights.slice(0, 3).map((ins, i) => {
                    const isCrit = ins.startsWith('🚨')
                    const isWarn = ins.startsWith('⚠️')
                    const isGood = ins.startsWith('✅')
                    return (
                      <div key={i} style={{
                        fontSize: 12, lineHeight: 1.5,
                        padding: '7px 10px',
                        borderRadius: 6,
                        background: isCrit ? 'var(--red-light)' : isWarn ? 'var(--amber-light)' : isGood ? 'var(--teal-light)' : 'var(--surface-2)',
                        color: isCrit ? '#A32D2D' : isWarn ? '#854F0B' : isGood ? '#0F6E56' : 'var(--text-secondary)',
                        border: `1px solid ${isCrit ? 'rgba(226,75,74,0.2)' : isWarn ? 'rgba(186,117,23,0.2)' : isGood ? 'rgba(29,158,117,0.2)' : 'var(--border)'}`,
                      }}>
                        {ins}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                  Actions
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {recommendations.slice(0, 3).map((r, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <svg width="12" height="12" style={{ flexShrink: 0, marginTop: 3 }} viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"/>
                      </svg>
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function TeamBreakdown({ developers }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          {developers.length} developers · sorted by bug rate
        </div>
      </div>
      {developers.map((dev, i) => (
        <DevCard key={dev.developerID} dev={dev} idx={i} />
      ))}
    </div>
  )
}
