import React from 'react'

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div style={{ background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)', minWidth: '300px', maxWidth: '500px', width: '100%', padding: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--color-gray-800)' }}>{title}</h3>
        <div>{children}</div>
        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default Modal