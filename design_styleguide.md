# 🎨 Magie Signature Generator - Design Styleguide

> Guia de estilos e padrões visuais para manter consistência no projeto do Gerador de Assinaturas Magie.

---

## 📝 Tipografia

### Fonte Principal

```css
font-family: 'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Importação da Fonte

```html
<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

```css
/* Ou via CSS @import */
@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap');
```

### Escala Tipográfica

|Elemento|Tamanho|Peso|Line Height|Uso|
|---|---|---|---|---|
|**Título Principal**|24px (1.5rem)|800 (Extra Bold)|1.2|"GERADOR DE ASSINATURA"|
|**Subtítulo**|18px (1.125rem)|600 (Semi Bold)|1.3|"Sua assinatura digital Magie está pronta!"|
|**Label**|14px (0.875rem)|500 (Medium)|1.4|Labels dos campos de input|
|**Input Text**|16px (1rem)|400 (Regular)|1.5|Texto digitado nos campos|
|**Placeholder**|16px (1rem)|400 (Regular)|1.5|Texto placeholder dos inputs|
|**Button Text**|16px (1rem)|600 (Semi Bold)|1|Texto dos botões|
|**Loading Text**|16px (1rem)|600 (Semi Bold)|1.4|"GERANDO SUA ASSINATURA..."|

### Aplicação CSS

```css
/* Título Principal */
.title {
  font-family: 'Figtree', sans-serif;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #1A1A1A;
}

/* Subtítulo */
.subtitle {
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  color: #1A1A1A;
}

/* Labels */
.label {
  font-family: 'Figtree', sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  color: #6B7280;
}

/* Input */
.input {
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  color: #1A1A1A;
}

/* Placeholder */
.input::placeholder {
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #9CA3AF;
}

/* Botão */
.button {
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
}
```

---

## 🎨 Paleta de Cores

### Cores Primárias

|Nome|Hex|RGB|Uso|
|---|---|---|---|
|**Magie Green**|`#22C55E`|rgb(34, 197, 94)|Botões ativos, destaques, ícones de sucesso|
|**Magie Green Dark**|`#16A34A`|rgb(22, 163, 74)|Hover em botões verdes|
|**Magie Green Light**|`#DCFCE7`|rgb(220, 252, 231)|Backgrounds sutis, estados de sucesso|

### Cores Neutras

|Nome|Hex|RGB|Uso|
|---|---|---|---|
|**Black**|`#1A1A1A`|rgb(26, 26, 26)|Títulos principais, textos importantes|
|**Gray 800**|`#374151`|rgb(55, 65, 81)|Textos secundários|
|**Gray 600**|`#4B5563`|rgb(75, 85, 99)|Textos de input preenchidos|
|**Gray 500**|`#6B7280`|rgb(107, 114, 128)|Labels, textos auxiliares|
|**Gray 400**|`#9CA3AF`|rgb(156, 163, 175)|Placeholders, ícones inativos|
|**Gray 300**|`#D1D5DB`|rgb(209, 213, 219)|Bordas de input|
|**Gray 200**|`#E5E7EB`|rgb(229, 231, 235)|Bordas sutis, divisores|
|**Gray 100**|`#F3F4F6`|rgb(243, 244, 246)|Backgrounds secundários|
|**White**|`#FFFFFF`|rgb(255, 255, 255)|Backgrounds de cards, inputs|

### Cores de Estado

|Nome|Hex|Uso|
|---|---|---|
|**Disabled Background**|`#E5E7EB`|Fundo de botões desabilitados|
|**Disabled Text**|`#9CA3AF`|Texto de botões desabilitados|
|**Focus Ring**|`#22C55E`|Borda de foco em inputs|
|**Error**|`#EF4444`|Mensagens de erro, bordas de validação|
|**Error Light**|`#FEE2E2`|Background de campos com erro|

### CSS Variables

```css
:root {
  /* Cores Primárias */
  --color-primary: #22C55E;
  --color-primary-dark: #16A34A;
  --color-primary-light: #DCFCE7;
  
  /* Cores Neutras */
  --color-black: #1A1A1A;
  --color-gray-800: #374151;
  --color-gray-600: #4B5563;
  --color-gray-500: #6B7280;
  --color-gray-400: #9CA3AF;
  --color-gray-300: #D1D5DB;
  --color-gray-200: #E5E7EB;
  --color-gray-100: #F3F4F6;
  --color-white: #FFFFFF;
  
  /* Cores de Estado */
  --color-disabled-bg: #E5E7EB;
  --color-disabled-text: #9CA3AF;
  --color-error: #EF4444;
  --color-error-light: #FEE2E2;
}
```

