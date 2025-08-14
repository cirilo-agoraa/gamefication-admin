'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { useGameData } from '@/hooks/useFetch';
import { DefaultLayout } from '@/components';
import styles from './dashboard.module.css';

export default function Dashboard() {
  const [dashboardStats, setDashboardStats] = useState({
    totalPlayers: 0,
    totalPointsDistributed: 0,
    totalAchievements: 0,
    totalChallenges: 0,
    activeUsers: 0,
    completedTasks: 0
  });
  const router = useRouter();
  const { isAuthenticated, loading: authLoading, user, logout } = useAuthGuard();
  const { loading, error, getDashboardStats } = useGameData();

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      router.push('/login');
      return;
    }

    const loadData = async () => {
      try {
        setDashboardStats({
          totalPlayers: 47,
          totalPointsDistributed: 1250,
          totalAchievements: 12,
          totalChallenges: 3,
          activeUsers: 28,
          completedTasks: 89
        });

      } catch (err) {
        console.error('Erro ao carregar dados do dashboard:', err);
        // Se houver erro de autenticação, redirecionar para login
        if (err.message.includes('401') || err.message.includes('unauthorized')) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          router.push('/login');
        }
      }
    };

    loadData();
  }, [router, getDashboardStats]);

  const handleLogout = () => {
    logout();
  };

  const navigateToUsers = () => {
    router.push('/users');
  };

  const navigateToTasks = () => {
    router.push('/tasks');
  };

  // Mostrar loading enquanto verifica autenticação
  if (authLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Verificando autenticação...</p>
        </div>
      </div>
    );
  }

  // Se não estiver autenticado, não renderizar nada (será redirecionado)
  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Carregando dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <p>Erro ao carregar dados: {error}</p>
          <button onClick={() => window.location.reload()}>Tentar Novamente</button>
        </div>
      </div>
    );
  }

  return (
    <DefaultLayout title="Dashboard" showBackButton={false}>
      <div className={styles.container}>
        <main className={styles.main}>
          <div className={styles.welcome}>
            <h2>Bem-vindo, {user?.name || 'Usuário'}!</h2>
            <p>Email: {user?.email || 'email@exemplo.com'}</p>
            <div className={styles.userInfo}>
            <span className={styles.userLevel}>Level: {user?.level || 1}</span>
            <span className={styles.userPoints}>Pontos: {user?.points?.toLocaleString() || '0'}</span>
            <span className={styles.userRole}>{user?.isAdmin ? 'Administrador' : 'Usuário'}</span>
          </div>
        </div>

        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>👥</div>
            <h3>Gerenciar Usuários</h3>
            <p>Visualize, edite e gerencie todos os jogadores do sistema. Acompanhe progressos individuais e estatísticas detalhadas.</p>
            <div className={styles.cardAction}>
              <button className={styles.actionBtn} onClick={navigateToUsers}>Acessar</button>
            </div>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>🏆</div>
            <h3>Sistema de Pontos</h3>
            <p>Configure regras de pontuação, defina ações que geram pontos e gerencie todo o sistema de recompensas.</p>
            <div className={styles.cardAction}>
              <button className={styles.actionBtn}>Configurar</button>
            </div>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>🎯</div>
            <h3>Tarefas</h3>
            <p>Crie e gerencie tarefas gamificadas, defina pontuações e acompanhe o progresso dos usuários.</p>
            <div className={styles.cardAction}>
              <button className={styles.actionBtn} onClick={navigateToTasks}>Gerenciar</button>
            </div>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>📊</div>
            <h3>Relatórios</h3>
            <p>Analise métricas de engajamento, tendências de participação e gere relatórios detalhados do sistema.</p>
            <div className={styles.cardAction}>
              <button className={styles.actionBtn}>Ver Relatórios</button>
            </div>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>🎮</div>
            <h3>Desafios</h3>
            <p>Organize competições, eventos especiais e atividades gamificadas para manter os usuários engajados.</p>
            <div className={styles.cardAction}>
              <button className={styles.actionBtn}>Criar Desafio</button>
            </div>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>⚙️</div>
            <h3>Configurações</h3>
            <p>Ajuste parâmetros do sistema, personalize a experiência e configure funcionalidades avançadas.</p>
            <div className={styles.cardAction}>
              <button className={styles.actionBtn}>Configurar</button>
            </div>
          </div>
        </div>

        <div className={styles.statsSection}>
          <h3>Estatísticas do Sistema</h3>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{dashboardStats.totalPlayers?.toLocaleString() || '0'}</span>
              <span className={styles.statLabel}>Jogadores Totais</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{dashboardStats.activeUsers?.toLocaleString() || '0'}</span>
              <span className={styles.statLabel}>Usuários Ativos</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{dashboardStats.totalPointsDistributed?.toLocaleString() || '0'}</span>
              <span className={styles.statLabel}>Pontos Distribuídos</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{dashboardStats.totalAchievements?.toLocaleString() || '0'}</span>
              <span className={styles.statLabel}>Conquistas Criadas</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{dashboardStats.totalChallenges?.toLocaleString() || '0'}</span>
              <span className={styles.statLabel}>Desafios Ativos</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{dashboardStats.completedTasks?.toLocaleString() || '0'}</span>
              <span className={styles.statLabel}>Tarefas Concluídas</span>
            </div>
          </div>
        </div>
        
        <div className={styles.activitySection}>
          <h3>Atividades Recentes</h3>
          <div className={styles.activityList}>
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>🏆</div>
              <div className={styles.activityContent}>
                <span className={styles.activityTitle}>Nova conquista desbloqueada</span>
                <span className={styles.activityDesc}>Maria Silva conseguiu "Primeiro Login"</span>
                <span className={styles.activityTime}>há 2 minutos</span>
              </div>
            </div>
            
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>⭐</div>
              <div className={styles.activityContent}>
                <span className={styles.activityTitle}>Pontos adicionados</span>
                <span className={styles.activityDesc}>João Santos ganhou 50 pontos por completar tarefa</span>
                <span className={styles.activityTime}>há 15 minutos</span>
              </div>
            </div>
            
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>👤</div>
              <div className={styles.activityContent}>
                <span className={styles.activityTitle}>Novo usuário registrado</span>
                <span className={styles.activityDesc}>Ana Costa se registrou no sistema</span>
                <span className={styles.activityTime}>há 1 hora</span>
              </div>
            </div>
            
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>🎯</div>
              <div className={styles.activityContent}>
                <span className={styles.activityTitle}>Desafio completado</span>
                <span className={styles.activityDesc}>Carlos Oliveira completou "Desafio Semanal"</span>
                <span className={styles.activityTime}>há 3 horas</span>
              </div>
            </div>
            
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>📊</div>
              <div className={styles.activityContent}>
                <span className={styles.activityTitle}>Relatório gerado</span>
                <span className={styles.activityDesc}>Relatório mensal de engajamento criado</span>
                <span className={styles.activityTime}>há 1 dia</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      </div>
    </DefaultLayout>
  );
}
