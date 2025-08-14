# Backend Integration Guide

## 🎯 Como Integrar com Backend

### 1. **Configuração Inicial**

```bash
# No diretório raiz do projeto
mkdir backend
cd backend
npm init -y
npm install express cors helmet morgan dotenv jsonwebtoken bcryptjs
npm install -D nodemon
```

### 2. **Estrutura Backend Recomendada**

```
backend/
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── tasks.js
│   └── app.js
├── package.json
└── .env
```

### 3. **Exemplo de Server Express**

```javascript
// backend/src/app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const taskRoutes = require('./routes/tasks');

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:3001', // Frontend URL
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

// Health check para o agente
app.get('/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Context para o agente
app.get('/api/agent/context', (req, res) => {
  res.json({
    endpoints: [
      'GET /api/users',
      'POST /api/users', 
      'PUT /api/users/:id',
      'DELETE /api/users/:id',
      'GET /api/tasks',
      'POST /api/tasks',
      'PUT /api/tasks/:id',
      'DELETE /api/tasks/:id'
    ],
    schemas: {
      user: {
        id: 'number',
        email: 'string',
        name: 'string',
        points: 'number',
        level: 'number',
        isActive: 'boolean'
      },
      task: {
        id: 'number',
        title: 'string',
        description: 'string',
        category: 'string',
        points: 'number',
        difficulty: 'string',
        isActive: 'boolean'
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Backend rodando na porta ${PORT}`);
});
```

### 4. **Controller de Usuários**

```javascript
// backend/src/controllers/userController.js
const users = []; // Substituir por database

const getUsers = (req, res) => {
  res.json({
    success: true,
    data: users,
    total: users.length
  });
};

const createUser = (req, res) => {
  const { email, name, points = 0, level = 1, isActive = true } = req.body;
  
  const newUser = {
    id: Date.now(),
    email,
    name,
    points,
    level,
    isActive,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    data: newUser,
    message: 'Usuário criado com sucesso'
  });
};

const updateUser = (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === parseInt(id));
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuário não encontrado'
    });
  }
  
  users[userIndex] = {
    ...users[userIndex],
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  
  res.json({
    success: true,
    data: users[userIndex],
    message: 'Usuário atualizado com sucesso'
  });
};

const deleteUser = (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === parseInt(id));
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuário não encontrado'
    });
  }
  
  users.splice(userIndex, 1);
  
  res.json({
    success: true,
    message: 'Usuário excluído com sucesso'
  });
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser
};
```

### 5. **Atualizar Frontend para Detectar Backend**

```javascript
// lib/apiService.js - Melhorar detecção
class ApiService {
  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    this.isBackendOnline = false;
    this.checkBackendHealth();
  }

  async checkBackendHealth() {
    try {
      const response = await fetch(`${this.baseURL}/health`);
      if (response.ok) {
        this.isBackendOnline = true;
        console.log('✅ Backend online');
        return true;
      }
    } catch (error) {
      this.isBackendOnline = false;
      console.log('⚠️ Backend offline, usando dados mock');
      return false;
    }
  }

  async makeRequest(endpoint, options = {}) {
    // Verificar saúde do backend periodicamente
    if (!this.isBackendOnline) {
      await this.checkBackendHealth();
    }

    if (this.isBackendOnline) {
      try {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.getToken()}`,
            ...options.headers
          }
        });

        if (response.ok) {
          return response.json();
        }
      } catch (error) {
        console.warn('Backend falhou, voltando para mock:', error);
        this.isBackendOnline = false;
      }
    }

    // Fallback para mock
    return this.handleMockRequest(endpoint, options);
  }
}
```

### 6. **Scripts de Desenvolvimento**

```json
// package.json - adicionar scripts
{
  "scripts": {
    "dev": "next dev --port 3001",
    "backend": "cd backend && npm run dev",
    "dev:full": "concurrently \"npm run backend\" \"npm run dev\"",
    "sync": "node scripts/sync-backend.js"
  }
}
```

### 7. **Script de Sincronização**

```javascript
// scripts/sync-backend.js
const fs = require('fs');
const path = require('path');

const checkBackend = async () => {
  try {
    const response = await fetch('http://localhost:3000/health');
    return response.ok;
  } catch {
    return false;
  }
};

const syncMockData = async () => {
  const isOnline = await checkBackend();
  
  if (isOnline) {
    console.log('🔄 Sincronizando dados com backend...');
    
    // Buscar dados do backend
    const users = await fetch('http://localhost:3000/api/users').then(r => r.json());
    const tasks = await fetch('http://localhost:3000/api/tasks').then(r => r.json());
    
    // Atualizar arquivos mock
    const mockData = {
      users: users.data || [],
      tasks: tasks.data || [],
      lastSync: new Date().toISOString()
    };
    
    fs.writeFileSync(
      path.join(__dirname, '../lib/mockData.json'),
      JSON.stringify(mockData, null, 2)
    );
    
    console.log('✅ Dados sincronizados!');
  } else {
    console.log('⚠️ Backend offline, mantendo dados mock atuais');
  }
};

syncMockData();
```

## 🔧 **Configuração do Workspace para o Agente**

### 1. **VSCode Settings**

```json
// .vscode/settings.json
{
  "files.associations": {
    "*.md": "markdown"
  },
  "search.include": {
    "docs/**": true,
    "lib/**": true,
    "hooks/**": true,
    "backend/src/**": true
  },
  "copilot.chat.contextFiles": [
    "docs/agent-context.md",
    "docs/backend-integration.md",
    "lib/schemas.js",
    "lib/apiService.js"
  ]
}
```

### 2. **Environment Variables**

```bash
# .env.local (Frontend)
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_MOCK_MODE=auto

# .env (Backend)
NODE_ENV=development
PORT=3000
JWT_SECRET=your-jwt-secret-key
DB_URL=postgresql://localhost:5432/gamification
```

## 🚀 **Quick Start**

1. **Instalar dependências**:
   ```bash
   npm install concurrently
   ```

2. **Rodar full stack**:
   ```bash
   npm run dev:full
   ```

3. **Verificar saúde**:
   - Frontend: http://localhost:3001
   - Backend: http://localhost:3000/health
   - Context: http://localhost:3000/api/agent/context

## 📝 **Para o Agente**

- **Sempre verificar** `/health` antes de fazer requisições
- **Usar dados mock** como fallback confiável  
- **Documentar mudanças** em `docs/agent-context.md`
- **Manter schemas** sincronizados em `lib/schemas.js`
- **Testar full stack** antes de implementar features complexas
