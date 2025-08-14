// Schemas compartilhados entre frontend e backend
// Use este arquivo como referência para manter consistência

export const USER_SCHEMA = {
  id: 'number',
  email: 'string',
  name: 'string', 
  points: 'number',
  level: 'number',
  isActive: 'boolean',
  isAdmin: 'boolean',
  avatar: 'string|null',
  department: 'object', // DEPARTMENT_SCHEMA
  departmentId: 'number',
  teams: 'array[object]', // TEAM_SCHEMA[]
  createdAt: 'datetime',
  updatedAt: 'datetime'
};

export const TASK_SCHEMA = {
  id: 'number',
  title: 'string',
  description: 'string',
  category: 'string', // onboarding, profile, challenge, achievement, general
  points: 'number',
  difficulty: 'string', // easy, medium, hard
  isActive: 'boolean',
  dueDate: 'datetime|null',
  requirements: 'array[string]',
  completions: 'number',
  totalUsers: 'number',
  departmentId: 'number|null', // Tarefa específica para departamento
  teamId: 'number|null', // Tarefa específica para time
  createdAt: 'datetime',
  updatedAt: 'datetime'
};

export const DEPARTMENT_SCHEMA = {
  id: 'number',
  name: 'string',
  description: 'string',
  isActive: 'boolean',
  users: 'array[object]', // USER_SCHEMA[]
  createdAt: 'datetime',
  updatedAt: 'datetime'
};

export const TEAM_SCHEMA = {
  id: 'number',
  name: 'string',
  description: 'string',
  departmentId: 'number|null',
  department: 'object|null', // DEPARTMENT_SCHEMA
  users: 'array[object]', // USER_SCHEMA[]
  isActive: 'boolean',
  createdAt: 'datetime',
  updatedAt: 'datetime'
};

export const CATEGORY_SCHEMA = {
  id: 'string',
  name: 'string',
  color: 'string', // hex color
  description: 'string'
};

export const AUTH_SCHEMA = {
  token: 'string',
  user: 'object', // USER_SCHEMA
  expiresAt: 'datetime'
};

export const DASHBOARD_STATS_SCHEMA = {
  totalUsers: 'number',
  activeUsers: 'number',
  totalTasks: 'number',
  activeTasks: 'number',
  totalPoints: 'number',
  completedTasks: 'number',
  totalAchievements: 'number',
  totalChallenges: 'number'
};

// Validation functions
export const validateUser = (user) => {
  return (
    typeof user.id === 'number' &&
    typeof user.email === 'string' &&
    typeof user.name === 'string' &&
    typeof user.points === 'number' &&
    typeof user.level === 'number' &&
    typeof user.isActive === 'boolean'
  );
};

export const validateTask = (task) => {
  const validCategories = ['onboarding', 'profile', 'challenge', 'achievement', 'general'];
  const validDifficulties = ['easy', 'medium', 'hard'];
  
  return (
    typeof task.id === 'number' &&
    typeof task.title === 'string' &&
    typeof task.description === 'string' &&
    validCategories.includes(task.category) &&
    typeof task.points === 'number' &&
    validDifficulties.includes(task.difficulty) &&
    typeof task.isActive === 'boolean' &&
    Array.isArray(task.requirements)
  );
};

