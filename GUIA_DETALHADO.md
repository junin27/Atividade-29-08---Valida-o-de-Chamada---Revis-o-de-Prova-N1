# Guia Detalhado: Formulários Acessíveis e Validados em React.js

## 📖 Introdução

Este guia apresenta uma explicação completa sobre as melhores práticas para desenvolver formulários em React.js que sejam acessíveis, validados e ofereçam uma excelente experiência do usuário.

## 🎯 Objetivos dos Formulários Modernos

### 1. **Acessibilidade Universal**
- Compatibilidade com leitores de tela
- Navegação completa por teclado
- Conformidade com WCAG 2.1
- Suporte a tecnologias assistivas

### 2. **Validação Inteligente**
- Feedback em tempo real
- Mensagens de erro específicas
- Validação progressiva (não intrusiva)
- Prevenção de erros

### 3. **Experiência do Usuário**
- Interface intuitiva
- Feedback visual claro
- Performance otimizada
- Responsividade

## 🏗️ Arquitetura da Solução

### Estrutura de Componentes
```
src/
├── hooks/
│   └── useFormValidation.js    # Hook principal de validação
├── components/
│   ├── FormField.js           # Campo base
│   ├── CheckboxField.js       # Campos checkbox
│   ├── RadioField.js          # Grupos de radio
│   ├── SelectField.js         # Campos select
│   └── ContactForm.js         # Formulário completo
└── App.js                     # Aplicação principal
```

## 🔧 Implementação Detalhada

### 1. Hook de Validação (`useFormValidation`)

#### Conceitos Principais:
- **Estado Centralizado**: Gerencia valores, erros e estados de toque
- **Validação Declarativa**: Schema de validação legível
- **Performance**: Uso de `useCallback` para otimização
- **Flexibilidade**: Suporte a validadores customizados

#### Exemplo de Schema:
```javascript
const validationSchema = {
  email: ['required', 'email'],
  senha: ['required', { minLength: 8 }, 'strongPassword'],
  idade: ['required', (value) => {
    const age = parseInt(value);
    return age < 18 ? 'Deve ser maior de idade' : null;
  }]
};
```

#### Estados Gerenciados:
- `values`: Valores atuais dos campos
- `errors`: Mensagens de erro por campo
- `touched`: Campos que foram interagidos
- `isSubmitting`: Estado de envio do formulário

### 2. Componentes de Campo

#### FormField - Componente Base
```javascript
const FormField = ({ 
  label, 
  name, 
  error, 
  touched, 
  required,
  ariaDescribedBy,
  children 
}) => {
  const fieldId = `field-${name}`;
  const errorId = `${fieldId}-error`;
  const hasError = touched && error;

  return (
    <div className="form-group">
      <label htmlFor={fieldId}>
        {label}
        {required && <span aria-label="obrigatório"> *</span>}
      </label>
      
      {/* Campo de input */}
      <input
        id={fieldId}
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={hasError ? errorId : undefined}
        // ... outras props
      />
      
      {/* Mensagem de erro */}
      {hasError && (
        <div id={errorId} role="alert" aria-live="polite">
          {error}
        </div>
      )}
    </div>
  );
};
```

### 3. Recursos de Acessibilidade

#### Labels e Associações
- **Sempre use labels**: Todo campo deve ter um label associado
- **IDs únicos**: Cada campo deve ter um ID único
- **Associação correta**: Use `htmlFor` no label e `id` no input

#### Atributos ARIA Essenciais
- `aria-invalid`: Indica se o campo tem erro
- `aria-describedby`: Associa descrições e mensagens de erro
- `aria-live`: Anuncia mudanças dinâmicas
- `role="alert"`: Marca mensagens críticas

#### Navegação por Teclado
```javascript
// Exemplo de suporte a teclas especiais
const handleKeyDown = (event) => {
  if (event.key === 'Enter' && event.target.type !== 'textarea') {
    event.preventDefault();
    // Mover para próximo campo ou submeter
  }
};
```

### 4. Validação Avançada

#### Tipos de Validação:
1. **Síncrona**: Validação imediata (formato, tamanho)
2. **Assíncrona**: Validação com servidor (email único)
3. **Condicional**: Baseada em outros campos
4. **Customizada**: Regras específicas do negócio

#### Exemplo de Validação Customizada:
```javascript
const validarIdade = (value, formValues) => {
  const idade = parseInt(value);
  const categoria = formValues.categoria;
  
  if (categoria === 'senior' && idade < 60) {
    return 'Categoria senior requer idade mínima de 60 anos';
  }
  
  return null;
};
```

#### Timing de Validação:
- **onChange**: Para formatação automática
- **onBlur**: Para validação completa
- **onSubmit**: Validação final antes do envio

### 5. Formatação Automática

