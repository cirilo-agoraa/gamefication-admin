'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { DefaultLayout, Table } from '@/components';
import Button from '@/components/Button';
import { DepartmentModal, UserModal } from '@/components/modals';
import apiService from '@/lib/apiService';
import styles from './users.module.css';
import Input from '@/components/Input';
import Select from '@/components/Select';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterActive, setFilterActive] = useState('all'); // all, active, inactive
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // create, edit, view
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  // Modal para adicionar categoria
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', color: '#1976d2' });
  // Estado para as categorias
  const [categories, setCategories] = useState([]);
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuthGuard();

  useEffect(() => {
    // Redirecionar se não estiver autenticado
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }

    // Carregar usuários e categorias apenas se autenticado
    if (isAuthenticated) {
      loadUsers();
      loadCategories();
    }
  }, [authLoading, isAuthenticated, router]);
  
  // Função para carregar categorias da API
  const loadCategories = async () => {
    try {
      const result = await apiService.getCategories();
      console.log('Categorias carregadas:', result);
      
      // Mapear os dados recebidos para o formato esperado pelo Select
      const formattedCategories = (result.data || result).map((cat, index) => {
        // Criar um mapeamento consistente de cores para departamentos
        const colors = [
          '#1976d2', // Azul
          '#43a047', // Verde
          '#fbc02d', // Amarelo
          '#d32f2f', // Vermelho
          '#7b1fa2', // Roxo
          '#0097a7', // Ciano
          '#ff9800', // Laranja
          '#5d4037', // Marrom
          '#546e7a', // Azul acinzentado
          '#6d4c41', // Marrom escuro
        ];
        
        // Usar cor do departamento se existir, ou gerar uma baseada no índice
        const color = cat.color || colors[index % colors.length];
        
        return {
          value: cat.id.toString(),
          label: cat.name,
          description: cat.description,
          color: color,
          isActive: cat.isActive
        };
      });
      
      setCategories(formattedCategories);
    } catch (err) {
      console.error('Erro ao carregar categorias:', err);
      // Fallback para categorias padrão em caso de erro
      setCategories([
        { value: 'marketing', label: 'Marketing', color: '#1976d2' },
        { value: 'vendas', label: 'Vendas', color: '#43a047' },
        { value: 'rh', label: 'RH', color: '#fbc02d' },
        { value: 'adm', label: 'Administrativo', color: '#d32f2f' }
      ]);
    }
  };

  // Estatísticas de contagem para os filtros
  const [counts, setCounts] = useState({
    all: 0,
    active: 0,
    inactive: 0
  });

  useEffect(() => {
    // Calcular as contagens para os botões de filtro
    const activeCount = users.filter(user => user.isActive).length;
    const inactiveCount = users.filter(user => !user.isActive).length;
    
    setCounts({
      all: users.length,
      active: activeCount,
      inactive: inactiveCount
    });
    
    // Filtrar usuários baseado na busca e filtro
    let filtered = users;

    if (searchTerm) {
      filtered = filtered.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterActive !== 'all') {
      filtered = filtered.filter(user => 
        filterActive === 'active' ? user.isActive : !user.isActive
      );
    }

    setFilteredUsers(filtered);
  }, [users, searchTerm, filterActive]);

  // Função para gerar uma cor baseada no ID do departamento
  const generateDepartmentColor = (id) => {
    const colors = [
      '#1976d2', // Azul
      '#43a047', // Verde
      '#fbc02d', // Amarelo
      '#d32f2f', // Vermelho
      '#7b1fa2', // Roxo
      '#0097a7', // Ciano
      '#ff9800', // Laranja
      '#5d4037', // Marrom
      '#546e7a', // Azul acinzentado
      '#6d4c41', // Marrom escuro
    ];
    
    return colors[(id - 1) % colors.length];
  };
  
  // Carregar dados dos usuários
  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await apiService.getUsers();
      const userData = response.data || response;
      
      // Transformar os dados dos usuários se necessário
      const transformedData = userData.map(user => {
        // Determinar se department é um objeto ou uma string
        let departmentName = 'Não atribuído';
        let departmentId = null;
        let departmentColor = '#cccccc'; // Cor padrão
        
        if (user.department) {
          if (typeof user.department === 'object') {
            departmentName = user.department.name;
            departmentId = user.department.id;
            departmentColor = generateDepartmentColor(departmentId);
          } else {
            departmentName = user.department;
            departmentId = user.departmentId;
            if (departmentId) {
              departmentColor = generateDepartmentColor(departmentId);
            }
          }
        } else if (user.departmentId) {
          departmentId = user.departmentId;
          departmentColor = generateDepartmentColor(departmentId);
        }
        
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          level: user.level || 1,
          totalPoints: user.points || user.totalPoints || 0,
          isActive: user.isActive !== undefined ? user.isActive : (user.status === 'active'),
          department: departmentName,
          departmentId,
          departmentColor,
          // Manter o objeto original para referência
          departmentObject: typeof user.department === 'object' ? user.department : null,
        };
      });
      console.log('Usuários carregados:', transformedData);
      setUsers(transformedData);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
      
      // Dados de exemplo caso a API falhe
      setUsers([
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          level: 3,
          totalPoints: 1250,
          isActive: true,
          department: 'Marketing',
          departmentColor: '#1976d2',
        },
        // Outros usuários de exemplo...
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Funções para gerenciar o modal de usuário
  const openCreateModal = () => {
    setModalMode('create');
    setSelectedUser(null);
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setModalMode('edit');
    setSelectedUser(user);
    setShowModal(true);
  };

  const openViewModal = (user) => {
    setModalMode('view');
    setSelectedUser(user);
    setShowModal(true);
  };

  // Função para excluir usuário
  const deleteUser = async (userId) => {
    if (window.confirm('Tem certeza que deseja excluir este usuário?')) {
      try {
        try {
          await apiService.deleteUser(userId);
          // Se a API funcionar, recarrega os dados
          loadUsers();
        } catch (apiError) {
          console.warn('API não disponível, excluindo localmente:', apiError);
          // Fallback local se API não estiver disponível
          setUsers(users.filter(user => user.id !== userId));
        }
      } catch (err) {
        console.error('Erro ao excluir usuário:', err);
        alert('Erro ao excluir usuário');
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  // Definição das colunas da tabela de usuários
  const userColumns = [
    {
      field: 'name', // Mudado de 'user' para 'name' pois é o campo real nos dados
      header: 'Usuário',
      width: '16%',
      sortable: true,
      render: (row) => (
        <div className={styles.userInfo}>
          <div className={styles.userAvatar}>
            {row.name && typeof row.name === 'string' ? row.name.charAt(0).toUpperCase() : ''}
          </div>
          <span className={styles.userName}>{row.name || ''}</span>
        </div>
      )
    },
    {
      field: 'email',
      header: 'Email',
      width: '20%',
      sortable: true,
    },
    {
      field: 'department',
      header: 'Departamento',
      width: '13%',
      sortable: true,
      render: (row) => {
        return (
          row.department !== 'Não atribuído' ? (
            <span 
              className={styles.departmentTag} 
              style={{backgroundColor: row.departmentColor}}
            >
              {row.department}
            </span>
          ) : 'Não atribuído'
        );
      }
    },
    {
      field: 'level',
      header: 'Nível',
      width: '10%',
      sortable: true,
      render: (row) => (
        <div className={styles.levelBadge}>
          {row.level || 1}
        </div>
      )
    },
    {
      field: 'totalPoints', // Corrigido de 'points' para 'totalPoints' para corresponder ao campo real
      header: 'Pontos',
      width: '10%',
      sortable: true,
      render: (row) => (
        <div className={styles.pointsBadge}>
          {row.totalPoints || 0}
        </div>
      )
    },
    {
      field: 'isActive', // Mudado de 'status' para 'isActive' que é o campo real nos dados
      header: 'Status',
      width: '10%',
      sortable: true,
      render: (row) => (
        <span className={row.isActive ? styles.statusActive : styles.statusInactive}>
          {row.isActive ? 'Ativo' : 'Inativo'}
        </span>
      )
    },
    {
      field: 'actions',
      header: 'Ações',
      width: '21%',
      render: (row) => (
        <div className={styles.actionButtons}>
          <button 
            className={`${styles.actionButton} ${styles.viewButton}`}
            onClick={() => openViewModal(row)}
          >
            Ver
          </button>
          <button 
            className={`${styles.actionButton} ${styles.editButton}`}
            onClick={() => openEditModal(row)}
          >
            Editar
          </button>
          <button 
            className={`${styles.actionButton} ${styles.deleteButton}`}
            onClick={() => deleteUser(row.id)}
          >
            Excluir
          </button>
        </div>
      )
    }
  ];

  return (
    <DefaultLayout title="Gerenciamento de Usuários">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.toolbar}>
            <div className={styles.searchSection}>
              <div className={styles.searchInputWrapper}>
                <Input
                  type="text"
                  placeholder="Buscar usuários..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={styles.searchInput}
                />
              </div>
              <div className={styles.filterButtons}>
                <button
                  className={filterActive === 'all' ? styles.active : ''}
                  onClick={() => setFilterActive('all')}
                >
                  <img 
                    src="/icons/filter-all.svg" 
                    alt="Todos" 
                    className={styles.filterIcon} 
                  />
                  Todos
                  <span className={styles.filterCount}>{counts.all}</span>
                </button>
                <button
                  className={filterActive === 'active' ? styles.active : ''}
                  onClick={() => setFilterActive('active')}
                >
                  <img 
                    src="/icons/filter-active.svg" 
                    alt="Ativos" 
                    className={styles.filterIcon} 
                  />
                  Ativos
                  <span className={styles.filterCount}>{counts.active}</span>
                </button>
                <button
                  className={filterActive === 'inactive' ? styles.active : ''}
                  onClick={() => setFilterActive('inactive')}
                >
                  <img 
                    src="/icons/filter-inactive.svg" 
                    alt="Inativos" 
                    className={styles.filterIcon} 
                  />
                  Inativos
                  <span className={styles.filterCount}>{counts.inactive}</span>
                </button>
              </div>
            </div>
            <div className={styles.actionSection}>
              <Button onClick={openCreateModal}>
                Adicionar Usuário
              </Button>
              <Button 
                onClick={() => setShowCategoryModal(true)}
              >
                Gerenciar Departamentos
              </Button>
            </div>
          </div>
      
          <div className={styles.tableWrapper}>
            <Table
              data={filteredUsers}
              columns={userColumns}
              loading={loading}
              emptyMessage="Nenhum usuário encontrado"
              striped={true}
              hoverable={true}
              bordered={true}
            />
          </div>
        </div>

        <DepartmentModal
          isOpen={showCategoryModal}
          onClose={() => setShowCategoryModal(false)}
          onSuccess={loadCategories}
          categories={categories}
          setCategories={setCategories}
        />

        <UserModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          mode={modalMode}
          user={selectedUser}
          onSuccess={loadUsers}
          categories={categories}
        />
 
      </div>
    </DefaultLayout>
  );
}
