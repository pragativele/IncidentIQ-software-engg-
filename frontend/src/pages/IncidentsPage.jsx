import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Inbox, PlusCircle, SearchX } from 'lucide-react'
import Layout from '../components/Layout'
import FilterBar from '../components/FilterBar'
import StatusBadge from '../components/StatusBadge'
import SeverityBadge from '../components/SeverityBadge'
import Spinner from '../components/Spinner'
import EmptyState from '../components/EmptyState'
import Alert from '../components/Alert'
import api from '../api/incidentApi'

const defaultFilters = { severity: null, status: null, search: '', assignedEngineer: '' }

const IncidentsPage = () => {
  const navigate = useNavigate()
  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState(defaultFilters)

  // Reload the list whenever a filter changes
  useEffect(() => {
    const loadIncidents = async () => {
      const params = new URLSearchParams()
      if (filters.severity) params.append('severity', filters.severity)
      if (filters.status) params.append('status', filters.status)
      if (filters.search) params.append('search', filters.search)
      if (filters.assignedEngineer) params.append('assignedEngineer', filters.assignedEngineer)

      try {
        const res = await api.get(`/incidents?${params.toString()}`)
        setIncidents(res.data.data)
        setError(null)
      } catch (err) {
        setError(err.response?.data?.error?.message || err.message)
      } finally {
        setLoading(false)
      }
    }
    loadIncidents()
  }, [filters])

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value || null }))
  }

  const resetFilters = () => setFilters(defaultFilters)

  const hasActiveFilters = Object.values(filters).some(Boolean)

  if (loading) {
    return (
      <Layout>
        <Spinner label="Loading incidents…" />
      </Layout>
    )
  }

  return (
    <Layout>
      <section className="page-header">
        <div>
          <h1 className="page-title">All incidents</h1>
          <p className="page-subtitle">
            {incidents.length} {incidents.length === 1 ? 'incident' : 'incidents'} shown
            {hasActiveFilters ? ' with the current filters' : ''}
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/incidents/new')}>
          <PlusCircle size={16} />
          New incident
        </button>
      </section>

      <div className="card">
        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {error ? (
          <div className="card-body">
            <Alert variant="error">Could not load incidents: {error}</Alert>
          </div>
        ) : incidents.length === 0 ? (
          hasActiveFilters ? (
            <EmptyState
              icon={SearchX}
              title="No incidents match these filters"
              description="Try a different search term, or clear the filters to see everything."
              action={
                <button className="btn btn-secondary btn-sm" onClick={resetFilters}>Clear filters</button>
              }
            />
          ) : (
            <EmptyState
              icon={Inbox}
              title="No incidents yet"
              description="When something breaks, report it here so the team can track it to resolution."
              action={
                <button className="btn btn-primary btn-sm" onClick={() => navigate('/incidents/new')}>
                  <PlusCircle size={16} />
                  Report incident
                </button>
              }
            />
          )
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th className="hide-sm">Service</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th className="hide-sm">Engineer</th>
                  <th className="hide-sm">Updated</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map(incident => (
                  <tr
                    key={incident._id}
                    className="is-clickable"
                    onClick={() => navigate(`/incidents/${incident._id}`)}
                  >
                    <td className="cell-title">{incident.title}</td>
                    <td className="cell-muted hide-sm">{incident.affectedService}</td>
                    <td><SeverityBadge severity={incident.severity} /></td>
                    <td><StatusBadge status={incident.status} /></td>
                    <td className="cell-muted hide-sm">{incident.assignedEngineer || 'Unassigned'}</td>
                    <td className="cell-muted hide-sm">{new Date(incident.updatedAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default IncidentsPage
