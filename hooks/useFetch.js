import { useState, useCallback } from 'react';
import apiService from '@/lib/apiService';

export const useFetch = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (apiCall) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await apiCall();
      return result;
    } catch (err) {
      const errorMessage = err.message || 'Erro inesperado';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    loading,
    error,
    execute,
    clearError,
  };
};

// Hook específico para autenticação
export const useAuth = () => {
  const { loading, error, execute, clearError } = useFetch();

  const login = useCallback(async (email, password) => {
    return execute(() => apiService.login(email, password));
  }, [execute]);

  const logout = useCallback(async () => {
    return execute(() => apiService.logout());
  }, [execute]);

  return {
    loading,
    error,
    login,
    logout,
    clearError,
  };
};

// Hook específico para dados de gamificação
export const useGameData = () => {
  const { loading, error, execute, clearError } = useFetch();

  const getUsers = useCallback(async () => {
    return execute(() => apiService.getUsers());
  }, [execute]);

  const getPlayers = useCallback(async () => {
    return execute(() => apiService.getPlayers());
  }, [execute]);

  const getUserById = useCallback(async (id) => {
    return execute(() => apiService.getUserById(id));
  }, [execute]);

  const updateUser = useCallback(async (id, userData) => {
    return execute(() => apiService.updateUser(id, userData));
  }, [execute]);

  const deleteUser = useCallback(async (id) => {
    return execute(() => apiService.deleteUser(id));
  }, [execute]);

  const getAchievements = useCallback(async () => {
    return execute(() => apiService.getAchievements());
  }, [execute]);

  const createAchievement = useCallback(async (achievementData) => {
    return execute(() => apiService.createAchievement(achievementData));
  }, [execute]);

  const updateAchievement = useCallback(async (id, achievementData) => {
    return execute(() => apiService.updateAchievement(id, achievementData));
  }, [execute]);

  const deleteAchievement = useCallback(async (id) => {
    return execute(() => apiService.deleteAchievement(id));
  }, [execute]);

  const getReports = useCallback(async () => {
    return execute(() => apiService.getReports());
  }, [execute]);

  const getDashboardStats = useCallback(async () => {
    return execute(() => apiService.getDashboardStats());
  }, [execute]);

  const addPoints = useCallback(async (userId, points, reason) => {
    return execute(() => apiService.addPoints(userId, points, reason));
  }, [execute]);

  const removePoints = useCallback(async (userId, points, reason) => {
    return execute(() => apiService.removePoints(userId, points, reason));
  }, [execute]);

  const getPointsHistory = useCallback(async (userId) => {
    return execute(() => apiService.getPointsHistory(userId));
  }, [execute]);

  // Métodos para tarefas
  const getTasks = useCallback(async () => {
    return execute(() => apiService.getTasks());
  }, [execute]);

  const getTaskById = useCallback(async (id) => {
    return execute(() => apiService.getTaskById(id));
  }, [execute]);

  const createTask = useCallback(async (taskData) => {
    return execute(() => apiService.createTask(taskData));
  }, [execute]);

  const updateTask = useCallback(async (id, taskData) => {
    return execute(() => apiService.updateTask(id, taskData));
  }, [execute]);

  const deleteTask = useCallback(async (id) => {
    return execute(() => apiService.deleteTask(id));
  }, [execute]);

  const completeTask = useCallback(async (id, userId) => {
    return execute(() => apiService.completeTask(id, userId));
  }, [execute]);

  const getTasksByUser = useCallback(async (userId) => {
    return execute(() => apiService.getTasksByUser(userId));
  }, [execute]);

  const getTaskCategories = useCallback(async () => {
    return execute(() => apiService.getTaskCategories());
  }, [execute]);

  return {
    loading,
    error,
    getUsers,
    getPlayers,
    getUserById,
    updateUser,
    deleteUser,
    getAchievements,
    createAchievement,
    updateAchievement,
    deleteAchievement,
    getReports,
    getDashboardStats,
    addPoints,
    removePoints,
    getPointsHistory,
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    getTasksByUser,
    getTaskCategories,
    clearError,
  };
};
