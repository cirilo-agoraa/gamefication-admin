# 🎨 DefaultLayout Component

## 📋 Visão Geral

O **DefaultLayout** é um componente de layout padrão que fornece uma estrutura consistente para todas as páginas do sistema administrativo. Inclui navegação lateral responsiva, header com controles e área de conteúdo.

## 🚀 Funcionalidades

### **📱 Responsividade Completa**
- **Desktop**: Menu lateral sempre visível
- **Tablet**: Menu colapsável com botão hambúrguer
- **Mobile**: Menu full-screen com overlay

### **🎛️ Navegação Inteligente**
- Menu lateral com ícones e descrições
- Indicação visual da página ativa
- Botão hambúrguer animado (transformação em X)
- Fechamento automático do menu no mobile ao navegar

### **🔙 Botão Voltar Inteligente**
- Aparece automaticamente (exceto no dashboard)
- Usa `router.back()` para navegação natural
- Pode ser desabilitado via props

### **👤 Área do Usuário**
- Avatar com inicial do nome
- Informações do usuário logado
- Botão de logout integrado
- Notificações com badge

## 🎯 Como Usar

### **Uso Básico**
```jsx
import { DefaultLayout } from '@/components';

export default function MinhasPagina() {
  return (
    <DefaultLayout title="Título da Página">
      <div>
        {/* Seu conteúdo aqui */}
      </div>
    </DefaultLayout>
  );
}
```

### **Uso Avançado**
```jsx
<DefaultLayout 
  title="Dashboard Principal"
  showBackButton={false}  // Remove botão voltar
>
  <div>
    {/* Conteúdo do dashboard */}
  </div>
</DefaultLayout>
```

## 🎨 Props Disponíveis

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `children` | ReactNode | - | Conteúdo da página |
| `title` | string | "Sistema de Gamificação" | Título exibido no header |
| `showBackButton` | boolean | true | Se deve mostrar botão voltar |

## 🧭 Menu de Navegação

O menu inclui as seguintes seções:

### **📊 Dashboard**
- Visão geral do sistema
- Estatísticas principais
- Ícone: 📊

### **✅ Tarefas**
- Gerenciamento de tarefas
- CRUD completo
- Ícone: ✅

### **👥 Usuários**
- Gerenciamento de usuários
- Perfis e permissões
- Ícone: 👥

### **📈 Relatórios**
- Analytics e relatórios
- Dashboards executivos
- Ícone: 📈

### **⚙️ Configurações**
- Configurações do sistema
- Preferências globais
- Ícone: ⚙️

## 🎨 Estrutura Visual

```
┌─────────────────────────────────────────┐
│ 🎮 GameAdmin    [≡] [←] Título    [🔔][A] │ Header
├─────────────────────────────────────────┤
│ 📊 Dashboard    │                       │
│ ✅ Tarefas      │                       │
│ 👥 Usuários     │    CONTEÚDO DA        │
│ 📈 Relatórios   │    PÁGINA AQUI        │ Main
│ ⚙️ Config       │                       │
│ ─────────────── │                       │
│ [A] Admin       │                       │
│ 🚪 Sair         │                       │
└─────────────────────────────────────────┘
```

## 📱 Breakpoints Responsivos

### **Desktop (> 1024px)**
- Menu lateral fixo (280px)
- Todas as funcionalidades visíveis
- Layout horizontal otimizado

### **Tablet (768px - 1024px)**
- Menu lateral colapsável (240px)
- Botão hambúrguer sempre visível
- Layout adaptativo

### **Mobile (< 768px)**
- Menu full-screen com overlay
- Navegação touch-friendly
- Botões maiores e espaçamento otimizado

### **Mobile Pequeno (< 480px)**
- Menu ocupa 100% da largura
- Interface simplificada
- Elementos condensados

## 🎭 Estados Visuais

### **Menu Estados**
- **Aberto**: Mostra texto e ícones
- **Fechado**: Apenas ícones (desktop)
- **Mobile**: Full-screen com overlay

### **Navegação Ativa**
- Background com gradiente primário
- Texto em branco
- Ícone destacado

### **Hover Effects**
- Transformação suave para a direita
- Mudança de background
- Transições fluidas

## 🎨 Customização de Cores

O layout usa o sistema de cores padronizado:

```css
/* Cores principais */
--primary-gradient: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)
--bg-primary: white
--bg-secondary: #f9fafb
--text-primary: #111827
--border-light: #e5e7eb
```

## ♿ Acessibilidade

### **Navegação por Teclado**
- Foco visível em todos os elementos
- Ordem de tab lógica
- Atalhos de teclado suportados

### **Screen Readers**
- Labels apropriados
- Títulos hierárquicos
- Descrições em ícones

### **Reduced Motion**
- Animações desabilitadas quando solicitado
- Transições respeitam preferências do usuário

## 🔧 Integração com Auth

O layout se integra automaticamente com o sistema de autenticação:

- Exibe informações do usuário logado
- Função de logout integrada
- Redirecionamento automático se não autenticado

## 🚀 Performance

### **Otimizações**
- CSS com variáveis para re-rendering eficiente
- Event listeners otimizados
- Lazy loading de componentes pesados

### **Bundle Size**
- CSS modular e treeshakeable
- Componentes minificados
- Zero dependências externas

---

**💡 Dica:** O DefaultLayout é projetado para ser o único layout necessário no sistema. Todas as páginas devem usá-lo para manter consistência visual e UX.

## 🚨 Troubleshooting

### **Erro CSS Modules**
Se você ver o erro `Selector "*" is not pure`, isso significa que há seletores globais em arquivos `.module.css`. 

**❌ Errado:**
```css
/* Em arquivo.module.css */
* {
  transition: none;
}
```

**✅ Correto:**
```css
/* Em arquivo.module.css - aplicar a classes específicas */
.layout,
.sidebar,
.main {
  transition: none;
}

/* OU em globals.css para regras realmente globais */
```

### **Performance em Mobile**
- Use `transform` em vez de `left/right` para animações
- Backdrop-filter tem melhor performance que blur
- Event listeners são otimizados para touch

### **Navegação**
- O menu fecha automaticamente no mobile ao navegar
- Use `showBackButton={false}` apenas no dashboard
- Rotas são automaticamente detectadas para highlight