// Default values
export const DEFAULT_USER = {
  id: null,
  email: '',
  name: '',
  points: 0,
  level: 1,
  isActive: true,
  isAdmin: false,
  avatar: null,
  department: null,
  departmentId: null,
  teams: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

export const DEFAULT_TASK = {
  id: null,
  title: '',
  description: '',
  category: 'general',
  points: 10,
  difficulty: 'easy',
  isActive: true,
  dueDate: null,
  requirements: [],
  completions: 0,
  totalUsers: 0,
  departmentId: null,
  teamId: null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

export const TASK_CATEGORIES = [
  { id: 'onboarding', name: 'Integração', color: '#3b82f6' },
  { id: 'profile', name: 'Perfil', color: '#10b981' },
  { id: 'challenge', name: 'Desafios', color: '#f59e0b' },
  { id: 'achievement', name: 'Conquistas', color: '#8b5cf6' },
  { id: 'general', name: 'Geral', color: '#6b7280' }
];

export const DEPARTMENTS = [
  {
    id: 1,
    name: 'AÇOUGUE',
    description: 'Departamento responsável pelo açougue e carnes',
    isActive: true,
    color: '#dc2626'
  },
  {
    id: 2,
    name: 'REPOSITOR',
    description: 'Departamento de reposição de produtos',
    isActive: true,
    color: '#059669'
  },
  {
    id: 3,
    name: 'CAIXAS',
    description: 'Departamento de operadores de caixa e atendimento',
    isActive: true,
    color: '#0891b2'
  },
  {
    id: 4,
    name: 'ESTOQUE',
    description: 'Departamento de controle e gestão de estoque',
    isActive: true,
    color: '#7c3aed'
  },
  {
    id: 5,
    name: 'COMPRAS',
    description: 'Departamento de compras e negociação com fornecedores',
    isActive: true,
    color: '#ea580c'
  },
  {
    id: 6,
    name: 'ADM',
    description: 'Departamento administrativo e gestão geral',
    isActive: true,
    color: '#1f2937'
  },
  {
    id: 7,
    name: 'FINANCEIRO',
    description: 'Departamento financeiro e contabilidade',
    isActive: true,
    color: '#065f46'
  },
  {
    id: 8,
    name: 'DESENVOLVEDORES',
    description: 'Departamento de desenvolvimento de sistemas',
    isActive: true,
    color: '#7c2d12'
  },
  {
    id: 9,
    name: 'GERENTES',
    description: 'Departamento de gerência e supervisão',
    isActive: true,
    color: '#92400e'
  }
];

export const TEAMS = [
  {
    id: 1,
    name: 'Time Açougue Manhã',
    description: 'Equipe do açougue turno manhã',
    departmentId: 1,
    isActive: true
  },
  {
    id: 2,
    name: 'Time Açougue Tarde',
    description: 'Equipe do açougue turno tarde',
    departmentId: 1,
    isActive: true
  },
  {
    id: 3,
    name: 'Repositores FLV',
    description: 'Time responsável por frutas, legumes e verduras',
    departmentId: 2,
    isActive: true
  },
  {
    id: 4,
    name: 'Repositores Secos',
    description: 'Time responsável por produtos secos e mercearia',
    departmentId: 2,
    isActive: true
  },
  {
    id: 5,
    name: 'Caixas Express',
    description: 'Operadores de caixa rápido',
    departmentId: 3,
    isActive: true
  },
  {
    id: 6,
    name: 'Caixas Convencional',
    description: 'Operadores de caixa convencional',
    departmentId: 3,
    isActive: true
  },
  {
    id: 7,
    name: 'Controle de Estoque',
    description: 'Equipe de controle e inventário',
    departmentId: 4,
    isActive: true
  },
  {
    id: 8,
    name: 'Recebimento',
    description: 'Equipe de recebimento de mercadorias',
    departmentId: 4,
    isActive: true
  },
  {
    id: 9,
    name: 'Compradores',
    description: 'Equipe de negociação e compras',
    departmentId: 5,
    isActive: true
  },
  {
    id: 10,
    name: 'Análise de Preços',
    description: 'Equipe de análise de preços e mercado',
    departmentId: 5,
    isActive: true
  },
  {
    id: 11,
    name: 'Administrativo',
    description: 'Equipe administrativa geral',
    departmentId: 6,
    isActive: true
  },
  {
    id: 12,
    name: 'RH',
    description: 'Recursos humanos',
    departmentId: 6,
    isActive: true
  },
  {
    id: 13,
    name: 'Contas a Pagar',
    description: 'Equipe de contas a pagar',
    departmentId: 7,
    isActive: true
  },
  {
    id: 14,
    name: 'Contas a Receber',
    description: 'Equipe de contas a receber',
    departmentId: 7,
    isActive: true
  },
  {
    id: 15,
    name: 'Dev Frontend',
    description: 'Desenvolvedores frontend',
    departmentId: 8,
    isActive: true
  },
  {
    id: 16,
    name: 'Dev Backend',
    description: 'Desenvolvedores backend',
    departmentId: 8,
    isActive: true
  },
  {
    id: 17,
    name: 'Gerência Geral',
    description: 'Gerentes de área',
    departmentId: 9,
    isActive: true
  },
  {
    id: 18,
    name: 'Supervisores',
    description: 'Supervisores de turno',
    departmentId: 9,
    isActive: true
  }
];

// Business rules
export const BUSINESS_RULES = {
  points: {
    minimum: 10,
    maximum: 500,
    levelThreshold: 1000 // pontos necessários para subir de nível
  },
  difficulties: {
    easy: { min: 10, max: 50 },
    medium: { min: 51, max: 200 },
    hard: { min: 201, max: 500 }
  },
  validation: {
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    nameMinLength: 2,
    titleMinLength: 5,
    descriptionMinLength: 10
  }
};
