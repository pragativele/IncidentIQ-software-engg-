import React from 'react'

// Summary card with an icon, a big number, a label and an optional hint.
// tone: blue | amber | green | red | violet | gray
const StatCard = ({ icon: Icon, tone = 'blue', label, value, hint }) => (
  <div className="card stat-card">
    {Icon && (
      <div className={`stat-icon tone-${tone}`}>
        <Icon size={22} />
      </div>
    )}
    <div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {hint && <div className="stat-hint">{hint}</div>}
    </div>
  </div>
)

export default StatCard
