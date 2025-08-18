const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:2001';

class ApiService {
  constructor() {
    this.baseURL = API_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Adicionar token de autorização se disponível
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      
      // Se o token estiver inválido (401), fazer logout automático
      if (response.status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        throw new Error('Token inválido - redirecionando para login');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return {
        data,
        status: response.status,
        ok: response.ok,
      };
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // Métodos HTTP
  async get(endpoint, options = {}) {
    return this.request(endpoint, { method: 'GET', ...options });
  }

  async post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
      ...options,
    });
  }

  async put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
      ...options,
    });
  }

  async delete(endpoint, options = {}) {
    return this.request(endpoint, { method: 'DELETE', ...options });
  }

  // Métodos específicos para autenticação
  async login(email, password) {
    return this.post('/auth/admin/login', { email, password });
  }

  async logout() {
    // Remove token e dados do usuário do localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  // Métodos específicos para gamificação
  async getUsers() {
    return this.get('/users');
  }

  async getPlayers() {
    return this.get('/admin/players');
  }

  async getUserById(id) {
    return this.get(`/users/${id}`);
  }

  async createUser(userData) {
    return this.post('/users', userData);
  }

  async updateUser(id, userData) {
    return this.put(`/users/${id}`, userData);
  }

  async deleteUser(id) {
    return this.delete(`/users/${id}`);
  }

  async getCurrentUser() {
    return this.get('/users/me');
  }

  async getAchievements() {
    return this.get('/admin/achievements');
  }

  async createAchievement(achievementData) {
    return this.post('/admin/achievements', achievementData);
  }

  async updateAchievement(id, achievementData) {
    return this.put(`/admin/achievements/${id}`, achievementData);
  }

  async deleteAchievement(id) {
    return this.delete(`/admin/achievements/${id}`);
  }

  async getReports() {
    return this.get('/admin/reports');
  }

  async getDashboardStats() {
    return this.get('/admin/dashboard/stats');
  }

  // Métodos para sistema de pontos
  async addPoints(userId, points, reason) {
    return this.post('/admin/points/add', { userId, points, reason });
  }

  async removePoints(userId, points, reason) {
    return this.post('/admin/points/remove', { userId, points, reason });
  }

  async getPointsHistory(userId) {
    return this.get(`/admin/points/history/${userId}`);
  }

  // Métodos para perfil do usuário logado
  async getCurrentUser() {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  }

  async updateCurrentUser(userData) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(userData));
    }
  }

  // Métodos específicos para tarefas
  async getTasks() {
    return this.get('/tasks');
  }

  async getTaskById(id) {
    return this.get(`/tasks/${id}`);
  }

  async createTask(taskData) {
    return this.post('/tasks', taskData);
  }

  async updateTask(id, taskData) {
    return this.put(`/tasks/${id}`, taskData);
  }

  async deleteTask(id) {
    return this.delete(`/tasks/${id}`);
  }

  async completeTask(id, userId) {
    return this.post(`/tasks/${id}/complete`, { userId });
  }

  async getTasksByUser(userId) {
    return this.get(`/tasks/user/${userId}`);
  }

  async getTaskCategories() {
    return this.get('/tasks/categories');
  }
  
  // Departamentos/Categorias
  async getCategories() {
    return this.get('/departments');
  }
  
  async getCategoryById(id) {
    return this.get(`/departments/${id}`);
  }
  
  async createCategory(data) {
    return this.post('/departments', data);
  }
  
  async updateCategory(id, data) {
    return this.put(`/departments/${id}`, data);
  }
  
  async deleteCategory(id) {
    return this.delete(`/departments/${id}`);
  }
}

export default new ApiService();
