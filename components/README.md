# Componentes de UI

Este projeto possui um conjunto completo de componentes reutilizáveis para interfaces de usuário.

## Componentes Disponíveis

### 1. Input
Componente de entrada de texto com variantes e estados.

```jsx
import { Input } from '@/components';

// Uso básico
<Input 
  value={value}
  onChange={onChange}
  placeholder="Digite aqui..."
/>

// Com label e validação
<Input 
  label="Email"
  type="email"
  value={email}
  onChange={setEmail}
  required
  error={errorMessage}
  variant="form"
/>

// Com ícone
<Input 
  icon={<SearchIcon />}
  placeholder="Buscar..."
  variant="search"
/>
```

### 2. SearchBar
Barra de pesquisa com ícone e botão de limpar.

```jsx
import { SearchBar } from '@/components';

<SearchBar
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  placeholder="Pesquisar..."
  onClear={() => setSearchTerm('')}
/>
```

### 3. Select
Select customizado com opções flexíveis.

```jsx
import { Select } from '@/components';

<Select
  label="Status"
  value={status}
  onChange={(e) => setStatus(e.target.value)}
  options={[
    { value: 'active', label: 'Ativo' },
    { value: 'inactive', label: 'Inativo' }
  ]}
  variant="form"
/>
```

### 4. Combo
ComboBox com busca e navegação por teclado.

```jsx
import { Combo } from '@/components';

<Combo
  label="Categoria"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  options={categories}
  searchable={true}
  clearable={true}
  placeholder="Selecione ou busque..."
  variant="form"
/>
```

### 5. Textarea
Área de texto com controles de redimensionamento.

```jsx
import { Textarea } from '@/components';

<Textarea
  label="Descrição"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  rows={4}
  maxLength={500}
  resize="vertical"
  variant="form"
/>
```

### 6. DataGrid
Tabela de dados responsiva e configurável.

```jsx
import { DataGrid } from '@/components';

const columns = [
  {
    key: 'name',
    title: 'Nome',
    minWidth: '200px'
  },
  {
    key: 'status',
    title: 'Status',
    render: (value) => (
      <span className={value ? 'active' : 'inactive'}>
        {value ? 'Ativo' : 'Inativo'}
      </span>
    )
  }
];

<DataGrid
  columns={columns}
  data={tableData}
  loading={isLoading}
  emptyMessage="Nenhum dado encontrado"
  onRowClick={(row) => console.log(row)}
/>
```

## Características dos Componentes

### ✅ Recursos Comuns
- **Acessibilidade**: Suporte a navegação por teclado e screen readers
- **Responsividade**: Adaptáveis a diferentes tamanhos de tela
- **Temas**: Variantes (default, form) para diferentes contextos
- **Validação**: Estados de erro com mensagens personalizadas
- **TypeScript Ready**: Preparados para TypeScript

### ✅ Estilos Uniformes
- Design system consistente
- Cores e espaçamentos padronizados
- Animações e transições suaves
- Estados hover, focus e disabled

### ✅ Funcionalidades Avançadas

#### Input
- Tipos múltiplos (text, email, password, number, date)
- Ícones integrados
- Estados de validação

#### SearchBar
- Botão de limpar automático
- Ícone de busca integrado
- Eventos de teclado

#### Select
- Ícone dropdown animado
- Opções flexíveis (array de objetos ou strings)
- Placeholder customizável

#### Combo
- Busca em tempo real
- Navegação por setas do teclado
- Seleção por Enter/clique
- Opção de limpar seleção
- Scroll otimizado para muitas opções

#### Textarea
- Controle de redimensionamento
- Contador de caracteres
- Auto-resize opcional

#### DataGrid
- Colunas configuráveis
- Renderizadores customizados
- Estados de loading e vazio
- Scroll horizontal para responsividade
- Ordenação e filtros

## Como Usar

1. **Importar componentes**:
```jsx
import { Input, Select, Combo, DataGrid } from '@/components';
```

2. **Usar em formulários**:
```jsx
const MyForm = () => {
  const [formData, setFormData] = useState({});
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form>
      <Input 
        label="Nome"
        name="name"
        value={formData.name}
        onChange={handleChange}
        variant="form"
      />
      
      <Combo
        label="Categoria"
        name="category"
        value={formData.category}
        onChange={handleChange}
        options={categories}
        searchable
        variant="form"
      />
    </form>
  );
};
```

## Personalização

Todos os componentes aceitam `className` para personalização adicional:

```jsx
<Input 
  className="minha-classe-customizada"
  // outras props...
/>
```

Os estilos podem ser sobrescritos via CSS Modules ou styled-components.
