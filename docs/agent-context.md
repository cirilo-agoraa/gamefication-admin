# Contexto do Sistema de Gamificação - Agent Documentation

## 📋 Estado Atual do Projeto

### Frontend (Implementado)
- **Framework**: Next.js 15.4.6 com Turbopack
- **React**: 19.1.0
- **Autenticação**: JWT com localStorage
- **Roteamento**: App Router
- **Port**: 3001

### Backend (Planejado)
- **Framework**: Node.js/Express
- **Database**: PostgreSQL
- **Port**: 3000
- **Status**: Em desenvolvimento

## 🔗 API Endpoints

### Autenticação
- `POST /api/auth/login` - Login do usuário
- `POST /api/auth/logout` - Logout do usuário
- `GET /api/auth/me` - Dados do usuário logado

### Usuários
- `GET /api/users` - Listar todos os usuários
- `GET /api/users/:id` - Buscar usuário específico
- `POST /api/users` - Criar novo usuário
- `PUT /api/users/:id` - Atualizar usuário
- `DELETE /api/users/:id` - Excluir usuário

### Tarefas
- `GET /api/tasks` - Listar todas as tarefas
- `GET /api/tasks/:id` - Buscar tarefa específica
- `POST /api/tasks` - Criar nova tarefa
- `PUT /api/tasks/:id` - Atualizar tarefa
- `DELETE /api/tasks/:id` - Excluir tarefa
- `POST /api/tasks/:id/complete` - Marcar tarefa como completa
- `GET /api/tasks/user/:userId` - Tarefas de um usuário
- `GET /api/tasks/categories` - Categorias disponíveis

### Dashboard
- `GET /api/dashboard/stats` - Estatísticas do dashboard

## 📊 Schemas de Dados

### User Schema
```javascript
{
  id: number,
  email: string,
  name: string,
  points: number,
  level: number,
  isActive: boolean,
  avatar: string | null,
  createdAt: datetime,
  updatedAt: datetime
}
```

### Task Schema
```javascript
{
  id: number,
  title: string,
  description: string,
  category: string, // 'onboarding' | 'profile' | 'challenge' | 'achievement' | 'general'
  points: number,
  difficulty: string, // 'easy' | 'medium' | 'hard'
  isActive: boolean,
  dueDate: datetime | null,
  requirements: string[],
  completions: number,
  totalUsers: number,
  createdAt: datetime,
  updatedAt: datetime
}
```

### Category Schema
```javascript
{
  id: string,
  name: string,
  color: string,
  description: string
}
```

## 🎭 Dados Mock Ativos

### Usuários
- **Total**: 47 usuários simulados
- **Ativos**: 43 usuários
- **Níveis**: 1-15
- **Pontos**: 0-5000

### Tarefas
- **Total**: 5 tarefas de exemplo
- **Categorias**: Integração, Perfil, Desafios, Conquistas, Geral
- **Pontos**: 50-500 por tarefa
- **Dificuldades**: Fácil, Médio, Difícil

### Categorias
```javascript
[
  { id: 'onboarding', name: 'Integração', color: '#3b82f6' },
  { id: 'profile', name: 'Perfil', color: '#10b981' },
  { id: 'challenge', name: 'Desafios', color: '#f59e0b' },
  { id: 'achievement', name: 'Conquistas', color: '#8b5cf6' },
  { id: 'general', name: 'Geral', color: '#6b7280' }
]
```

## ⚙️ Configurações

### Environment Variables
```bash
# Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_MOCK_MODE=true

# Backend (.env) - Planejado
DATABASE_URL=postgresql://user:pass@localhost:5432/gamification
JWT_SECRET=your-secret-key
PORT=3000
```

## 🔄 Sistema de Fallback

### Estratégia Atual
1. **Tentar API real** - Fazer requisição para backend
2. **Fallback automático** - Usar dados mock se API falhar
3. **Feedback visual** - Indicar quando está usando mock
4. **Sincronização** - Quando backend voltar, sincronizar dados

### Arquivos Chave
- `/lib/apiService.js` - Gerenciamento de API
- `/hooks/useFetch.js` - Hooks para requisições
- `/hooks/useAuthGuard.js` - Proteção de rotas

## 🎯 Regras de Negócio

### Pontuação
- **Mínimo**: 10 pontos por tarefa
- **Máximo**: 500 pontos por tarefa
- **Níveis**: Calculado a cada 1000 pontos

### Status de Tarefas
- **Ativa**: Disponível para completar
- **Inativa**: Não disponível
- **Completada**: Usuário já fez

### Dificuldades
- **Fácil**: 10-50 pontos
- **Médio**: 51-200 pontos
- **Difícil**: 201-500 pontos

## 🛠️ Ferramentas de Desenvolvimento

### Scripts Disponíveis
- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção

### Estrutura de Pastas
```
/app/
  ├── login/           # Página de login
  ├── dashboard/       # Dashboard principal
  ├── users/          # CRUD de usuários
  └── tasks/          # CRUD de tarefas
/lib/
  └── apiService.js   # Serviço de API
/hooks/
  ├── useFetch.js     # Hook de requisições
  └── useAuthGuard.js # Proteção de rotas
```

## 🔮 Próximos Passos

### Backend Development
1. Criar API Express.js
2. Configurar PostgreSQL
3. Implementar autenticação JWT
4. Criar endpoints CRUD
5. Sincronizar com frontend

### Features Planejadas
1. Sistema de conquistas/badges
2. Ranking de usuários
3. Relatórios e analytics
4. Notificações em tempo real
5. Sistema de recompensas

## 📝 Notas para o Agente

- **Mock Data**: Sempre funcional, use como fallback
- **API Integration**: Priorize tentativa de API real
- **Error Handling**: Implementar feedback visual
- **Loading States**: Sempre mostrar carregamento
- **Responsive Design**: Mobile-first approach
- **Security**: JWT em localStorage, validação de rotas
