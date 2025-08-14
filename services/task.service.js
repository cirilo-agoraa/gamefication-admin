// services/task.service.js - Serviço para tarefas

import { BaseService } from './base.service';

class TaskService extends BaseService {
  constructor() {
    super('/tasks'); // Endpoint base para tarefas
  }

  // Métodos principais (CRUD)
  async getAll() {
    return this.get();
  }

  async getById(id) {
    return this.get(`/${id}`);
  }

  async create(taskData) {
    return this.post('', taskData);
  }

  async update(id, taskData) {
    return this.put(`/${id}`, taskData);
  }

  async delete(id) {
    return this.delete(`/${id}`);
  }

  // Métodos específicos
  async complete(taskId, userId) {
    return this.post(`/${taskId}/complete`, { userId });
  }

  async getByUser(userId) {
    return this.get(`/user/${userId}`);
  }

  async getCategories() {
    return this.get('/categories');
  }
}

export default new TaskService();
