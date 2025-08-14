import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useFetch';
import styles from './DefaultLayout.module.css';

const DefaultLayout = ({ children, title = 'Sistema de Gamificação', showBackButton = true }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();

  // Detectar se é mobile
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsMenuOpen(true); // Desktop sempre com menu aberto
      }
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Fechar menu ao mudar de página no mobile
  useEffect(() => {
    if (isMobile) {
      setIsMenuOpen(false);
    }
  }, [pathname, isMobile]);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const handleBack = () => {
    router.back();
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: '📊',
      description: 'Visão geral do sistema'
    },
    {
      name: 'Tarefas',
      path: '/tasks',
      icon: '✅',
      description: 'Gerenciar tarefas'
    },
    {
      name: 'Usuários',
      path: '/users',
      icon: '👥',
      description: 'Gerenciar usuários'
    },
    {
      name: 'Relatórios',
      path: '/reports',
      icon: '📈',
      description: 'Relatórios e analytics'
    },
    {
      name: 'Configurações',
      path: '/settings',
      icon: '⚙️',
      description: 'Configurações do sistema'
    }
  ];

  const isActive = (path) => pathname === path;

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isMenuOpen ? styles.sidebarOpen : styles.sidebarClosed}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🎮</span>
            {isMenuOpen && (
              <div className={styles.logoText}>
                <h2>GameAdmin</h2>
                <p>Sistema de Gamificação</p>
              </div>
            )}
          </div>
        </div>

        <nav className={styles.navigation}>
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className={`${styles.navItem} ${isActive(item.path) ? styles.navItemActive : ''}`}
              title={item.description}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {isMenuOpen && (
                <div className={styles.navText}>
                  <span className={styles.navName}>{item.name}</span>
                  <span className={styles.navDescription}>{item.description}</span>
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          {user && (
            <div className={styles.userInfo}>
              <div className={styles.userAvatar}>
                {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
              {isMenuOpen && (
                <div className={styles.userDetails}>
                  <span className={styles.userName}>{user.name || 'Admin'}</span>
                  <span className={styles.userEmail}>{user.email || 'admin@sistema.com'}</span>
                </div>
              )}
            </div>
          )}
          
          <button
            onClick={handleLogout}
            className={styles.logoutButton}
            title="Sair do sistema"
          >
            <span className={styles.logoutIcon}>🚪</span>
            {isMenuOpen && <span>Sair</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <button
              onClick={toggleMenu}
              className={styles.hamburger}
              aria-label="Toggle menu"
            >
              <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineActive : ''}`}></span>
              <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineActive : ''}`}></span>
              <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineActive : ''}`}></span>
            </button>

            {showBackButton && pathname !== '/dashboard' && (
              <button
                onClick={handleBack}
                className={styles.backButton}
                title="Voltar"
              >
                <span className={styles.backIcon}>⬅️</span>
                <span className={styles.backText}>Voltar</span>
              </button>
            )}
          </div>

          <div className={styles.headerCenter}>
            <h1 className={styles.pageTitle}>{title}</h1>
          </div>

          <div className={styles.headerRight}>
            <div className={styles.headerActions}>
              <button className={styles.notificationButton} title="Notificações">
                <span className={styles.notificationIcon}>🔔</span>
                <span className={styles.notificationBadge}>3</span>
              </button>
              
              <div className={styles.userMenuTrigger}>
                <div className={styles.userAvatarSmall}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className={styles.content}>
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobile && isMenuOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default DefaultLayout;
