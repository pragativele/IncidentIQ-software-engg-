import React from 'react'

const classNames = {
  Low: 'badge-low',
  Medium: 'badge-medium',
  High: 'badge-high',
  Critical: 'badge-critical'
}

const SeverityBadge = ({ severity }) => (
  <span className={`badge ${classNames[severity] || 'badge-closed'}`}>{severity}</span>
)

export default SeverityBadge
