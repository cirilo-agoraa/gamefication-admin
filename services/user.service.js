// services/user.service.js - Serviço para gerenciamento de usuários

import { BaseService } from './base.service';

class UserService extends BaseService {
  constructor() {
    super('/users'); // Endpoint base para usuários
  }

  // Métodos principais (CRUD)
  async getAll() {
    return this.get();
  }

  async getById(id) {
    return this.get(`/${id}`);
  }

  async create(userData) {
    return this.post('', userData);
  }

  async update(id, userData) {
    return this.put(`/${id}`, userData);
  }

  async delete(id) {
    return this.delete(`/${id}`);
  }

  // Métodos específicos para gamificação
  async getPlayers() {
    return this.get('/players');
  }

  async addPoints(userId, points, reason) {
    return this.post(`/${userId}/points/add`, { points, reason });
  }

  async removePoints(userId, points, reason) {
    return this.post(`/${userId}/points/remove`, { points, reason });
  }

  async getPointsHistory(userId) {
    return this.get(`/${userId}/points/history`);
  }

  async getLeaderboard() {
    return this.get('/leaderboard');
  }
}

export default new UserService();
