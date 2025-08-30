import React from 'react';

const RadioField = ({ 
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
  ariaDescribedBy
}) => {
  const fieldsetId = `radio-${name}`;
  const errorId = `${fieldsetId}-error`;
  const helpId = `${fieldsetId}-help`;
  
  const hasError = touched && error;

  return (
    <fieldset className="form-group">
      <legend className="form-label">
        {label}
        {required && (
          <span className="required-indicator" aria-label="obrigatório">
            {' '}*
          </span>
        )}
      </legend>
      
      <div 
        className="radio-group"
        role="radiogroup"
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={[
          hasError ? errorId : null,
          ariaDescribedBy ? helpId : null
        ].filter(Boolean).join(' ') || undefined}
      >
        {options.map((option, index) => {
          const optionId = `${fieldsetId}-${index}`;
          return (
            <div key={option.value} className="radio-item">
              <input
                id={optionId}
                name={name}
                type="radio"
                value={option.value}
                checked={value === option.value}
                onChange={onChange}
                onBlur={onBlur}
                className="radio-input"
                required={required}
                disabled={disabled}
              />
              <label htmlFor={optionId} className="radio-label">
                {option.label}
              </label>
            </div>
          );
        })}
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
    </fieldset>
  );
};

export default RadioField;
