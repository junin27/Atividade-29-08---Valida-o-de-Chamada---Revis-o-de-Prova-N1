import React from 'react';

const SelectField = ({ 
  label, 
  name, 
  options, 
  value, 
  onChange, 
  onBlur, 
  error, 
  touched, 
  required = false,
  disabled = false,
  placeholder = "Selecione uma opção",
  ariaDescribedBy
}) => {
  const fieldId = `select-${name}`;
  const errorId = `${fieldId}-error`;
  const helpId = `${fieldId}-help`;
  
  const hasError = touched && error;

  return (
    <div className="form-group">
      <label 
        htmlFor={fieldId} 
        className="form-label"
      >
        {label}
        {required && (
          <span className="required-indicator" aria-label="obrigatório">
            {' '}*
          </span>
        )}
      </label>
      
      <select
        id={fieldId}
        name={name}
        value={value || ''}
        onChange={onChange}
        onBlur={onBlur}
        className={`form-select ${hasError ? 'error' : ''}`}
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={[
          hasError ? errorId : null,
          ariaDescribedBy ? helpId : null
        ].filter(Boolean).join(' ') || undefined}
        required={required}
        disabled={disabled}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {ariaDescribedBy && (
        <div id={helpId} className="field-help">
          {ariaDescribedBy}
        </div>
      )}
      
      {hasError && (
        <div 
          id={errorId} 
          className="error-message" 
          role="alert"
          aria-live="polite"
        >
          <span aria-hidden="true">⚠️</span>
          {error}
        </div>
      )}
    </div>
  );
};

export default SelectField;
