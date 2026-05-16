import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'

const tooltipStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '8px 12px',
  fontSize: 12,
  color: 'var(--text-primary)',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
}

function ChartCard({ title, subtitle, color, children, empty }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.25rem',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{subtitle}</div>
      </div>
      {empty ? (
        <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
          Not enough data for this period
        </div>
      ) : children}
    </div>
  )
}

export default function TrendCharts({ trends }) {
  const hasLeadTime   = trends.leadTime?.length > 1
  const hasCycleTime  = trends.cycleTime?.length > 1
  const hasDeployments = trends.deployments?.length > 1

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <ChartCard
        title="Lead Time Trend"
        subtitle="Average days from PR opened to production deployment"
        color="var(--purple)"
        empty={!hasLeadTime}
      >
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={trends.leadTime} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
            <defs>
              <linearGradient id="ltGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#7F77DD" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#7F77DD" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v.toFixed(1)} days`, 'Lead Time']} />
            <Area
              type="monotone" dataKey="value"
              stroke="#7F77DD" strokeWidth={2}
              fill="url(#ltGrad)"
              dot={{ r: 3, fill: '#7F77DD', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#7F77DD' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <ChartCard
          title="Cycle Time Trend"
          subtitle="Avg days from issue start to done"
          empty={!hasCycleTime}
        >
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={trends.cycleTime} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
              <defs>
                <linearGradient id="ctGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#1D9E75" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#1D9E75" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v.toFixed(1)} days`, 'Cycle Time']} />
              <Area type="monotone" dataKey="value" stroke="#1D9E75" strokeWidth={2} fill="url(#ctGrad)"
                dot={{ r: 3, fill: '#1D9E75', strokeWidth: 0 }} activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Deployment Frequency"
          subtitle="Successful deployments per month"
          empty={!hasDeployments}
        >
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={trends.deployments} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [v, 'Deployments']} />
              <Bar dataKey="value" fill="#378ADD" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}
