# 🎨 Sistema de Cores Padronizado

## 📋 Visão Geral

Este sistema de cores foi criado baseado no design da **tela de login** para manter consistência visual em toda a aplicação.

## 🎯 Cores Principais

### **Gradiente Primário** (baseado no login)
```css
--primary-start: #1e3c72  /* Azul escuro */
--primary-end: #2a5298    /* Azul médio */
--primary-gradient: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)
```

### **Cores de Estado**
```css
--success: #10b981   /* Verde - sucesso */
--warning: #f59e0b   /* Amarelo - aviso */
--error: #ef4444     /* Vermelho - erro */
--info: #3b82f6      /* Azul claro - info */
```

### **Escala de Cinzas**
```css
--gray-50: #f9fafb   /* Mais claro */
--gray-100: #f3f4f6
--gray-200: #e5e7eb
--gray-300: #d1d5db
--gray-400: #9ca3af
--gray-500: #6b7280
--gray-600: #4b5563
--gray-700: #374151
--gray-800: #1f2937
--gray-900: #111827  /* Mais escuro */
```

## 🖥️ Backgrounds
```css
--bg-primary: white
--bg-secondary: #f9fafb
--bg-tertiary: #f3f4f6
```

## 📝 Textos
```css
--text-primary: #111827   /* Texto principal */
--text-secondary: #4b5563 /* Texto secundário */
--text-muted: #6b7280     /* Texto esmaecido */
```

## 🔲 Bordas
```css
--border-light: #e5e7eb
--border-medium: #d1d5db
--border-strong: #9ca3af
```

## 🌫️ Sombras
```css
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1)
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 8px 25px rgba(30, 60, 114, 0.15)
--shadow-xl: 0 20px 40px rgba(0, 0, 0, 0.1)
```

## 📐 Raios de Borda
```css
--radius-sm: 6px
--radius-md: 8px
--radius-lg: 12px
--radius-xl: 16px
```

## ⚡ Transições
```css
--transition-fast: 0.2s ease
--transition-normal: 0.3s ease
--transition-slow: 0.5s ease
```

## 🚀 Como Usar

### **1. Importar no CSS**
```css
@import '../../styles/colors.css';
```

### **2. Usar as Variáveis**
```css
.myComponent {
  background: var(--primary-gradient);
  color: var(--text-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  transition: var(--transition-normal);
}
```

### **3. Classes Utilitárias**
```css
.bg-primary     /* Background com gradiente primário */
.text-primary   /* Texto cor primária */
.border-light   /* Borda clara */
.shadow-md      /* Sombra média */
```

## 🌙 Dark Mode

O sistema já inclui suporte automático ao **dark mode** baseado na preferência do usuário:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: #1f2937;
    --text-primary: #f3f4f6;
    /* ... outras adaptações */
  }
}
```

## 📱 Componentes Atualizados

### **Loading Component**
- ✅ Usando cores padronizadas
- ✅ Spinner com gradiente primário
- ✅ Estados harmonizados

### **Task Grid**
- ✅ Badges com cores do sistema
- ✅ Bordas e sombras padronizadas
- ✅ Hover effects consistentes

### **Formulários**
- ✅ Inputs com foco na cor primária
- ✅ Botões com gradiente padronizado
- ✅ Estados de erro/sucesso harmonizados

## 🎯 Próximos Passos

1. **Aplicar** em todos os componentes restantes
2. **Documentar** padrões de uso específicos
3. **Criar** tema claro/escuro alternável
4. **Implementar** variações de marca

---

**💡 Dica:** Sempre use as variáveis CSS em vez de cores hardcoded para manter a consistência e facilitar mudanças futuras!
