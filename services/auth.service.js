// services/auth.service.js - Serviço de autenticação

import { BaseService } from './base.service';

class AuthService extends BaseService {
  constructor() {
    super('/auth'); // Endpoint base para autenticação
  }

  async login(email, password) {
    const response = await this.post('/login', { email, password });
    
    if (response.token) {
      localStorage.setItem('token', response.token);
      
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
      }
    }
    
    return response;
  }

  async register(userData) {
    return this.post('/register', userData);
  }

  async logout() {
    // Limpeza local
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Caso a API tenha endpoint para logout
    try {
      await this.post('/logout');
    } catch (error) {
      console.log('Logout apenas local');
    }
    
    return { success: true };
  }

  async getCurrentUser() {
    return this.get('/me');
  }

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }

  getUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
}

export default new AuthService();
