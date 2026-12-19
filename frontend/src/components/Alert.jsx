import React from 'react'
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react'

const variants = {
  error: { className: 'alert-error', icon: AlertCircle },
  warning: { className: 'alert-warning', icon: AlertTriangle },
  success: { className: 'alert-success', icon: CheckCircle2 }
}

// Inline message. variant: error | warning | success
const Alert = ({ variant = 'error', children }) => {
  const { className, icon: Icon } = variants[variant] || variants.error
  return (
    <div className={`alert ${className}`} role="alert">
      <Icon size={18} style={{ flexShrink: 0, marginTop: 1 }} />
      <div>{children}</div>
    </div>
  )
}

export default Alert
