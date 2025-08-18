// services/base.service.js - Classe base para todos os serviços

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:2001';

export class BaseService {
  constructor(resourcePath) {
    this.baseURL = API_URL;
    this.resourcePath = resourcePath;
  }

  getAuthHeader() {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
        ...options.headers,
      },
      ...options,
    };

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

      return data;
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // Métodos de conveniência
  async get(path = '') {
    return this.request(`${this.resourcePath}${path}`);
  }

  async post(path = '', data) {
    return this.request(`${this.resourcePath}${path}`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put(path = '', data) {
    return this.request(`${this.resourcePath}${path}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete(path = '') {
    return this.request(`${this.resourcePath}${path}`, {
      method: 'DELETE',
    });
  }
}
