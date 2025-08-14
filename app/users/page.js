'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { DefaultLayout } from '@/components';
import apiService from '@/lib/apiService';
import styles from './users.module.css';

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
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    level: 1,
    totalPoints: 0,
    status: 'active'
  });
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuthGuard();

  useEffect(() => {
    // Redirecionar se não estiver autenticado
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }

    // Carregar usuários apenas se autenticado
    if (isAuthenticated) {
      loadUsers();
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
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

  const loadUsers = async () => {
    try {
      setLoading(true);
      
      try {
        // Tentar buscar dados reais da API
        const result = await apiService.getUsers();
        console.log('Dados da API:', result);
        setUsers(result.data || result.users || result);
      } catch (apiError) {
        console.warn('API não disponível ou erro:', apiError);
        // Fallback para dados mock se API não estiver disponível
        // setUsers(mockUsers);
      }
    } catch (err) {
      console.error('Erro ao carregar usuários:', err);
      // Em caso de erro, usar dados mock
      // setUsers(mockUsers);
    } finally {
      setLoading(false);
    }
  };

  // Função para buscar usuário específico para edição
  const loadUserForEdit = async (userId) => {
    try {
      setModalLoading(true);
      
      try {
        // Tentar buscar dados reais da API
        const result = await apiService.getUserById(userId);
        console.log('Dados do usuário da API:', result);
        
        const userData = result.data || result;
        setSelectedUser(userData);
        setFormData({
          name: userData.name || '',
          email: userData.email || '',
          level: userData.level || 1,
          totalPoints: userData.points || userData.totalPoints || 0,
          status: userData.isActive ? 'active' : 'inactive'
        });
      } catch (apiError) {
        console.warn('API não disponível, buscando dados locais:', apiError);
        // Fallback para dados locais
        const user = users.find(u => u.id === userId);
        if (user) {
          setSelectedUser(user);
          setFormData({
            name: user.name || '',
            email: user.email || '',
            level: user.level || 1,
            totalPoints: user.points || user.totalPoints || 0,
            status: user.isActive ? 'active' : 'inactive'
          });
        }
      }
    } catch (err) {
      console.error('Erro ao carregar usuário:', err);
      // Fallback para dados locais
      const user = users.find(u => u.id === userId);
      if (user) {
        setSelectedUser(user);
        setFormData({
          name: user.name || '',
          email: user.email || '',
          level: user.level || 1,
          totalPoints: user.points || user.totalPoints || 0,
          status: user.isActive ? 'active' : 'inactive'
        });
      }
    } finally {
      setModalLoading(false);
    }
  };

  const handleCreateUser = () => {
    setModalMode('create');
    setSelectedUser(null);
    setFormData({
      name: '',
      email: '',
      level: 1,
      totalPoints: 0,
      status: 'active'
    });
    setShowModal(true);
  };

  const handleEditUser = (user) => {
    setModalMode('edit');
    setShowModal(true);
    // Carregar dados completos do usuário
    loadUserForEdit(user.id);
  };

  const handleViewUser = (user) => {
    setModalMode('view');
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setModalLoading(true);
      
      if (modalMode === 'create') {
        try {
          // Tentar criar usuário na API
          const userData = {
            name: formData.name,
            email: formData.email,
            level: parseInt(formData.level),
            points: parseInt(formData.totalPoints),
            isActive: formData.status === 'active'
          };
          
          const result = await apiService.createUser(userData);
          console.log('Usuário criado:', result);
          
          // Recarregar lista de usuários
          await loadUsers();
          setShowModal(false);
        } catch (apiError) {
          console.warn('API não disponível, criando localmente:', apiError);
          // Fallback local se API não estiver disponível
          const newUser = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            points: parseInt(formData.totalPoints),
            level: parseInt(formData.level),
            isAdmin: false,
            isActive: formData.status === 'active',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          setUsers([...users, newUser]);
          setShowModal(false);
        }
      } else if (modalMode === 'edit') {
        try {
          // Tentar atualizar usuário na API
          const userData = {
            name: formData.name,
            email: formData.email,
            level: parseInt(formData.level),
            points: parseInt(formData.totalPoints),
            isActive: formData.status === 'active'
          };
          
          const result = await apiService.updateUser(selectedUser.id, userData);
          console.log('Usuário atualizado:', result);
          
          // Recarregar lista de usuários
          await loadUsers();
          setShowModal(false);
        } catch (apiError) {
          console.warn('API não disponível, atualizando localmente:', apiError);
          // Fallback local se API não estiver disponível
          setUsers(users.map(user => 
            user.id === selectedUser.id ? {
              ...user,
              name: formData.name,
              email: formData.email,
              points: parseInt(formData.totalPoints),
              level: parseInt(formData.level),
              isActive: formData.status === 'active',
              updatedAt: new Date().toISOString()
            } : user
          ));
          setShowModal(false);
        }
      }
    } catch (err) {
      console.error('Erro ao salvar usuário:', err);
      alert('Erro ao salvar usuário');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Tem certeza que deseja excluir este usuário?')) {
      try {
        try {
          // Tentar excluir na API
          await apiService.deleteUser(userId);
          console.log('Usuário excluído via API');
          
          // Recarregar lista de usuários
          await loadUsers();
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
        <div className={styles.loading}>Carregando usuários...</div>
      </div>
    );
  }

  return (
    <DefaultLayout title="Gerenciamento de Usuários">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.toolbar}>
          <div className={styles.searchSection}>
            <input
              type="text"
              placeholder="Buscar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
            
            <select
              value={filterActive}
              onChange={(e) => setFilterActive(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="all">Todos os usuários</option>
              <option value="active">Apenas ativos</option>
              <option value="inactive">Apenas inativos</option>
            </select>
          </div>

          <button onClick={handleCreateUser} className={styles.createBtn}>
            + Novo Usuário
          </button>
        </div>

        <div className={styles.usersList}>
          {filteredUsers.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Nenhum usuário encontrado</p>
            </div>
          ) : (
            <div className={styles.tableContainer}>
              <table className={styles.usersTable}>
                <thead>
                  <tr>
                    <th>Usuário</th>
                    <th>Email</th>
                    <th>Departamento</th>
                    <th>Level</th>
                    <th>Pontos</th>
                    <th>Status</th>
                    <th>Tipo</th>
                    <th>Criado em</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id} className={styles.userRow}>
                      <td className={styles.userCell}>
                        <div className={styles.userInfo}>
                          <div className={styles.userAvatar}>
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <span className={styles.userName}>{user.name}</span>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        {user.department ? (
                          <span 
                            className={styles.departmentBadge}
                            style={{ backgroundColor: user.department.color }}
                          >
                            {user.department.name}
                          </span>
                        ) : (
                          <span className={styles.noDepartment}>Sem Departamento</span>
                        )}
                      </td>
                      <td>
                        <span className={styles.levelBadge}>
                          Nv. {user.level}
                        </span>
                      </td>
                      <td>
                        <span className={styles.pointsValue}>
                          {user.points.toLocaleString()}
                        </span>
                      </td>
                      <td>
                        <span className={`${styles.statusBadge} ${user.isActive ? styles.active : styles.inactive}`}>
                          {user.isActive ? 'Ativo' : 'Inativo'}
                        </span>
                      </td>
                      <td>
                        {user.isAdmin ? (
                          <span className={styles.adminBadge}>Admin</span>
                        ) : (
                          <span className={styles.userBadge}>Usuário</span>
                        )}
                      </td>
                      <td>
                        <span className={styles.dateText}>
                          {formatDate(user.createdAt)}
                        </span>
                      </td>
                      <td>
                        <div className={styles.userActions}>
                          <button 
                            onClick={() => handleViewUser(user)}
                            className={styles.actionBtn}
                            title="Visualizar"
                          >
                            👁️
                          </button>
                          <button 
                            onClick={() => handleEditUser(user)}
                            className={styles.actionBtn}
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button 
                            onClick={() => handleDeleteUser(user.id)}
                            className={`${styles.actionBtn} ${styles.deleteBtn}`}
                            title="Excluir"
                            disabled={user.isAdmin}
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal completo para CRUD de usuários */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>
                {modalMode === 'create' && 'Criar Novo Usuário'}
                {modalMode === 'edit' && 'Editar Usuário'}
                {modalMode === 'view' && 'Detalhes do Usuário'}
              </h2>
              <button 
                className={styles.closeBtn}
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            
            {modalLoading ? (
              <div className={styles.modalLoading}>
                <div className={styles.spinner}></div>
                <p>Carregando dados do usuário...</p>
              </div>
            ) : modalMode === 'view' ? (
              <div className={styles.userDetails}>
                <div className={styles.detailGroup}>
                  <label>Nome:</label>
                  <span>{selectedUser?.name}</span>
                </div>
                <div className={styles.detailGroup}>
                  <label>Email:</label>
                  <span>{selectedUser?.email}</span>
                </div>
                <div className={styles.detailGroup}>
                  <label>Nível:</label>
                  <span>{selectedUser?.level}</span>
                </div>
                <div className={styles.detailGroup}>
                  <label>Total de Pontos:</label>
                  <span>{selectedUser?.points}</span>
                </div>
                <div className={styles.detailGroup}>
                  <label>Status:</label>
                  <span className={`${styles.status} ${selectedUser?.isActive ? styles.active : styles.inactive}`}>
                    {selectedUser?.isActive ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
                <div className={styles.detailGroup}>
                  <label>Tipo:</label>
                  <span>{selectedUser?.isAdmin ? 'Administrador' : 'Usuário'}</span>
                </div>
                <div className={styles.detailGroup}>
                  <label>Criado em:</label>
                  <span>{selectedUser ? formatDate(selectedUser.createdAt) : ''}</span>
                </div>
                <div className={styles.detailGroup}>
                  <label>Última atualização:</label>
                  <span>{selectedUser ? formatDate(selectedUser.updatedAt) : ''}</span>
                </div>
              </div>
            ) : (
              <form className={styles.userForm} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Nome *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Digite o nome completo"
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Digite o email"
                  />
                </div>
                
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="level">Nível</label>
                    <input
                      type="number"
                      id="level"
                      name="level"
                      value={formData.level}
                      onChange={handleInputChange}
                      min="1"
                      max="100"
                    />
                  </div>
                  
                  <div className={styles.formGroup}>
                    <label htmlFor="totalPoints">Total de Pontos</label>
                    <input
                      type="number"
                      id="totalPoints"
                      name="totalPoints"
                      value={formData.totalPoints}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="status">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="active">Ativo</option>
                    <option value="inactive">Inativo</option>
                  </select>
                </div>
                
                <div className={styles.formActions}>
                  <button 
                    type="button" 
                    className={styles.cancelBtn}
                    onClick={() => setShowModal(false)}
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit" 
                    className={styles.saveBtn}
                    disabled={loading}
                  >
                    {loading ? 'Salvando...' : modalMode === 'create' ? 'Criar Usuário' : 'Salvar Alterações'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      </div>
    </DefaultLayout>
  );
}