#### Implementação de Formatadores:
```javascript
const formatters = {
  telefone: (value) => {
    const digits = value.replace(/\D/g, '');
    const match = digits.match(/^(\d{0,2})(\d{0,5})(\d{0,4})$/);
    
    if (!match) return value;
    
    const [, area, prefix, suffix] = match;
    
    if (suffix) return `(${area}) ${prefix}-${suffix}`;
    if (prefix) return `(${area}) ${prefix}`;
    if (area) return `(${area}`;
    
    return digits;
  }
};
```

### 6. Estados Visuais e Feedback

#### Estados de Campo:
- **Normal**: Aparência padrão
- **Foco**: Destaque visual ativo
- **Erro**: Indicação visual de problema
- **Sucesso**: Confirmação visual (opcional)
- **Desabilitado**: Campo não interativo

#### CSS para Estados:
```css
.form-input {
  border: 2px solid #ddd;
  transition: border-color 0.3s ease;
}

.form-input:focus {
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.form-input.error {
  border-color: #e74c3c;
}

.form-input:focus.error {
  box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
}
```

## 🎨 Padrões de Design

### 1. **Layout Responsivo**
- Grid flexível para diferentes telas
- Campos empilhados em mobile
- Espaçamento adequado para touch

### 2. **Tipografia Acessível**
- Tamanho mínimo de 16px para inputs
- Contraste adequado (4.5:1 mínimo)
- Fonte legível e consistente

### 3. **Cores e Contraste**
- Vermelho para erros (#e74c3c)
- Verde para sucesso (#27ae60)
- Azul para foco (#3498db)
- Cinza para desabilitado (#bdc3c7)

## 🚀 Otimizações de Performance

### 1. **Memoização**
```javascript
const handleChange = useCallback((name) => (event) => {
  // Lógica de mudança
}, [/* dependências */]);
```

### 2. **Debounce para Validação**
```javascript
const debouncedValidate = useMemo(
  () => debounce(validateField, 300),
  [validateField]
);
```

### 3. **Lazy Loading**
- Carregar validadores complexos sob demanda
- Componentes de campo carregados dinamicamente

## 🧪 Testes e Qualidade

### Testes de Acessibilidade:
1. **Navegação por teclado**: Tab, Shift+Tab, Enter, Espaço
2. **Leitores de tela**: NVDA, JAWS, VoiceOver
3. **Zoom**: Teste com 200% de zoom
4. **Contraste**: Verificar ratios de contraste

### Testes Funcionais:
```javascript
// Exemplo com Testing Library
test('deve mostrar erro quando campo obrigatório está vazio', async () => {
  render(<ContactForm />);
  
  const emailInput = screen.getByLabelText(/email/i);
  const submitButton = screen.getByRole('button', { name: /enviar/i });
  
  fireEvent.blur(emailInput);
  fireEvent.click(submitButton);
  
  expect(await screen.findByText(/campo é obrigatório/i)).toBeInTheDocument();
});
```

## 📋 Checklist de Implementação

### ✅ Acessibilidade
- [ ] Todos os campos têm labels associados
- [ ] IDs únicos para cada campo
- [ ] Atributos ARIA apropriados
- [ ] Mensagens de erro anunciadas
- [ ] Navegação por teclado funcional
- [ ] Ordem de tabulação lógica

### ✅ Validação
- [ ] Validação em tempo real
- [ ] Mensagens de erro específicas
- [ ] Validação no blur
- [ ] Prevenção de submit com erros
- [ ] Reset de formulário funcional

### ✅ UX/UI
- [ ] Estados visuais claros
- [ ] Feedback de carregamento
- [ ] Formatação automática
- [ ] Responsividade
- [ ] Performance otimizada

## 🔄 Fluxo de Interação

1. **Usuário foca no campo**
   - Estado visual de foco ativado
   - Leitor de tela anuncia o campo

2. **Usuário digita**
   - Formatação automática aplicada
   - Validação onChange se necessária

3. **Usuário sai do campo (blur)**
   - Validação completa executada
   - Erro mostrado se houver
   - Campo marcado como "tocado"

4. **Usuário tenta submeter**
   - Todos os campos validados
   - Primeiro erro recebe foco
   - Formulário não enviado se houver erros

5. **Submit bem-sucedido**
   - Estado de carregamento mostrado
   - Feedback de sucesso
   - Formulário resetado (opcional)

## 📚 Recursos Adicionais

### Bibliotecas Recomendadas:
- **React Hook Form**: Formulários performáticos
- **Formik**: Solução completa de formulários
- **Yup**: Schema de validação
- **React Final Form**: Alternativa ao Formik

### Ferramentas de Teste:
- **axe-core**: Testes automatizados de acessibilidade
- **WAVE**: Extensão para análise de acessibilidade
- **Lighthouse**: Auditoria de acessibilidade

### Documentação Oficial:
- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/)
- [MDN Web Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## 🎯 Conclusão

Criar formulários acessíveis e validados em React.js requer atenção a múltiplos aspectos: semântica HTML, atributos ARIA, validação inteligente, feedback visual adequado e performance otimizada. 

A implementação apresentada neste projeto demonstra como combinar todas essas práticas em uma solução robusta, reutilizável e que oferece uma excelente experiência para todos os usuários, independentemente de suas necessidades ou limitações.

O investimento em acessibilidade não é apenas uma questão de conformidade legal, mas uma oportunidade de criar produtos verdadeiramente inclusivos que beneficiam toda a base de usuários.
