# Gerenciamento de Formulários Acessíveis e Validados em React.js

Este projeto demonstra as melhores práticas para criar formulários acessíveis, validados e com excelente experiência do usuário em React.js.

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm start

# Executar testes
npm test

# Build para produção
npm run build
```

## 📋 Principais Recursos Implementados

### 1. **Hook Customizado de Validação (`useFormValidation`)**

O hook `useFormValidation` centraliza toda a lógica de validação e gerenciamento de estado do formulário:

#### Funcionalidades:
- ✅ Validação em tempo real
- ✅ Validação no blur (quando o campo perde o foco)
- ✅ Formatação automática de campos
- ✅ Gerenciamento de estado de erro e sucesso
- ✅ Controle de estado de submissão
- ✅ Reset de formulário

#### Regras de Validação Disponíveis:
- `required`: Campo obrigatório
- `email`: Validação de formato de email
- `minLength(n)`: Mínimo de caracteres
- `maxLength(n)`: Máximo de caracteres
- `phone`: Validação de telefone brasileiro
- `cpf`: Validação básica de CPF

#### Exemplo de Uso:
```javascript
const {
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  handleSubmit
} = useFormValidation(initialValues, validationSchema);
```

### 2. **Componentes de Formulário Acessíveis**

#### `FormField` - Campo Base
Componente base que implementa todas as práticas de acessibilidade:
- Labels associados corretamente
- Atributos ARIA apropriados
- Feedback visual de erro/sucesso
- Suporte a leitores de tela

#### `CheckboxField` - Campos de Checkbox
- Associação correta entre input e label
- Estados visuais claros
- Suporte completo a navegação por teclado

#### `RadioField` - Grupos de Radio Button
- Uso correto de `fieldset` e `legend`
- Atributo `role="radiogroup"`
- Navegação por setas do teclado

#### `SelectField` - Campos de Seleção
- Opção placeholder acessível
- Estados de erro bem definidos
- Suporte a validação

### 3. **Recursos de Acessibilidade (WCAG 2.1)**

#### Labels e Associações
```javascript
// Associação correta de labels
<label htmlFor={fieldId} className="form-label">
  {label}
  {required && <span aria-label="obrigatório"> *</span>}
</label>
<input id={fieldId} name={name} ... />
```

#### Atributos ARIA
- `aria-invalid`: Indica campos com erro
- `aria-describedby`: Associa mensagens de ajuda e erro
- `aria-live="polite"`: Anuncia mudanças para leitores de tela
- `role="alert"`: Marca mensagens de erro como alertas

#### Navegação por Teclado
- Ordem de tabulação lógica
- Suporte completo a navegação por teclado
- Estados de foco visíveis

#### Suporte a Leitores de Tela
- Textos alternativos apropriados
- Anúncios dinâmicos de erro
- Estrutura semântica correta

### 4. **Validação e Feedback Visual**

#### Estados Visuais
- **Normal**: Estado padrão do campo
- **Foco**: Destaque visual quando o campo está ativo
- **Erro**: Borda vermelha + ícone + mensagem
- **Sucesso**: Borda verde (opcional)
- **Carregando**: Estado durante submissão

#### Mensagens de Erro
```javascript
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
```

### 5. **Formatação Automática**

#### Telefone
Formata automaticamente para o padrão brasileiro: `(11) 99999-9999`

#### CPF
Formata automaticamente para: `000.000.000-00`

#### Implementação:
```javascript
const formatters = {
  phone: (value) => {
    const numbers = value.replace(/\D/g, '');
    // Lógica de formatação...
  },
  cpf: (value) => {
    const numbers = value.replace(/\D/g, '');
    // Lógica de formatação...
  }
};
```

## 🎯 Melhores Práticas Implementadas

### 1. **Estrutura Semântica**
- Uso correto de `fieldset` e `legend` para grupos
- Labels associados a todos os campos
- Hierarquia de headings apropriada

### 2. **Experiência do Usuário**
- Validação progressiva (não intrusiva)
- Feedback imediato sem ser agressivo
- Estados de carregamento claros
- Mensagens de erro específicas e úteis

### 3. **Performance**
- Uso de `useCallback` para otimizar re-renders
- Validação eficiente com memoização
- Componentes reutilizáveis

### 4. **Manutenibilidade**
- Separação clara de responsabilidades
- Hook customizado reutilizável
- Componentes modulares
- Schema de validação declarativo

## 🔧 Personalização

### Adicionando Novas Regras de Validação
```javascript
const validationRules = {
  // Regra customizada
  strongPassword: (value) => {
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSpecial = /[!@#$%^&*]/.test(value);
    
    if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
      return 'Senha deve conter maiúscula, minúscula, número e caractere especial';
    }
    return null;
  }
};
```

### Criando Novos Formatadores
```javascript
const formatters = {
  cep: (value) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 5) return numbers;
    return `${numbers.slice(0, 5)}-${numbers.slice(5, 8)}`;
  }
};
```

## 📱 Responsividade

O formulário é totalmente responsivo e funciona bem em:
- Desktop
- Tablet
- Mobile
- Leitores de tela
- Navegação apenas por teclado

## 🧪 Testes

Para testar a acessibilidade:
1. Navegue apenas com o teclado (Tab, Shift+Tab, Enter, Espaço)
2. Use um leitor de tela (NVDA, JAWS, VoiceOver)
3. Teste com zoom de 200%
4. Verifique contraste de cores

## 📚 Referências

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [React Hook Form](https://react-hook-form.com/)
- [Formik](https://formik.org/)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.
