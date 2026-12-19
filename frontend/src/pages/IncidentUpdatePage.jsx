import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Save } from 'lucide-react'
import Layout from '../components/Layout'
import FormField from '../components/FormField'
import Spinner from '../components/Spinner'
import Alert from '../components/Alert'
import api from '../api/incidentApi'
import { SEVERITY_ENUM } from '../constants'

const severityOptions = SEVERITY_ENUM.map(s => ({ value: s, label: s }))

const IncidentUpdatePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    affectedService: '',
    severity: 'Low',
    repositoryUrl: '',
    commitUrl: '',
    assignedEngineer: '',
    errorMessage: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Load the current values so the form starts filled in
  useEffect(() => {
    const loadIncident = async () => {
      try {
        const res = await api.get(`/incidents/${id}`)
        const incident = res.data.data
        setForm({
          title: incident.title || '',
          description: incident.description || '',
          affectedService: incident.affectedService || '',
          severity: incident.severity || 'Low',
          repositoryUrl: incident.repositoryUrl || '',
          commitUrl: incident.commitUrl || '',
          assignedEngineer: incident.assignedEngineer || '',
          errorMessage: incident.errorMessage || ''
        })
      } catch (error) {
        setLoadError(error.response?.data?.error?.message || error.message)
      } finally {
        setLoading(false)
      }
    }
    loadIncident()
  }, [id])

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!form.title.trim()) newErrors.title = 'Title is required'
    if (!form.description.trim()) newErrors.description = 'Description is required'
    if (!form.affectedService.trim()) newErrors.affectedService = 'Affected service is required'
    if (!form.repositoryUrl.trim()) newErrors.repositoryUrl = 'Repository URL is required'
    if (!form.commitUrl.trim()) newErrors.commitUrl = 'Commit URL is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    try {
      await api.put(`/incidents/${id}`, form)
      navigate(`/incidents/${id}`)
    } catch (error) {
      alert('Error updating incident: ' + (error.response?.data?.error?.message || error.message))
    } finally {
      setSubmitting(false)
    }
  }

  const fieldProps = (name) => ({
    name,
    value: form[name],
    onChange: (e) => updateField(name, e.target.value),
    error: errors[name]
  })

  if (loading) {
    return (
      <Layout>
        <Spinner label="Loading incident…" />
      </Layout>
    )
  }

  if (loadError) {
    return (
      <Layout>
        <Alert variant="error">Could not load this incident: {loadError}</Alert>
      </Layout>
    )
  }

  return (
    <Layout>
      <section className="page-header">
        <div>
          <h1 className="page-title">Edit incident</h1>
          <p className="page-subtitle">Update the details. Status changes are made from the incident page.</p>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="card" noValidate>
        <div className="card-header">
          <h2 className="card-title">Incident details</h2>
          <span className="muted" style={{ fontSize: '0.8rem' }}>Fields marked * are required</span>
        </div>

        <div className="card-body">
          <div className="form-grid">
            <FormField label="Title" required span2 {...fieldProps('title')} />
            <FormField label="Description" as="textarea" required span2 {...fieldProps('description')} />
            <FormField label="Affected service" required {...fieldProps('affectedService')} />
            <FormField label="Severity" as="select" options={severityOptions} {...fieldProps('severity')} />
            <FormField label="Repository URL" required type="url" {...fieldProps('repositoryUrl')} />
            <FormField label="Related commit URL" required type="url" {...fieldProps('commitUrl')} />
            <FormField label="Assigned engineer" {...fieldProps('assignedEngineer')} />
            <FormField label="Error message or logs" as="textarea" span2 {...fieldProps('errorMessage')} />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate(`/incidents/${id}`)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Save size={16} />
              {submitting ? 'Saving…' : 'Update incident'}
            </button>
          </div>
        </div>
      </form>
    </Layout>
  )
}

export default IncidentUpdatePage
