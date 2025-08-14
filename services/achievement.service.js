// services/achievement.service.js - Serviço para conquistas

import { BaseService } from './base.service';

class AchievementService extends BaseService {
  constructor() {
    super('/achievements'); // Endpoint base para conquistas
  }

  // Métodos principais (CRUD)
  async getAll() {
    return this.get();
  }

  async getById(id) {
    return this.get(`/${id}`);
  }

  async create(achievementData) {
    return this.post('', achievementData);
  }

  async update(id, achievementData) {
    return this.put(`/${id}`, achievementData);
  }

  async delete(id) {
    return this.delete(`/${id}`);
  }

  // Métodos específicos
  async awardToUser(achievementId, userId) {
    return this.post(`/${achievementId}/award`, { userId });
  }

  async getUserAchievements(userId) {
    return this.get(`/user/${userId}`);
  }
}

export default new AchievementService();
