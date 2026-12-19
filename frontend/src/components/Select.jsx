import React from 'react'
import { SEVERITY_ENUM, STATUS_ENUM } from '../constants'

const Select = ({ label, value, onChange, options, error, ...rest }) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--color-gray-700)' }}>
        {label}
      </label>
      <select
        value={value ?? ''}
        onChange={onChange}
        className={`w-full px-3 py-2 border rounded-md ${error ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
        {...rest}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p style={{ color: 'var(--color-danger)', fontSize: '0.875rem', marginTop: '0.25rem' }}>{error}</p>}
    </div>
  )
}

export default Select