import React from 'react';
import { useFormValidation } from '../hooks/useFormValidation';
import FormField from './FormField';
import CheckboxField from './CheckboxField';
import RadioField from './RadioField';
import SelectField from './SelectField';

const ContactForm = () => {
  // Valores iniciais do formulário
  const initialValues = {
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    idade: '',
    genero: '',
    estado: '',
    mensagem: '',
    newsletter: false,
    termos: false
  };

  // Schema de validação
  const validationSchema = {
    nome: ['required', { minLength: 2 }],
    email: ['required', 'email'],
    telefone: ['required', 'phone'],
    cpf: ['required', 'cpf'],
    idade: ['required'],
    genero: ['required'],
    estado: ['required'],
    mensagem: ['required', { minLength: 10 }, { maxLength: 500 }],
    termos: [(value) => !value ? 'Você deve aceitar os termos de uso' : null]
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm
  } = useFormValidation(initialValues, validationSchema);

  // Opções para campos select e radio
  const generoOptions = [
    { value: 'masculino', label: 'Masculino' },
    { value: 'feminino', label: 'Feminino' },
    { value: 'outro', label: 'Outro' },
    { value: 'prefiro-nao-informar', label: 'Prefiro não informar' }
  ];

  const estadoOptions = [
    { value: 'sp', label: 'São Paulo' },
    { value: 'rj', label: 'Rio de Janeiro' },
    { value: 'mg', label: 'Minas Gerais' },
    { value: 'rs', label: 'Rio Grande do Sul' },
    { value: 'pr', label: 'Paraná' },
    { value: 'sc', label: 'Santa Catarina' },
    { value: 'ba', label: 'Bahia' },
    { value: 'go', label: 'Goiás' },
    { value: 'pe', label: 'Pernambuco' },
    { value: 'ce', label: 'Ceará' }
  ];

  // Função de submit
  const onSubmit = async (formData) => {
    // Simular envio para API
    console.log('Dados do formulário:', formData);
    
    // Simular delay de rede
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Formulário enviado com sucesso!');
    resetForm();
  };

  return (
    <div className="form-container">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-3">Formulário de Contato</h2>
        <p className="text-gray-600">Todos os campos marcados com <span className="text-red-500 font-semibold">*</span> são obrigatórios</p>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Informações Pessoais */}
        <fieldset className="mb-8">
          <legend className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b-2 border-primary-200">
            👤 Informações Pessoais
          </legend>
          
          <div className="grid gap-6 md:grid-cols-2">
            <FormField
              label="Nome Completo"
              name="nome"
              value={values.nome}
              onChange={handleChange('nome')}
              onBlur={handleBlur('nome')}
              error={errors.nome}
              touched={touched.nome}
              required
              placeholder="Digite seu nome completo"
              ariaDescribedBy="Informe seu nome completo como aparece nos documentos"
            />

            <FormField
              label="E-mail"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
              error={errors.email}
              touched={touched.email}
              required
              placeholder="exemplo@email.com"
              ariaDescribedBy="Utilizaremos este e-mail para entrar em contato"
            />

            <FormField
              label="Telefone"
              name="telefone"
              type="tel"
              value={values.telefone}
              onChange={handleChange('telefone', 'phone')}
              onBlur={handleBlur('telefone')}
              error={errors.telefone}
              touched={touched.telefone}
              required
              placeholder="(11) 99999-9999"
              ariaDescribedBy="Formato: (11) 99999-9999"
            />

            <FormField
              label="CPF"
              name="cpf"
              value={values.cpf}
              onChange={handleChange('cpf', 'cpf')}
              onBlur={handleBlur('cpf')}
              error={errors.cpf}
              touched={touched.cpf}
              required
              placeholder="000.000.000-00"
              ariaDescribedBy="Formato: 000.000.000-00"
            />

            <div className="md:col-span-2">
              <FormField
                label="Idade"
                name="idade"
                type="number"
                value={values.idade}
                onChange={handleChange('idade')}
                onBlur={handleBlur('idade')}
                error={errors.idade}
                touched={touched.idade}
                required
                placeholder="18"
              />
            </div>
          </div>
        </fieldset>

        {/* Informações Adicionais */}
        <fieldset className="mb-8">
          <legend className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b-2 border-primary-200">
            📋 Informações Adicionais
          </legend>
          
          <RadioField
            label="Gênero"
            name="genero"
            options={generoOptions}
            value={values.genero}
            onChange={handleChange('genero')}
            onBlur={handleBlur('genero')}
            error={errors.genero}
            touched={touched.genero}
            required
          />

          <SelectField
            label="Estado"
            name="estado"
            options={estadoOptions}
            value={values.estado}
            onChange={handleChange('estado')}
            onBlur={handleBlur('estado')}
            error={errors.estado}
            touched={touched.estado}
            required
            placeholder="Selecione seu estado"
          />
        </fieldset>

        {/* Mensagem */}
        <FormField
          label="Mensagem"
          name="mensagem"
          value={values.mensagem}
          onChange={handleChange('mensagem')}
          onBlur={handleBlur('mensagem')}
          error={errors.mensagem}
          touched={touched.mensagem}
          required
          ariaDescribedBy="Mínimo de 10 caracteres, máximo de 500"
        >
          <textarea
            className="form-textarea"
            rows="4"
            placeholder="Digite sua mensagem aqui..."
          />
        </FormField>

        {/* Checkboxes */}
        <CheckboxField
          label="Desejo receber newsletter com novidades"
          name="newsletter"
          checked={values.newsletter}
          onChange={(e) => handleChange('newsletter')({ target: { value: e.target.checked } })}
          onBlur={handleBlur('newsletter')}
          error={errors.newsletter}
          touched={touched.newsletter}
        />

        <CheckboxField
          label="Aceito os termos de uso e política de privacidade"
          name="termos"
          checked={values.termos}
          onChange={(e) => handleChange('termos')({ target: { value: e.target.checked } })}
          onBlur={handleBlur('termos')}
          error={errors.termos}
          touched={touched.termos}
          required
          ariaDescribedBy="Leia nossos termos de uso antes de aceitar"
        />

        {/* Botão de Submit */}
        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
          aria-describedby="submit-help"
        >
          {isSubmitting ? 'Enviando...' : 'Enviar Formulário'}
        </button>
        
        <div id="submit-help" className="sr-only">
          Clique para enviar o formulário após preencher todos os campos obrigatórios
        </div>

        {/* Resumo dos dados (apenas para demonstração) */}
        {Object.keys(touched).length > 0 && (
          <div className="form-summary">
            <h3>Resumo dos Dados Preenchidos:</h3>
            <pre>{JSON.stringify(values, null, 2)}</pre>
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
