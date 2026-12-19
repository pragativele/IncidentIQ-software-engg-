import React from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import SeverityBadge from './SeverityBadge'

const IncidentCard = ({ incident }) => {
  return (
    <Link to={`/incidents/${incident._id}`} className="block text-inherit no-underline">
      <div className="bg-white rounded-md shadow-sm p-4 mb-4 hover:shadow-md transition-shadow">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-medium">{incident.title}</h3>
          <StatusBadge status={incident.status} />
        </div>
        <SeverityBadge severity={incident.severity} />
        <p className="text-gray-700 mb-2 mt-2 text-sm line-clamp-2" style={{ maxHeight: '72px' }}>
          {incident.description}
        </p>
        <div className="text-gray-600 mt-2">
          <span className="font-medium">Service:</span> {incident.affectedService}
          <span className="ml-4">Assigned:</span> {incident.assignedEngineer || 'Unassigned'}
        </div>
      </div>
    </Link>
  )
}

export default IncidentCard
