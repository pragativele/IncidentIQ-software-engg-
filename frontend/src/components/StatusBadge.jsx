import React from 'react'

const classNames = {
  Open: 'badge-open',
  Investigating: 'badge-investigating',
  Resolved: 'badge-resolved',
  Closed: 'badge-closed'
}

const StatusBadge = ({ status }) => (
  <span className={`badge ${classNames[status] || 'badge-closed'}`}>{status}</span>
)

export default StatusBadge
