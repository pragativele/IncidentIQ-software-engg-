import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlusCircle } from 'lucide-react'
import Layout from '../components/Layout'
import FormField from '../components/FormField'
import api from '../api/incidentApi'
import { SEVERITY_ENUM } from '../constants'

const severityOptions = SEVERITY_ENUM.map(s => ({ value: s, label: s }))

const IncidentCreatePage = () => {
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
  const [submitting, setSubmitting] = useState(false)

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
      await api.post('/incidents', form)
      navigate('/incidents')
    } catch (error) {
      alert('Error creating incident: ' + (error.response?.data?.error?.message || error.message))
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

  return (
    <Layout>
      <section className="page-header">
        <div>
          <h1 className="page-title">Report an incident</h1>
          <p className="page-subtitle">Capture what happened so the team can investigate and resolve it.</p>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="card" noValidate>
        <div className="card-header">
          <h2 className="card-title">Incident details</h2>
          <span className="muted" style={{ fontSize: '0.8rem' }}>Fields marked * are required</span>
        </div>

        <div className="card-body">
          <div className="form-grid">
            <FormField label="Title" required span2 placeholder="Short summary, e.g. Checkout API returns 500" {...fieldProps('title')} />
            <FormField label="Description" as="textarea" required span2 placeholder="What is happening, who is affected, and since when?" {...fieldProps('description')} />
            <FormField label="Affected service" required placeholder="e.g. payments-api" {...fieldProps('affectedService')} />
            <FormField label="Severity" as="select" options={severityOptions} {...fieldProps('severity')} />
            <FormField label="Repository URL" required type="url" placeholder="https://github.com/org/repo" {...fieldProps('repositoryUrl')} />
            <FormField label="Related commit URL" required type="url" placeholder="https://github.com/org/repo/commit/…" {...fieldProps('commitUrl')} />
            <FormField label="Assigned engineer" placeholder="Name or username" hint="Leave blank if nobody has picked it up yet." {...fieldProps('assignedEngineer')} />
            <FormField label="Error message or logs" as="textarea" span2 placeholder="Paste the stack trace or log lines here" {...fieldProps('errorMessage')} />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/incidents')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <PlusCircle size={16} />
              {submitting ? 'Creating…' : 'Create incident'}
            </button>
          </div>
        </div>
      </form>
    </Layout>
  )
}

export default IncidentCreatePage
