import React from 'react';

// Componente base para campos de formulário com acessibilidade
const FormField = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  onBlur, 
  error, 
  touched, 
  required = false, 
  placeholder,
  disabled = false,
  ariaDescribedBy,
  children,
  className = ''
}) => {
  const fieldId = `field-${name}`;
  const errorId = `${fieldId}-error`;
  const helpId = `${fieldId}-help`;
  
  const hasError = touched && error;
  const fieldClassName = `form-input ${hasError ? 'error' : ''} ${className}`;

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
      
      {children ? (
        // Para elementos customizados (select, textarea, etc.)
        React.cloneElement(children, {
          id: fieldId,
          name,
          value: value || '',
          onChange,
          onBlur,
          className: fieldClassName,
          'aria-invalid': hasError ? 'true' : 'false',
          'aria-describedby': [
            hasError ? errorId : null,
            ariaDescribedBy ? helpId : null
          ].filter(Boolean).join(' ') || undefined,
          required,
          disabled
        })
      ) : (
        <input
          id={fieldId}
          name={name}
          type={type}
          value={value || ''}
          onChange={onChange}
          onBlur={onBlur}
          className={fieldClassName}
          placeholder={placeholder}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={[
            hasError ? errorId : null,
            ariaDescribedBy ? helpId : null
          ].filter(Boolean).join(' ') || undefined}
          required={required}
          disabled={disabled}
        />
      )}
      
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

export default FormField;
