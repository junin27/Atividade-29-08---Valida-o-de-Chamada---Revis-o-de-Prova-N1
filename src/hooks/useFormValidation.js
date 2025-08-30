import { useState, useCallback } from 'react';

// Regras de validação predefinidas
const validationRules = {
  required: (value) => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return 'Este campo é obrigatório';
    }
    return null;
  },
  
  email: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value && !emailRegex.test(value)) {
      return 'Por favor, insira um email válido';
    }
    return null;
  },
  
  minLength: (min) => (value) => {
    if (value && value.length < min) {
      return `Este campo deve ter pelo menos ${min} caracteres`;
    }
    return null;
  },
  
  maxLength: (max) => (value) => {
    if (value && value.length > max) {
      return `Este campo deve ter no máximo ${max} caracteres`;
    }
    return null;
  },
  
  phone: (value) => {
    const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    if (value && !phoneRegex.test(value)) {
      return 'Formato esperado: (11) 99999-9999';
    }
    return null;
  },
  
  cpf: (value) => {
    if (!value) return null;
    
    const cpf = value.replace(/\D/g, '');
    if (cpf.length !== 11) {
      return 'CPF deve ter 11 dígitos';
    }
    
    // Validação básica de CPF
    if (/^(\d)\1{10}$/.test(cpf)) {
      return 'CPF inválido';
    }
    
    return null;
  }
};

// Funções de formatação
const formatters = {
  phone: (value) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 2) return `(${numbers}`;
    if (numbers.length <= 6) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    if (numbers.length <= 10) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  },
  
  cpf: (value) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
    if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
    return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`;
  }
};

export const useFormValidation = (initialValues = {}, validationSchema = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validar um campo específico
  const validateField = useCallback((name, value) => {
    const fieldRules = validationSchema[name];
    if (!fieldRules) return null;

    for (const rule of fieldRules) {
      let validator;
      let ruleParams;

      if (typeof rule === 'string') {
        validator = validationRules[rule];
      } else if (typeof rule === 'object') {
        const ruleName = Object.keys(rule)[0];
        ruleParams = rule[ruleName];
        validator = validationRules[ruleName];
        
        if (typeof validator === 'function' && ruleParams !== undefined) {
          validator = validator(ruleParams);
        }
      } else if (typeof rule === 'function') {
        validator = rule;
      }

      if (validator) {
        const error = validator(value);
        if (error) return error;
      }
    }

    return null;
  }, [validationSchema]);

  // Validar todos os campos
  const validateForm = useCallback(() => {
    const newErrors = {};
    let isValid = true;

    Object.keys(validationSchema).forEach(fieldName => {
      const error = validateField(fieldName, values[fieldName]);
      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [values, validateField, validationSchema]);

  // Manipular mudanças nos campos
  const handleChange = useCallback((name, formatter = null) => (event) => {
    let value = event.target.value;
    
    // Aplicar formatação se especificada
    if (formatter && formatters[formatter]) {
      value = formatters[formatter](value);
    }

    setValues(prev => ({ ...prev, [name]: value }));

    // Validar campo se já foi tocado
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  }, [touched, validateField]);

  // Manipular blur (quando o campo perde o foco)
  const handleBlur = useCallback((name) => () => {
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, values[name]);
    setErrors(prev => ({ ...prev, [name]: error }));
  }, [values, validateField]);

  // Manipular submit do formulário
  const handleSubmit = useCallback((onSubmit) => async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Marcar todos os campos como tocados
    const allTouched = {};
    Object.keys(validationSchema).forEach(key => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    // Validar formulário
    const isValid = validateForm();

    if (isValid && onSubmit) {
      try {
        await onSubmit(values);
      } catch (error) {
        console.error('Erro ao enviar formulário:', error);
      }
    }

    setIsSubmitting(false);
  }, [values, validateForm, validationSchema]);

  // Reset do formulário
  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  // Definir valores programaticamente
  const setFieldValue = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
  }, []);

  // Definir erro programaticamente
  const setFieldError = useCallback((name, error) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  }, []);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setFieldValue,
    setFieldError,
    validateForm,
    isValid: Object.keys(errors).length === 0
  };
};
