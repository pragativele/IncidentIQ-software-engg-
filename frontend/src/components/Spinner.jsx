import React from 'react'

// Loading indicator. Pass a label to describe what is loading.
const Spinner = ({ label = 'Loading…' }) => (
  <div className="loading-state" role="status">
    <div className="spinner" />
    <span>{label}</span>
  </div>
)

export default Spinner
