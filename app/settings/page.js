'use client';

import { DefaultLayout } from '@/components';
import styles from './settings.module.css';

export default function Settings() {
  return (
    <DefaultLayout title="Configurações do Sistema">
      <div className={styles.container}>
        <div className={styles.settingsGrid}>
          <div className={styles.settingCard}>
            <h3>🎮 Configurações Gerais</h3>
            <p>Configurações básicas do sistema de gamificação</p>
            <button className={styles.configButton}>Configurar</button>
          </div>

          <div className={styles.settingCard}>
            <h3>🏆 Pontuação e Recompensas</h3>
            <p>Gerencie pontos, badges e recompensas</p>
            <button className={styles.configButton}>Configurar</button>
          </div>

          <div className={styles.settingCard}>
            <h3>👥 Usuários e Permissões</h3>
            <p>Configure permissões e níveis de acesso</p>
            <button className={styles.configButton}>Configurar</button>
          </div>

          <div className={styles.settingCard}>
            <h3>📊 Relatórios</h3>
            <p>Configurações de relatórios e analytics</p>
            <button className={styles.configButton}>Configurar</button>
          </div>

          <div className={styles.settingCard}>
            <h3>🔔 Notificações</h3>
            <p>Configure alertas e notificações</p>
            <button className={styles.configButton}>Configurar</button>
          </div>

          <div className={styles.settingCard}>
            <h3>🔒 Segurança</h3>
            <p>Configurações de segurança e backup</p>
            <button className={styles.configButton}>Configurar</button>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
}
