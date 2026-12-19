import React from 'react'

const TextInput = ({ label, value, onChange, error, required, ...rest }) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--color-gray-700)' }}>
        {label} {required && <span style={{ color: 'var(--color-danger)' }}>*</span>}
      </label>
      <input
        type="text"
        value={value ?? ''}
        onChange={onChange}
        className={`w-full px-3 py-2 border rounded-md ${error ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
        {...rest}
      />
      {error && <p style={{ color: 'var(--color-danger)', fontSize: '0.875rem', marginTop: '0.25rem' }}>{error}</p>}
    </div>
  )
}

export default TextInput