import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Pencil, ArrowRight } from 'lucide-react'
import Layout from '../components/Layout'
import StatusBadge from '../components/StatusBadge'
import SeverityBadge from '../components/SeverityBadge'
import Spinner from '../components/Spinner'
import Alert from '../components/Alert'
import IncidentActions from '../components/IncidentActions'
import api from '../api/incidentApi'

const IncidentDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [incident, setIncident] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadIncident = async () => {
      try {
        const res = await api.get(`/incidents/${id}`)
        setIncident(res.data.data)
      } catch (err) {
        if (err.response?.status === 404) {
          navigate('/incidents')
          return
        }
        setError(err.response?.data?.error?.message || err.message)
      } finally {
        setLoading(false)
      }
    }
    loadIncident()
  }, [id, navigate])

  const formatDate = (dateStr) => new Date(dateStr).toLocaleString()

  const handleStatusChange = async (newStatus) => {
    try {
      await api.patch(`/incidents/${id}/status`, { status: newStatus })
      // Refresh the incident data after status change
      const res = await api.get(`/incidents/${id}`)
      setIncident(res.data.data)
    } catch (error) {
      alert('Failed to change status: ' + (error.response?.data?.error?.message || error.message))
    }
  }

  if (loading) {
    return (
      <Layout>
        <Spinner label="Loading incident…" />
      </Layout>
    )
  }

  if (error) {
    return (
      <Layout>
        <Alert variant="error">Could not load this incident: {error}</Alert>
      </Layout>
    )
  }

  if (!incident) {
    return (
      <Layout>
        <Alert variant="warning">Incident not found.</Alert>
      </Layout>
    )
  }

  const isActive = incident.status === 'Open' || incident.status === 'Investigating'
  const primaryAction = isActive
    ? {
        target: incident.status === 'Open' ? 'Investigating' : 'Resolved',
        label: incident.status === 'Open' ? 'Start investigating' : 'Mark as resolved',
        className: 'btn btn-primary btn-block'
      }
    : {
        target: incident.status === 'Resolved' ? 'Closed' : 'Resolved',
        label: incident.status === 'Resolved' ? 'Close incident' : 'Mark as resolved',
        className: 'btn btn-success btn-block'
      }

  const history = incident.statusHistory || []

  return (
    <Layout>
      <section className="page-header">
        <div>
          <div className="muted" style={{ fontSize: '0.85rem' }}>
            <Link to="/incidents">All incidents</Link> / {incident.affectedService}
          </div>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>{incident.title}</h1>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
            <StatusBadge status={incident.status} />
            <SeverityBadge severity={incident.severity} />
          </div>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate(`/incidents/${id}/edit`)}>
          <Pencil size={16} />
          Edit incident
        </button>
      </section>

      <div className="grid-main">
        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Overview</h2>
            </div>
            <div className="card-body stack" style={{ gap: '1.25rem' }}>
              <div>
                <h3 className="field-label">Description</h3>
                <div className="text-block">{incident.description}</div>
              </div>
              {incident.errorMessage && (
                <div>
                  <h3 className="field-label">Error message or logs</h3>
                  <pre className="code-block">{incident.errorMessage}</pre>
                </div>
              )}
            </div>
          </section>

          <IncidentActions incident={incident} onUpdated={setIncident} />
        </div>

        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Details</h2>
            </div>
            <div className="card-body">
              <dl className="detail-list">
                <div className="detail-item">
                  <dt>Affected service</dt>
                  <dd>{incident.affectedService}</dd>
                </div>
                <div className="detail-item">
                  <dt>Assigned engineer</dt>
                  <dd>{incident.assignedEngineer || 'Unassigned'}</dd>
                </div>
                <div className="detail-item">
                  <dt>Repository</dt>
                  <dd>
                    <a href={incident.repositoryUrl} target="_blank" rel="noopener noreferrer">{incident.repositoryUrl}</a>
                  </dd>
                </div>
                <div className="detail-item">
                  <dt>Related commit</dt>
                  <dd>
                    <a href={incident.commitUrl} target="_blank" rel="noopener noreferrer">{incident.commitUrl}</a>
                  </dd>
                </div>
                <div className="detail-item">
                  <dt>Created</dt>
                  <dd>{formatDate(incident.createdAt)}</dd>
                </div>
                <div className="detail-item">
                  <dt>Last updated</dt>
                  <dd>{formatDate(incident.updatedAt)}</dd>
                </div>
              </dl>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Status</h2>
            </div>
            <div className="card-body">
              <p className="muted" style={{ marginBottom: '0.75rem', fontSize: '0.85rem' }}>Current status</p>
              <div style={{ marginBottom: '1rem' }}>
                <StatusBadge status={incident.status} />
              </div>
              <button className={primaryAction.className} onClick={() => handleStatusChange(primaryAction.target)}>
                {primaryAction.label}
                <ArrowRight size={16} />
              </button>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Status history</h2>
            </div>
            <div className="card-body">
              {history.length === 0 ? (
                <p className="muted">No status changes yet.</p>
              ) : (
                <div className="timeline">
                  {[...history].reverse().map((entry, index) => (
                    <div className="timeline-item" key={index}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <StatusBadge status={entry.previousStatus} />
                        <span className="muted">to</span>
                        <StatusBadge status={entry.newStatus} />
                      </div>
                      <div className="timeline-meta">{formatDate(entry.updatedAt)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  )
}

export default IncidentDetailPage
