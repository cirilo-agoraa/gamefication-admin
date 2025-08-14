# Button Component

Botão definitivo para uso em todo o projeto, utilizando o sistema de cores padrão.

## Props
- `children`: texto ou conteúdo do botão
- `color`: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'outline' | 'text' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' | 'xl' (default: 'md')
- `icon`: ícone opcional (elemento React)
- `type`: 'button' | 'submit' | 'reset' (default: 'button')
- `disabled`: desabilita o botão
- `onClick`: função de clique
- `circle`: quando true, cria um botão circular (ideal para ícones)
- `variant`: variante alternativa do botão ('outline', 'text')
- `style`: estilos inline
- `className`: classes extras

## Exemplos

### Botão Padrão
```jsx
import Button from '@/components/Button';

<Button color="primary" size="lg" icon={<span>+</span>} onClick={...}>
  Novo Usuário
</Button>
```

### Botão Outline
```jsx
<Button color="outline" onClick={...}>Cancelar</Button>
```

### Botão Texto
```jsx
<Button color="text" onClick={...}>Ver Detalhes</Button>
```

### Botão Circular para Ícones
```jsx
<Button color="primary" circle icon={<span>+</span>} />
```

### Botões de Ação
```jsx
<Button color="success">Aprovar</Button>
<Button color="danger">Excluir</Button>
<Button color="warning">Atenção</Button>
```
