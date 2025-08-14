'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import apiService from '@/lib/apiService';

export function useAuthGuard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
    router.push('/login');
  }, [router]);

  const checkAuth = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');

      if (!token) {
        logout();
        return;
      }

      // Verificar se o token ainda é válido fazendo uma requisição
      try {
        const response = await apiService.get('/users/me');
        if (response && response.data) {
          setIsAuthenticated(true);
          // Atualizar dados do usuário se disponível na resposta
          if (response.data) {
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
          } else if (userData) {
            setUser(JSON.parse(userData));
          }
        } else {
          throw new Error('Token inválido');
        }
      } catch (error) {
        console.log('Token inválido ou erro na verificação:', error);
        logout();
      }
    } catch (error) {
      console.error('Erro ao verificar autenticação:', error);
      logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return {
    isAuthenticated,
    loading,
    user,
    logout,
    checkAuth
  };
}