### Tailwind Config

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        magie: {
          green: '#22C55E',
          'green-dark': '#16A34A',
          'green-light': '#DCFCE7',
        }
      },
      fontFamily: {
        figtree: ['Figtree', 'sans-serif'],
      },
    },
  },
}
```

---

## 📐 Espaçamento

### Sistema de Espaçamento (8px base)

|Token|Valor|Uso|
|---|---|---|
|`space-1`|4px|Espaços mínimos, gaps pequenos|
|`space-2`|8px|Padding interno de ícones|
|`space-3`|12px|Gap entre ícone e texto no input|
|`space-4`|16px|Padding horizontal de inputs|
|`space-5`|20px|Gap entre campos do formulário|
|`space-6`|24px|Margens de seções|
|`space-8`|32px|Padding do card|
|`space-10`|40px|Espaçamento entre seções grandes|
|`space-12`|48px|Padding externo do card|

### Aplicação no Layout

```css
/* Card Container */
.card {
  padding: 40px;           /* space-10 */
  gap: 24px;               /* space-6 entre seções */
}

/* Formulário */
.form {
  gap: 20px;               /* space-5 entre campos */
}

/* Campo de Input */
.input-wrapper {
  padding: 14px 16px;      /* vertical | horizontal */
  gap: 12px;               /* space-3 entre ícone e texto */
}

/* Botões de Ação (tela final) */
.action-buttons {
  gap: 16px;               /* space-4 entre botões */
}
```

---

## 🧩 Componentes

### Logo Magie

```jsx
// Dimensões do logo
<img 
  src="https://i.ibb.co/tp96rvc3/logo-magie-horizontal-black.png"
  alt="Magie"
  width="120"
  height="auto"
/>
```

**Especificações:**

- Largura no card: **120px**
- Espaço abaixo do logo: **32px** (até o título)

---

### Card Container

```css
.card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 
              0 2px 4px -2px rgba(0, 0, 0, 0.1);
  max-width: 440px;
  width: 100%;
}
```

**Especificações:**

- Border radius: **16px**
- Padding: **40px**
- Sombra: sutil, estilo Tailwind `shadow-lg`
- Largura máxima: **440px**

---

### Campo de Input

#### Estado: Vazio/Placeholder

```css
.input-field {
  width: 100%;
  height: 52px;
  padding: 14px 16px 14px 48px;  /* espaço para ícone */
  border: 1px solid #D1D5DB;
  border-radius: 8px;
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #1A1A1A;
  background-color: #FFFFFF;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.input-field::placeholder {
  color: #9CA3AF;
}
```

#### Estado: Foco

```css
.input-field:focus {
  outline: none;
  border-color: #22C55E;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}
```

#### Estado: Preenchido

```css
.input-field.filled {
  border-color: #D1D5DB;
  color: #1A1A1A;
}
```

#### Estado: Erro

```css
.input-field.error {
  border-color: #EF4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}
```

#### Ícone do Input

```css
.input-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #9CA3AF;
}

.input-wrapper:focus-within .input-icon {
  color: #22C55E;
}
```

**Especificações do Input:**

- Altura: **52px**
- Border radius: **8px**
- Borda: **1px solid #D1D5DB**
- Ícone: **20x20px**, posicionado a **16px** da esquerda

---

### Labels

```css
.label {
  display: block;
  font-family: 'Figtree', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #6B7280;
  margin-bottom: 8px;
}
```

---

### Botão Primário

#### Estado: Ativo

```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 52px;
  padding: 0 24px;
  background-color: #22C55E;
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease;
}

.btn-primary:hover {
  background-color: #16A34A;
}

.btn-primary:active {
  transform: scale(0.98);
}
```

#### Estado: Desabilitado

```css
.btn-primary:disabled {
  background-color: #E5E7EB;
  color: #9CA3AF;
  cursor: not-allowed;
}

.btn-primary:disabled:hover {
  background-color: #E5E7EB;
}
```

**Especificações do Botão:**

- Altura: **52px**
- Border radius: **8px**
- Ícone: **20x20px**
- Gap ícone-texto: **8px**

---

### Botões de Ação (Tela Final)

```css
.btn-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  padding: 0 24px;
  background-color: #22C55E;
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  font-family: 'Figtree', sans-serif;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
  flex: 1;
}

