'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useFetch';
import { Loading } from '@/components';
import styles from './login.module.css';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const router = useRouter();
  const { loading, error, login, clearError } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpa o erro quando o usuário começa a digitar
    if (error) clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await login(formData.email, formData.password);
      
      console.log('Login realizado com sucesso:', result);
      console.log('Estrutura da resposta:', JSON.stringify(result, null, 2));
      
      // Armazenar token
      if (result.data && result.data.access_token) {
        localStorage.setItem('token', result.data.access_token);
        console.log('Token salvo:', result.data.access_token);
      } else if (result.access_token) {
        localStorage.setItem('token', result.access_token);
        console.log('Token salvo (direto):', result.access_token);
      }
      
      // Armazenar dados do usuário logado - tentando diferentes estruturas
      let userData = null;
      if (result.data && result.data.user) {
        userData = result.data.user;
      } else if (result.user) {
        userData = result.user;
      } else if (result.data) {
        // Se não há campo 'user', pode ser que os dados estejam direto em 'data'
        userData = result.data;
      }
      
      if (userData) {
        localStorage.setItem('user', JSON.stringify(userData));
        console.log('Dados do usuário salvos:', userData);
      } else {
        console.warn('Nenhum dado de usuário encontrado na resposta');
      }
      
      // Redirecionar para dashboard
      router.push('/dashboard');
    } catch (err) {
      console.error('Erro no login:', err);
      // O erro já é tratado pelo hook useAuth
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.container}>
        <div className={styles.loginCard}>
          <div className={styles.header}>
            <h1 className={styles.title}>Painel Administrativo</h1>
            <p className={styles.subtitle}>Sistema de Gamificação</p>
          </div>
          
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Digite seu email"
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password" className={styles.label}>
                Senha
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Digite sua senha"
              />
            </div>

            {error && (
              <div className={styles.error}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={styles.button}
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <div className={styles.info}>
            <p><strong>Acesso Administrativo</strong></p>
            <p>Entre com suas credenciais de administrador</p>
          </div>
        </div>
      </div>

      {loading && (
        <Loading 
          type="spinner"
          size="large"
          message="Autenticando usuário..."
          fullScreen={true}
        />
      )}
    </div>
  );
}
