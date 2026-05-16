import { useState } from 'react'
import FileUpload from '../components/FileUpload'
import MetricCards from '../components/MetricCards'
import TrendCharts from '../components/TrendCharts'
import InsightsPanel from '../components/InsightsPanel'
import TeamBreakdown from '../components/TeamBreakdown'
import { uploadWorkbook } from '../services/api'

const TABS = [
  { id: 'overview',     label: 'Overview',    icon: '◈' },
  { id: 'trends',       label: 'Trends',      icon: '↗' },
  { id: 'team',         label: 'Team',        icon: '⊙' },
]

function SummaryPill({ icon, label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      padding: '5px 12px',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 999,
      fontSize: 12,
      color: 'var(--text-secondary)',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <span style={{ fontSize: 13 }}>{icon}</span>
      {label}
    </div>
  )
}

export default function Dashboard({ onDataLoaded }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [tab, setTab] = useState('overview')

  const handleUpload = async (file) => {
    setLoading(true)
    setError(null)
    try {
      const result = await uploadWorkbook(file)
      setData(result)
      setTab('overview')
      onDataLoaded?.()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const { overall, developers, trends, summary } = data || {}

  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: 960, margin: '0 auto' }}>

      {/* Page heading */}
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: 6 }}>
          Developer Productivity Dashboard
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Upload an engineering workbook to surface lead times, cycle times, bug rates, and actionable improvements across your team.
        </p>
      </div>

      {/* Upload */}
      <div style={{ marginBottom: '1.5rem' }}>
        <FileUpload onUpload={handleUpload} loading={loading} />
      </div>

      {/* Error */}
      {error && (
        <div style={{
          marginBottom: '1.5rem',
          padding: '12px 16px',
          background: 'var(--red-light)',
          border: '1px solid rgba(226,75,74,0.25)',
          borderRadius: 'var(--radius)',
          fontSize: 13,
          color: '#A32D2D',
          display: 'flex', gap: 8, alignItems: 'center',
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Data loaded */}
      {data && (
        <div className="animate-fade-in">
          {/* Summary pills */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            <SummaryPill icon="👥" label={`${summary.totalDevelopers} developers`} />
            <SummaryPill icon="🎫" label={`${summary.totalIssues} issues`} />
            <SummaryPill icon="🔀" label={`${summary.totalPRs} pull requests`} />
            <SummaryPill icon="🚀" label={`${summary.totalDeployments} deployments`} />
            <SummaryPill icon="🐛" label={`${summary.totalBugs} bugs`} />
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: '1.5rem' }}>
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '10px 16px',
                  fontSize: 13, fontWeight: tab === t.id ? 600 : 400,
                  color: tab === t.id ? 'var(--purple)' : 'var(--text-secondary)',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: `2px solid ${tab === t.id ? 'var(--purple)' : 'transparent'}`,
                  cursor: 'pointer',
                  marginBottom: -1,
                  transition: 'color 0.15s',
                }}
              >
                <span style={{ fontSize: 15 }}>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab: Overview */}
          {tab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <MetricCards metrics={overall.metrics} />
              <InsightsPanel insights={overall.insights} recommendations={overall.recommendations} />
            </div>
          )}

          {/* Tab: Trends */}
          {tab === 'trends' && (
            <TrendCharts trends={trends} />
          )}

          {/* Tab: Team */}
          {tab === 'team' && (
            <TeamBreakdown developers={developers} />
          )}
        </div>
      )}

      {/* Empty state */}
      {!data && !loading && !error && (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: 13 }}>
          Upload a workbook above to get started
        </div>
      )}
    </div>
  )
}
