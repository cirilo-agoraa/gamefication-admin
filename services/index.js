// services/index.js - Arquivo de exportação de todos os serviços

import authService from './auth.service';
import userService from './user.service';
import departmentService from './department.service';
import taskService from './task.service';
import achievementService from './achievement.service';

// Exportar todos os serviços
export {
  authService,
  userService,
  departmentService,
  taskService,
  achievementService
};

// Exportar uma API consolidada para compatibilidade com o código existente
const apiService = {
  // Auth
  login: (email, password) => authService.login(email, password),
  register: (userData) => authService.register(userData),
  logout: () => authService.logout(),
  getCurrentUser: () => authService.getCurrentUser(),
  isAuthenticated: () => authService.isAuthenticated(),
  getUser: () => authService.getUser(),

  // Users
  getUsers: () => userService.getAll(),
  getUserById: (id) => userService.getById(id),
  createUser: (userData) => userService.create(userData),
  updateUser: (id, userData) => userService.update(id, userData),
  deleteUser: (id) => userService.delete(id),
  getPlayers: () => userService.getPlayers(),
  addPoints: (userId, points, reason) => userService.addPoints(userId, points, reason),
  removePoints: (userId, points, reason) => userService.removePoints(userId, points, reason),
  getPointsHistory: (userId) => userService.getPointsHistory(userId),
  getLeaderboard: () => userService.getLeaderboard(),

  // Departments (Categories)
  getCategories: () => departmentService.getAll(),
  getCategoryById: (id) => departmentService.getById(id),
  createCategory: (data) => departmentService.create(data),
  updateCategory: (id, data) => departmentService.update(id, data),
  deleteCategory: (id) => departmentService.delete(id),

  // Tasks
  getTasks: () => taskService.getAll(),
  getTaskById: (id) => taskService.getById(id),
  createTask: (data) => taskService.create(data),
  updateTask: (id, data) => taskService.update(id, data),
  deleteTask: (id) => taskService.delete(id),
  completeTask: (taskId, userId) => taskService.complete(taskId, userId),
  getTasksByUser: (userId) => taskService.getByUser(userId),
  getTaskCategories: () => taskService.getCategories(),

  // Achievements
  getAchievements: () => achievementService.getAll(),
  getAchievementById: (id) => achievementService.getById(id),
  createAchievement: (data) => achievementService.create(data),
  updateAchievement: (id, data) => achievementService.update(id, data),
  deleteAchievement: (id) => achievementService.delete(id),
  awardAchievement: (achievementId, userId) => achievementService.awardToUser(achievementId, userId),
  getUserAchievements: (userId) => achievementService.getUserAchievements(userId)
};

export default apiService;
