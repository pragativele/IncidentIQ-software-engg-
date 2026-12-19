import React from 'react'

// Label, input and message for one form field.
// as: input | textarea | select   span2: spans both columns of the form grid
const FormField = ({ label, name, as = 'input', options = [], error, hint, required, span2, ...rest }) => {
  const baseClass = as === 'textarea' ? 'textarea' : as === 'select' ? 'select' : 'input'
  const className = error ? `${baseClass} is-invalid` : baseClass

  let control
  if (as === 'select') {
    control = (
      <select id={name} name={name} className={className} {...rest}>
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    )
  } else if (as === 'textarea') {
    control = <textarea id={name} name={name} className={className} {...rest} />
  } else {
    control = <input id={name} name={name} className={className} {...rest} />
  }

  return (
    <div className={span2 ? 'form-span-2' : undefined}>
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="required-mark" aria-hidden="true"> *</span>}
      </label>
      {control}
      {error ? <div className="field-error">{error}</div> : hint ? <div className="field-hint">{hint}</div> : null}
    </div>
  )
}

export default FormField
