import React from 'react';

const CheckboxField = ({ 
  label, 
  name, 
  checked, 
  onChange, 
  onBlur, 
  error, 
  touched, 
  required = false,
  disabled = false,
  ariaDescribedBy
}) => {
  const fieldId = `checkbox-${name}`;
  const errorId = `${fieldId}-error`;
  const helpId = `${fieldId}-help`;
  
  const hasError = touched && error;

  return (
    <div className="form-group">
      <div className="checkbox-group">
        <input
          id={fieldId}
          name={name}
          type="checkbox"
          checked={checked || false}
          onChange={onChange}
          onBlur={onBlur}
          className="checkbox-input"
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={[
            hasError ? errorId : null,
            ariaDescribedBy ? helpId : null
          ].filter(Boolean).join(' ') || undefined}
          required={required}
          disabled={disabled}
        />
        <label 
          htmlFor={fieldId} 
          className="checkbox-label"
        >
          {label}
          {required && (
            <span className="required-indicator" aria-label="obrigatório">
              {' '}*
            </span>
          )}
        </label>
      </div>
      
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

export default CheckboxField;
