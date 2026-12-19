import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import api from '../api/incidentApi'

// Investigation notes, root cause, resolution and delete for one incident.
const IncidentActions = ({ incident, onUpdated }) => {
  const navigate = useNavigate()
  const [noteText, setNoteText] = useState('')
  const [rootCauseText, setRootCauseText] = useState(incident.rootCause || '')
  const [resolutionText, setResolutionText] = useState(incident.resolution || '')
  const [busy, setBusy] = useState(false)

  const notes = incident.investigationNotes || []

  // Reload the incident so the page shows the saved values
  const refresh = async () => {
    const res = await api.get(`/incidents/${incident._id}`)
    onUpdated(res.data.data)
  }

  const runAction = async (action, afterSuccess) => {
    setBusy(true)
    try {
      await action()
      if (afterSuccess) afterSuccess()
      await refresh()
    } catch (error) {
      alert('Error: ' + (error.response?.data?.error?.message || error.message))
    } finally {
      setBusy(false)
    }
  }

  const addNote = () => {
    if (!noteText.trim()) return
    runAction(
      () => api.post(`/incidents/${incident._id}/notes`, { text: noteText.trim() }),
      () => setNoteText('')
    )
  }

  const saveRootCause = () => {
    if (!rootCauseText.trim()) return
    runAction(() => api.put(`/incidents/${incident._id}/root-cause`, { rootCause: rootCauseText.trim() }))
  }

  const saveResolution = () => {
    if (!resolutionText.trim()) return
    runAction(() => api.put(`/incidents/${incident._id}/resolution`, { resolution: resolutionText.trim() }))
  }

  const deleteIncident = async () => {
    if (!window.confirm('Delete this incident? This cannot be undone.')) return
    setBusy(true)
    try {
      await api.delete(`/incidents/${incident._id}`)
      navigate('/incidents')
    } catch (error) {
      alert('Error deleting incident: ' + (error.response?.data?.error?.message || error.message))
      setBusy(false)
    }
  }

  return (
    <div className="stack">
      <section className="card">
        <div className="card-header">
          <h2 className="card-title">Investigation notes</h2>
          <span className="muted" style={{ fontSize: '0.8rem' }}>{notes.length} {notes.length === 1 ? 'note' : 'notes'}</span>
        </div>
        <div className="card-body">
          {notes.length === 0 ? (
            <p className="muted">No notes yet. Record what you have checked and found.</p>
          ) : (
            <div className="stack" style={{ gap: '0.75rem' }}>
              {[...notes].reverse().map((note, index) => (
                <div className="note-item" key={index}>
                  <div className="note-meta">{new Date(note.createdAt).toLocaleString()}</div>
                  <div className="text-block">{note.text}</div>
                </div>
              ))}
            </div>
          )}

          <div className="form-actions" style={{ justifyContent: 'stretch', marginTop: '1.25rem' }}>
            <div style={{ flex: 1 }}>
              <textarea
                className="textarea"
                rows={3}
                placeholder="Add an investigation note…"
                value={noteText}
                onChange={e => setNoteText(e.target.value)}
                aria-label="New investigation note"
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.6rem' }}>
                <button className="btn btn-primary btn-sm" onClick={addNote} disabled={busy || !noteText.trim()}>
                  Add note
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <h2 className="card-title">Root cause</h2>
        </div>
        <div className="card-body">
          <textarea
            className="textarea"
            rows={3}
            placeholder="What caused this incident?"
            value={rootCauseText}
            onChange={e => setRootCauseText(e.target.value)}
            aria-label="Root cause"
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
            <button className="btn btn-primary btn-sm" onClick={saveRootCause} disabled={busy || !rootCauseText.trim()}>
              Save root cause
            </button>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <h2 className="card-title">Resolution</h2>
        </div>
        <div className="card-body">
          <textarea
            className="textarea"
            rows={3}
            placeholder="How was it fixed?"
            value={resolutionText}
            onChange={e => setResolutionText(e.target.value)}
            aria-label="Resolution"
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
            <button className="btn btn-success btn-sm" onClick={saveResolution} disabled={busy || !resolutionText.trim()}>
              Save resolution
            </button>
          </div>
        </div>
      </section>

      <section className="card" style={{ borderColor: '#fecaca' }}>
        <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <div className="card-title" style={{ color: 'var(--color-danger)' }}>Delete incident</div>
            <div className="muted" style={{ fontSize: '0.85rem' }}>Permanently removes this incident and its history.</div>
          </div>
          <button className="btn btn-danger btn-sm" onClick={deleteIncident} disabled={busy}>
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      </section>
    </div>
  )
}

export default IncidentActions
