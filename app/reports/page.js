'use client';

import { DefaultLayout } from '@/components';
import styles from './reports.module.css';

export default function Reports() {
  return (
    <DefaultLayout title="Relatórios e Analytics">
      <div className={styles.container}>
        <div className={styles.reportsGrid}>
          <div className={styles.reportCard}>
            <h3>📈 Engajamento de Usuários</h3>
            <p>Relatório detalhado sobre participação e atividade dos usuários</p>
            <div className={styles.reportStats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>1,247</span>
                <span className={styles.statLabel}>Usuários Ativos</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>89%</span>
                <span className={styles.statLabel}>Taxa de Engajamento</span>
              </div>
            </div>
            <button className={styles.viewButton}>Ver Relatório Completo</button>
          </div>

          <div className={styles.reportCard}>
            <h3>🏆 Performance de Tarefas</h3>
            <p>Análise de conclusão e dificuldade das tarefas</p>
            <div className={styles.reportStats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>562</span>
                <span className={styles.statLabel}>Tarefas Concluídas</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>76%</span>
                <span className={styles.statLabel}>Taxa de Conclusão</span>
              </div>
            </div>
            <button className={styles.viewButton}>Ver Relatório Completo</button>
          </div>

          <div className={styles.reportCard}>
            <h3>💰 Distribuição de Pontos</h3>
            <p>Relatório sobre pontuação e recompensas distribuídas</p>
            <div className={styles.reportStats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>45,678</span>
                <span className={styles.statLabel}>Pontos Distribuídos</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>123</span>
                <span className={styles.statLabel}>Recompensas Entregues</span>
              </div>
            </div>
            <button className={styles.viewButton}>Ver Relatório Completo</button>
          </div>

          <div className={styles.reportCard}>
            <h3>📊 Dashboard Executivo</h3>
            <p>Visão geral para gestores e tomadores de decisão</p>
            <div className={styles.reportStats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>+23%</span>
                <span className={styles.statLabel}>Crescimento Mensal</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>4.8/5</span>
                <span className={styles.statLabel}>Satisfação</span>
              </div>
            </div>
            <button className={styles.viewButton}>Ver Relatório Completo</button>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
}
