# Componente de Tabela

Um componente de tabela customizável e reutilizável com recursos de ordenação e paginação para o Gamification Admin.

## Características

- ✅ Ordenação por coluna
- ✅ Paginação automática
- ✅ Customização visual (listrada, com bordas, compacta)
- ✅ Renderização customizada de células
- ✅ Estilo responsivo
- ✅ Mensagem de tabela vazia
- ✅ Compatível com temas claros e escuros

## Uso Básico

```jsx
import { Table } from '@/components';

// Definição de colunas
const columns = [
  {
    field: 'id',         // Campo nos dados
    header: 'ID',        // Título da coluna
    sortable: true,      // Permite ordenação
  },
  {
    field: 'name',
    header: 'Nome',
    sortable: true,
  },
  {
    field: 'status',
    header: 'Status',
    sortable: true,
    // Renderização personalizada
    render: (row) => (
      <span className={row.isActive ? 'active' : 'inactive'}>
        {row.isActive ? 'Ativo' : 'Inativo'}
      </span>
    )
  },
];

// Dados
const data = [
  { id: 1, name: 'João', isActive: true },
  { id: 2, name: 'Maria', isActive: false },
];

// Componente
function MyComponent() {
  return (
    <Table
      data={data}
      columns={columns}
      itemsPerPage={10}
      defaultSort="name"
      defaultSortDirection={true} // ascendente
      onRowClick={(row) => console.log('Linha clicada:', row)}
    />
  );
}
```

## Propriedades

| Propriedade | Tipo | Padrão | Descrição |
|-------------|------|--------|-----------|
| `data` | Array | `[]` | Dados a serem exibidos na tabela |
| `columns` | Array | `[]` | Definição das colunas (detalhes abaixo) |
| `itemsPerPage` | Number | `10` | Número de itens por página |
| `showPagination` | Boolean | `true` | Exibir controles de paginação |
| `defaultSort` | String | `null` | Campo padrão para ordenação |
| `defaultSortDirection` | Boolean | `true` | Direção padrão (true = asc, false = desc) |
| `onRowClick` | Function | `null` | Função executada ao clicar em uma linha |
| `striped` | Boolean | `true` | Linhas zebradas |
| `hoverable` | Boolean | `true` | Destacar linha ao passar o mouse |
| `bordered` | Boolean | `true` | Adicionar borda à tabela |
| `compact` | Boolean | `false` | Modo compacto |
| `emptyMessage` | String | `"Nenhum dado encontrado"` | Mensagem quando não houver dados |

## Definição de Colunas

Cada coluna é um objeto com as seguintes propriedades:

| Propriedade | Tipo | Obrigatório | Descrição |
|-------------|------|------------|-----------|
| `field` | String | Sim | O campo no objeto de dados que esta coluna representa |
| `header` | String | Sim | Texto do cabeçalho da coluna |
| `sortable` | Boolean | Não | Se a coluna permite ordenação (padrão: `true`) |
| `render` | Function | Não | Função para renderização personalizada da célula `(row) => ReactNode` |
| `className` | String | Não | Classes CSS adicionais para a célula |
| `style` | Object | Não | Estilos inline para a célula |

## Exemplos

### Tabela com Ações

```jsx
const columns = [
  // outras colunas...
  {
    field: 'actions',
    header: 'Ações',
    sortable: false,
    render: (row) => (
      <div className="action-buttons">
        <Button 
          color="primary" 
          size="sm" 
          icon="visibility"
          onClick={(e) => {
            e.stopPropagation(); // Evita acionar o onRowClick
            viewItem(row);
          }} 
        />
        <Button 
          color="accent" 
          size="sm" 
          icon="edit"
          onClick={(e) => {
            e.stopPropagation();
            editItem(row);
          }} 
        />
        <Button 
          color="danger" 
          size="sm" 
          icon="delete"
          onClick={(e) => {
            e.stopPropagation();
            deleteItem(row);
          }} 
        />
      </div>
    )
  }
];
```

### Células com Formatação Condicional

```jsx
const columns = [
  {
    field: 'score',
    header: 'Pontuação',
    render: (row) => {
      let className = '';
      if (row.score >= 90) className = 'high-score';
      else if (row.score >= 70) className = 'medium-score';
      else className = 'low-score';
      
      return <span className={className}>{row.score}</span>;
    }
  }
];
```

### Renderização de Imagens

```jsx
const columns = [
  {
    field: 'avatar',
    header: 'Foto',
    render: (row) => (
      <img 
        src={row.avatar || '/placeholder.png'} 
        alt={`Avatar de ${row.name}`}
        className="avatar-image"
        width="32"
        height="32"
      />
    )
  }
];
```

## Customização Visual

O componente usa variáveis CSS para cores que seguem o esquema de cores do sistema. Para personalizar o visual da tabela, você pode modificar as seguintes variáveis no seu CSS global:

```css
:root {
  --surface-1: #ffffff;
  --surface-2: #f5f5f5;
  --surface-3: #e0e0e0;
  --surface-4: #d0d0d0;
  --text-1: #212121;
  --text-2: #757575;
}

/* Para modo escuro */
@media (prefers-color-scheme: dark) {
  :root {
    --surface-1: #121212;
    --surface-2: #1e1e1e;
    --surface-3: #2a2a2a;
    --surface-4: #363636;
    --text-1: #e0e0e0;
    --text-2: #a0a0a0;
  }
}
```