.btn-action:hover {
  background-color: #16A34A;
}
```

**Layout dos Botões:**

- Disposição: **side by side** (flexbox)
- Gap entre botões: **16px**
- Ambos com **flex: 1** para largura igual

---

### Preview da Assinatura

```css
.signature-preview {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 20px;
  margin: 24px 0;
}
```

---

### Loading Spinner

```css
.spinner {
  width: 48px;
  height: 48px;
  border: 3px solid #E5E7EB;
  border-top-color: #22C55E;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  letter-spacing: 0.05em;
  margin-top: 24px;
}
```

---

## 📱 Layout Responsivo

### Breakpoints

|Breakpoint|Largura|Comportamento|
|---|---|---|
|**Desktop**|≥1024px|Layout duas colunas (card + ilustração)|
|**Tablet**|768px - 1023px|Layout duas colunas com proporções ajustadas|
|**Mobile**|<768px|Coluna única, ilustração oculta|

### Grid do Layout Principal

```css
/* Desktop */
.layout {
  display: grid;
  grid-template-columns: minmax(400px, 480px) 1fr;
  gap: 64px;
  align-items: center;
  min-height: 100vh;
  padding: 40px 64px;
}

/* Tablet */
@media (max-width: 1023px) {
  .layout {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    padding: 32px;
  }
}

/* Mobile */
@media (max-width: 767px) {
  .layout {
    grid-template-columns: 1fr;
    padding: 24px 16px;
  }
  
  .illustration {
    display: none;
  }
}
```

---

## 🎭 Ícones

### Biblioteca Recomendada

Usar **Lucide React** para consistência com o design.

```bash
npm install lucide-react
```

### Ícones Utilizados

|Contexto|Ícone Lucide|Tamanho|
|---|---|---|
|Campo Nome|`User`|20px|
|Campo Cargo|`Briefcase`|20px|
|Campo Telefone|`Smartphone`|20px|
|Campo Email|`Mail`|20px|
|Botão Download|`Download`|20px|
|Botão Copiar|`Copy`|20px|

### Implementação

```jsx
import { User, Briefcase, Smartphone, Mail, Download, Copy } from 'lucide-react';

// Nos inputs
<User size={20} className="text-gray-400" />

// Nos botões
<Download size={20} className="text-white" />
```

---

## ✨ Animações e Transições

### Transições Padrão

```css
/* Transição suave para interações */
.transition-default {
  transition: all 0.2s ease;
}

/* Transição para cores/backgrounds */
.transition-colors {
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

/* Transição para transformações */
.transition-transform {
  transition: transform 0.1s ease;
}
```

### Animação de Loading

```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

.animate-pulse {
  animation: pulse 2s ease-in-out infinite;
}
```

### Animação de Entrada (Card)

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.4s ease-out;
}
```

---

## 📋 Estados da Aplicação

### Estado 1: Formulário Vazio

- Todos os inputs com placeholder visível
- Ícones na cor `#9CA3AF`
- Botão "Gerar Assinatura" **desabilitado** (cinza)

### Estado 2: Formulário Preenchido

- Inputs com texto digitado na cor `#1A1A1A`
- Ícones podem manter a cor ou ficar verdes quando focados
- Botão "Gerar Assinatura" **ativo** (verde)

### Estado 3: Carregando

- Spinner centralizado
- Texto "GERANDO SUA ASSINATURA..." com tracking expandido
- Logo Magie no rodapé do card

### Estado 4: Assinatura Pronta

- Título de sucesso
- Preview da assinatura em card com borda
- Dois botões de ação lado a lado

---

## 📁 Estrutura de Arquivos CSS/Tailwind

```
src/
├── styles/
│   ├── globals.css          # Reset, variáveis CSS, @font-face
│   ├── components/
│   │   ├── button.css       # Estilos dos botões
│   │   ├── input.css        # Estilos dos inputs
│   │   ├── card.css         # Estilos do card container
│   │   └── spinner.css      # Animação de loading
│   └── utilities.css        # Classes utilitárias customizadas
```

---

## 🔤 Textos da Interface (Copy)

|Contexto|Texto|
|---|---|
|Título do formulário|GERADOR DE ASSINATURA|
|Label Nome|Nome completo|
|Placeholder Nome|Nome completo|
|Label Cargo|Cargo|
|Placeholder Cargo|Cargo|
|Label Telefone|Número de telefone|
|Placeholder Telefone|+55 (31) 99999-9999|
|Label Email|E-mail profissional|
|Placeholder Email|email@magie.com.br|
|Botão gerar|Gerar Assinatura|
|Loading|GERANDO SUA ASSINATURA...|
|Título sucesso|Sua assinatura digital Magie está pronta!|
|Botão download|Fazer download|
|Botão copiar|Copiar assinatura|

---

## ✅ Checklist de Implementação Visual

- [ ] Fonte Figtree importada e aplicada
- [ ] Cores do design system implementadas
- [ ] Inputs com ícones posicionados corretamente
- [ ] Estados de foco com borda verde
- [ ] Botão desabilitado quando formulário incompleto
- [ ] Animação de loading com spinner
- [ ] Preview da assinatura estilizado
- [ ] Botões de ação lado a lado
- [ ] Responsividade em todos os breakpoints
- [ ] Transições suaves em interações