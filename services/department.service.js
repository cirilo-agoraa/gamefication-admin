// services/department.service.js - Serviço para departamentos/categorias

import { BaseService } from './base.service';

class DepartmentService extends BaseService {
  constructor() {
    super('/departments'); // Endpoint base para departamentos
  }

  // Métodos principais (CRUD)
  async getAll() {
    return this.get();
  }

  async getById(id) {
    return this.get(`/${id}`);
  }

  async create(departmentData) {
    return this.post('', departmentData);
  }

  async update(id, departmentData) {
    return this.put(`/${id}`, departmentData);
  }

  async delete(id) {
    return this.delete(`/${id}`);
  }
}

export default new DepartmentService();
