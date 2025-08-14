'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { useGameData } from '@/hooks/useFetch';
import apiService from '@/lib/apiService';
import { SearchBar, DataGrid, Input, Select, Textarea, Combo, Loading, DefaultLayout } from '@/components';
import styles from './tasks.module.css';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // all, active, completed, pending
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // create, edit, view
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'general',
    points: 10,
    difficulty: 'easy',
    isActive: true,
    dueDate: '',
    requirements: [],
    departmentId: null,
    teamId: null
  });

  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuthGuard();
  const { getTasks, getTaskById, createTask, updateTask, deleteTask, getTaskCategories } = useGameData();

  // Redirecionar se não estiver autenticado
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }

    // Carregar tarefas e categorias apenas se autenticado
    if (isAuthenticated) {
      loadTasks();
      loadCategories();
      loadDepartments();
    }
  }, [authLoading, isAuthenticated, router]);

  const processTasksWithDepartmentNames = (tasks) => {
    return tasks.map(task => ({
      ...task,
      department: task.isGeneral ? 'TODOS' : null
    }));
  };

  const loadTasks = async () => {
    try {
      setLoading(true);
      const result = await getTasks();
      console.log('Dados das tarefas da API:', result);
      const tasksWithDepartments = processTasksWithDepartmentNames(result.data || result.tasks || result);
      setTasks(tasksWithDepartments);
    } catch (err) {
      console.error('Erro ao carregar tarefas:', err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const result = await getTaskCategories();
      const categoryData = result.data || result.categories || result;
      setCategories(Array.isArray(categoryData) ? categoryData : []);
    } catch (err) {
      console.error('Erro ao carregar categorias:', err);
      setCategories([]);
    }
  };

  const loadDepartments = async () => {
    try {
      // API de departamentos não implementada ainda
      setDepartments([]);
    } catch (err) {
      console.error('Erro ao carregar departamentos:', err);
      setDepartments([]);
    }
  };

  // Função para buscar tarefa específica para edição
  const loadTaskForEdit = async (taskId) => {
    try {
      setModalLoading(true);
      const result = await getTaskById(taskId);
      const task = result.data || result.task || result;
      
      if (task) {
        setFormData({
          title: task.title || '',
          description: task.description || '',
          category: task.category || 'general',
          points: task.points || 10,
          difficulty: task.difficulty || 'easy',
          isActive: task.isActive !== undefined ? task.isActive : true,
          dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
          requirements: task.requirements || [],
          departmentId: task.departmentId || null,
          teamId: task.teamId || null
        });
        setSelectedTask(task);
      }
    } catch (err) {
      console.error('Erro ao carregar tarefa para edição:', err);
      alert('Erro ao carregar dados da tarefa');
    } finally {
      setModalLoading(false);
    }
  };

  // Effect para aplicar filtros
  useEffect(() => {
    let filtered = tasks;

    // Filtro por termo de busca
    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(task => {
        if (filterStatus === 'active') return task.isActive;
        if (filterStatus === 'inactive') return !task.isActive;
        return task.status === filterStatus;
      });
    }

    // Filtro por categoria
    if (filterCategory !== 'all') {
      filtered = filtered.filter(task => task.category === filterCategory);
    }

    // Filtro por departamento
    if (filterDepartment !== 'all') {
      filtered = filtered.filter(task => {
        if (filterDepartment === 'TODOS') return task.isGeneral;
        return task.departmentId === parseInt(filterDepartment);
      });
    }

    setFilteredTasks(filtered);
  }, [tasks, searchTerm, filterStatus, filterCategory, filterDepartment]);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'general',
      points: 10,
      difficulty: 'easy',
      isActive: true,
      dueDate: '',
      requirements: [],
      departmentId: null,
      teamId: null
    });
    setSelectedTask(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('O título é obrigatório!');
      return;
    }

    try {
      setModalLoading(true);
      
      const taskData = {
        ...formData,
        dueDate: formData.dueDate || null,
        points: parseInt(formData.points) || 10
      };

      if (modalMode === 'edit' && selectedTask) {
        await updateTask(selectedTask.id, taskData);
      } else {
        await createTask(taskData);
      }

      setShowModal(false);
      resetForm();
      loadTasks(); // Recarregar lista
      
    } catch (err) {
      console.error('Erro ao salvar tarefa:', err);
      alert('Erro ao salvar tarefa. Tente novamente.');
    } finally {
      setModalLoading(false);
    }
  };

  const handleEdit = (task) => {
    setModalMode('edit');
    setSelectedTask(task);
    loadTaskForEdit(task.id);
    setShowModal(true);
  };

  const handleView = (task) => {
    setModalMode('view');
    setSelectedTask(task);
    setShowModal(true);
  };

  const handleDelete = async (taskId) => {
    if (window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      try {
        await deleteTask(taskId);
        loadTasks(); // Recarregar lista
      } catch (err) {
        console.error('Erro ao excluir tarefa:', err);
        alert('Erro ao excluir tarefa. Tente novamente.');
      }
    }
  };

  const handleCreate = () => {
    setModalMode('create');
    resetForm();
    setShowModal(true);
  };

  // Configuração das colunas da tabela
  const columns = [
    {
      key: 'title',
      title: 'Título',
      render: (task) => (
        <div className={styles.cellTitle} title={task.title}>
          {task.title}
        </div>
      )
    },
    {
      key: 'category',
      title: 'Categoria',
      render: (task) => {
        const category = categories.find(cat => cat.id === task.category);
        return (
          <span className={styles.cellCategory}>
            {category ? category.name : task.category}
          </span>
        );
      }
    },
    {
      key: 'points',
      title: 'Pontos',
      render: (task) => (
        <div className={styles.cellPoints}>
          {task.points}
        </div>
      )
    },
    {
      key: 'difficulty',
      title: 'Dificuldade',
      render: (task) => {
        const difficultyMap = {
          easy: { label: 'Fácil', className: styles.difficultyEasy },
          medium: { label: 'Médio', className: styles.difficultyMedium },
          hard: { label: 'Difícil', className: styles.difficultyHard }
        };
        const difficulty = difficultyMap[task.difficulty] || { label: task.difficulty, className: styles.difficultyMedium };
        return (
          <span className={difficulty.className}>
            {difficulty.label}
          </span>
        );
      }
    },
    {
      key: 'department',
      title: 'Departamento',
      render: (task) => (
        <div className={styles.cellDepartment}>
          {task.isGeneral ? 'TODOS' : (task.department || 'Específico')}
        </div>
      )
    },
    {
      key: 'status',
      title: 'Status',
      render: (task) => (
        <span className={`${styles.status} ${styles[task.isActive ? 'active' : 'inactive']}`}>
          {task.isActive ? 'Ativa' : 'Inativa'}
        </span>
      )
    },
    {
      key: 'actions',
      title: 'Ações',
      render: (task) => (
        <div className={styles.actions}>
          <button
            onClick={() => handleView(task)}
            className={styles.viewBtn}
            title="Visualizar"
          >
            👁️
          </button>
          <button
            onClick={() => handleEdit(task)}
            className={styles.editBtn}
            title="Editar"
          >
            ✏️
          </button>
          <button
            onClick={() => handleDelete(task.id)}
            className={styles.deleteBtn}
            title="Excluir"
          >
            🗑️
          </button>
        </div>
      )
    }
  ];

  // Opções para os filtros
  const statusOptions = [
    { value: 'all', label: 'Todos' },
    { value: 'active', label: 'Ativas' },
    { value: 'inactive', label: 'Inativas' },
    { value: 'pending', label: 'Pendentes' },
    { value: 'completed', label: 'Concluídas' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'Todas' },
    ...categories.map(cat => ({ value: cat.id, label: cat.name }))
  ];

  const departmentOptions = [
    { value: 'all', label: 'Todos' },
    { value: 'TODOS', label: 'TODOS (Geral)' },
    ...departments.map(dept => ({ value: dept.id.toString(), label: dept.name }))
  ];

  const difficultyOptions = [
    { value: 'easy', label: 'Fácil' },
    { value: 'medium', label: 'Médio' },
    { value: 'hard', label: 'Difícil' }
  ];

  if (authLoading) {
    return <div className={styles.loading}>Carregando...</div>;
  }

  if (!isAuthenticated) {
    return null; // useEffect já vai redirecionar
  }

  return (
    <DefaultLayout title="Gestão de Tarefas">
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Gestão de Tarefas</h1>
          <button 
            onClick={handleCreate}
            className={styles.createButton}
          >
            + Nova Tarefa
          </button>
        </div>

        <div className={styles.filters}>
          <SearchBar
            placeholder="Buscar tarefas..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
          
          <div className={styles.filterRow}>
          <Select
            label="Status"
            value={filterStatus}
            onChange={setFilterStatus}
            options={statusOptions}
          />
          
          <Combo
            label="Categoria"
            value={filterCategory}
            onChange={setFilterCategory}
            options={categoryOptions}
            placeholder="Selecione uma categoria"
          />
          
          <Combo
            label="Departamento"
            value={filterDepartment}
            onChange={setFilterDepartment}
            options={departmentOptions}
            placeholder="Selecione um departamento"
          />
        </div>
      </div>

      {loading ? (
        <Loading 
          type="skeleton" 
          message="Carregando tarefas..." 
          tableMode={true}
          className={styles.loadingContainer}
        />
      ) : (
        <DataGrid
          data={filteredTasks}
          columns={columns}
          emptyMessage="Nenhuma tarefa encontrada"
          className={styles.apiDataGrid}
        />
      )}

      {showModal && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2>
                {modalMode === 'create' && 'Nova Tarefa'}
                {modalMode === 'edit' && 'Editar Tarefa'}
                {modalMode === 'view' && 'Visualizar Tarefa'}
              </h2>
              <button 
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className={styles.closeButton}
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className={styles.form}>
              <Input
                label="Título"
                value={formData.title}
                onChange={(value) => setFormData({...formData, title: value})}
                required
                disabled={modalMode === 'view'}
              />
              
              <Textarea
                label="Descrição"
                value={formData.description}
                onChange={(value) => setFormData({...formData, description: value})}
                rows={4}
                disabled={modalMode === 'view'}
              />
              
              <div className={styles.formRow}>
                <Combo
                  label="Categoria"
                  value={formData.category}
                  onChange={(value) => setFormData({...formData, category: value})}
                  options={categories.map(cat => ({ value: cat.id, label: cat.name }))}
                  disabled={modalMode === 'view'}
                />
                
                <Select
                  label="Dificuldade"
                  value={formData.difficulty}
                  onChange={(value) => setFormData({...formData, difficulty: value})}
                  options={difficultyOptions}
                  disabled={modalMode === 'view'}
                />
              </div>
              
              <div className={styles.formRow}>
                <Input
                  label="Pontos"
                  type="number"
                  value={formData.points}
                  onChange={(value) => setFormData({...formData, points: value})}
                  min="1"
                  disabled={modalMode === 'view'}
                />
                
                <Input
                  label="Data de Vencimento"
                  type="date"
                  value={formData.dueDate}
                  onChange={(value) => setFormData({...formData, dueDate: value})}
                  disabled={modalMode === 'view'}
                />
              </div>
              
              <div className={styles.checkboxGroup}>
                <label className={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                    disabled={modalMode === 'view'}
                  />
                  Tarefa Ativa
                </label>
              </div>
              
              {modalMode !== 'view' && (
                <div className={styles.formActions}>
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                    className={styles.cancelButton}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={modalLoading}
                    className={styles.submitButton}
                  >
                    {modalLoading ? (
                      <span className={styles.buttonLoading}>
                        <span className={styles.buttonSpinner}></span>
                        Salvando...
                      </span>
                    ) : (
                      modalMode === 'edit' ? 'Salvar' : 'Criar'
                    )}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
      </div>
    </DefaultLayout>
  );
}
