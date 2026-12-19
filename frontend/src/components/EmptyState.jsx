import React from 'react'

// Shown when a list or section has nothing to display.
const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="empty-state">
    {Icon && (
      <div className="empty-icon">
        <Icon size={26} />
      </div>
    )}
    <div className="empty-title">{title}</div>
    {description && <p className="empty-text">{description}</p>}
    {action}
  </div>
)

export default EmptyState
