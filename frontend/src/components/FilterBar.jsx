import React from 'react'
import { Search } from 'lucide-react'
import { SEVERITY_ENUM, STATUS_ENUM } from '../constants'

// Search and filter controls for the incident list.
// Filter values are stored as null when empty.
const FilterBar = ({ filters, onFilterChange, onReset, hasActiveFilters }) => (
  <div className="toolbar">
    <div className="search-box">
      <Search size={16} />
      <input
        className="input"
        type="search"
        placeholder="Search title, description or service"
        value={filters.search || ''}
        onChange={e => onFilterChange('search', e.target.value)}
        aria-label="Search incidents"
      />
    </div>

    <select
      className="select"
      value={filters.severity || ''}
      onChange={e => onFilterChange('severity', e.target.value)}
      aria-label="Filter by severity"
    >
      <option value="">All severities</option>
      {SEVERITY_ENUM.map(level => <option key={level} value={level}>{level}</option>)}
    </select>

    <select
      className="select"
      value={filters.status || ''}
      onChange={e => onFilterChange('status', e.target.value)}
      aria-label="Filter by status"
    >
      <option value="">All statuses</option>
      {STATUS_ENUM.map(status => <option key={status} value={status}>{status}</option>)}
    </select>

    <input
      className="input"
      type="text"
      placeholder="Assigned engineer"
      value={filters.assignedEngineer || ''}
      onChange={e => onFilterChange('assignedEngineer', e.target.value)}
      aria-label="Filter by assigned engineer"
      style={{ width: 'auto', minWidth: 180 }}
    />

    {hasActiveFilters && (
      <button className="btn btn-ghost btn-sm" onClick={onReset}>Clear filters</button>
    )}
  </div>
)

export default FilterBar
