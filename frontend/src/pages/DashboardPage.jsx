import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity, ArrowRight, CheckCircle2, CircleDot, Inbox, PlusCircle, Search, ShieldAlert } from 'lucide-react'
import Layout from '../components/Layout'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import SeverityBadge from '../components/SeverityBadge'
import Spinner from '../components/Spinner'
import EmptyState from '../components/EmptyState'
import Alert from '../components/Alert'
import api from '../api/incidentApi'
import { SEVERITY_ENUM, STATUS_ENUM } from '../constants'

const emptyStats = {
  total: 0,
  open: 0,
  investigating: 0,
  resolved: 0,
  closed: 0,
  critical: 0,
  high: 0,
  medium: 0,
  low: 0
}

const severityColors = {
  Low: 'var(--color-success)',
  Medium: 'var(--color-warning)',
  High: 'var(--color-orange)',
  Critical: 'var(--color-danger)'
}

const statusColors = {
  Open: 'var(--color-primary)',
  Investigating: 'var(--color-violet)',
  Resolved: 'var(--color-success)',
  Closed: 'var(--color-gray-400)'
}

// Horizontal bars: one row per label, width shows its share of the total
const BarChart = ({ rows, total, colors }) => (
  <div className="bar-list">
    {rows.map(row => {
      const percent = total ? Math.round((row.count / total) * 100) : 0
      return (
        <div className="bar-row" key={row.label}>
          <span className="bar-label">{row.label}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${percent}%`, background: colors[row.label] }} />
          </div>
          <span className="bar-count">{row.count}</span>
        </div>
      )
    })}
  </div>
)

const DashboardPage = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState(emptyStats)
  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [severityFilter, setSeverityFilter] = useState('')

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsRes, listRes] = await Promise.all([
          api.get('/incidents/stats'),
          api.get('/incidents')
        ])
        setStats(statsRes.data.data)
        setIncidents(listRes.data.data)
      } catch (err) {
        setError(err.response?.data?.error?.message || err.message)
      } finally {
        setLoading(false)
      }
    }
    loadDashboard()
  }, [])

  const recentIncidents = useMemo(() => {
    const search = query.trim().toLowerCase()
    return incidents
      .filter(incident => !severityFilter || incident.severity === severityFilter)
      .filter(incident => {
        if (!search) return true
        return (
          incident.title.toLowerCase().includes(search) ||
          incident.affectedService.toLowerCase().includes(search)
        )
      })
      .slice(0, 8)
  }, [incidents, query, severityFilter])

  const percentOfTotal = (count) => (stats.total ? `${Math.round((count / stats.total) * 100)}% of total` : 'No incidents yet')

  if (loading) {
    return (
      <Layout>
        <Spinner label="Loading dashboard…" />
      </Layout>
    )
  }

  if (error) {
    return (
      <Layout>
        <Alert variant="error">Could not load the dashboard: {error}</Alert>
      </Layout>
    )
  }

  const severityRows = SEVERITY_ENUM.map(level => ({ label: level, count: stats[level.toLowerCase()] || 0 }))
  const statusRows = STATUS_ENUM.map(status => ({ label: status, count: stats[status.toLowerCase()] || 0 }))
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <Layout>
      <section className="page-header">
        <div>
          <h1 className="page-title">Welcome back</h1>
          <p className="page-subtitle">{today}. Here is where your incidents stand right now.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/incidents/new')}>
          <PlusCircle size={16} />
          Report incident
        </button>
      </section>

      <div className="grid-stats">
        <StatCard icon={Activity} tone="blue" label="Total incidents" value={stats.total} hint="All time" />
        <StatCard icon={CircleDot} tone="amber" label="Open incidents" value={stats.open} hint={percentOfTotal(stats.open)} />
        <StatCard icon={CheckCircle2} tone="green" label="Resolved" value={stats.resolved} hint={percentOfTotal(stats.resolved)} />
        <StatCard icon={ShieldAlert} tone="red" label="Critical" value={stats.critical} hint={percentOfTotal(stats.critical)} />
      </div>

      <div className="grid-2 section">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Incidents by severity</h2>
          </div>
          <div className="card-body">
            <BarChart rows={severityRows} total={stats.total} colors={severityColors} />
          </div>
        </div>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Incidents by status</h2>
          </div>
          <div className="card-body">
            <BarChart rows={statusRows} total={stats.total} colors={statusColors} />
          </div>
        </div>
      </div>

      <section className="card section">
        <div className="card-header">
          <h2 className="card-title">Recent incidents</h2>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/incidents')}>
            View all
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              className="input"
              type="search"
              placeholder="Search by title or service"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="Search recent incidents"
            />
          </div>
          <select
            className="select"
            value={severityFilter}
            onChange={e => setSeverityFilter(e.target.value)}
            aria-label="Filter by severity"
          >
            <option value="">All severities</option>
            {SEVERITY_ENUM.map(level => <option key={level} value={level}>{level}</option>)}
          </select>
        </div>

        {recentIncidents.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title={incidents.length === 0 ? 'No incidents yet' : 'No matching incidents'}
            description={incidents.length === 0 ? 'Report your first incident to start tracking it here.' : 'Try a different search or severity filter.'}
            action={incidents.length === 0 && (
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/incidents/new')}>
                <PlusCircle size={16} />
                Report incident
              </button>
            )}
          />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th className="hide-sm">Service</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th className="hide-sm">Updated</th>
                </tr>
              </thead>
              <tbody>
                {recentIncidents.map(incident => (
                  <tr
                    key={incident._id}
                    className="is-clickable"
                    onClick={() => navigate(`/incidents/${incident._id}`)}
                  >
                    <td className="cell-title">{incident.title}</td>
                    <td className="cell-muted hide-sm">{incident.affectedService}</td>
                    <td><SeverityBadge severity={incident.severity} /></td>
                    <td><StatusBadge status={incident.status} /></td>
                    <td className="cell-muted hide-sm">{new Date(incident.updatedAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </Layout>
  )
}

export default DashboardPage
