'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { useGameData } from '@/hooks/useFetch';
import apiService from '@/lib/apiService';
import { Table, Input, Combo, Select, Textarea, Loading, DefaultLayout, Button } from '@/components';
import { TaskModal } from '@/components/modals';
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

      // Lidar com diferentes formatos de resposta da API
      let taskData;
      if (result && result.data && Array.isArray(result.data)) {
        taskData = result.data;
      } else if (result && result.tasks && Array.isArray(result.tasks)) {
        taskData = result.tasks;
      } else if (Array.isArray(result)) {
        taskData = result;
      } else if (result && typeof result === 'object') {
        // Se o resultado for o objeto com a estrutura {data: [], status: 200, ok: true}
        taskData = Array.isArray(result.data) ? result.data : [];
      } else {
        console.warn('Formato de resposta da API não reconhecido, usando dados de exemplo');
        taskData = [
          {
            id: 1,
            title: "Primeira Conexão",
            description: "Faça seu primeiro login no sistema",
            category: "general",
            difficulty: "easy",
            points: 50,
            status: "pending",
            dueDate: null,
            isActive: true,
            isGeneral: true,
            isSprint: false,
            createdAt: "2025-08-11T17:19:52.154Z",
            updatedAt: "2025-08-11T17:19:52.154Z"
          }
        ];
      }

      const processedTasks = processTasksWithDepartmentNames(taskData);
      setTasks(processedTasks);
      setFilteredTasks(processedTasks);
    } catch (error) {
      console.error('Erro ao carregar tarefas:', error);
      setTasks([]);
      setFilteredTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      // Tentar carregar categorias da API
      const result = await getTaskCategories();
      if (result && Array.isArray(result.data)) {
        setCategories(result.data);
      } else {
        // Categorias padrão caso a API não retorne dados
        setCategories([
          { id: 'general', name: 'Geral' },
          { id: 'technical', name: 'Técnica' },
          { id: 'communication', name: 'Comunicação' },
          { id: 'management', name: 'Gerenciamento' }
        ]);
      }
    } catch (error) {
      console.error('Erro ao carregar categorias:', error);
      // Categorias padrão em caso de erro
      setCategories([
        { id: 'general', name: 'Geral' },
        { id: 'technical', name: 'Técnica' },
        { id: 'communication', name: 'Comunicação' },
        { id: 'management', name: 'Gerenciamento' }
      ]);
    }
  };

  const loadDepartments = async () => {
    try {
      // Idealmente, buscar departamentos da API
      const result = await apiService.get('/departments');
      if (result && result.data && Array.isArray(result.data)) {
        setDepartments(result.data);
      } else {
        // Departamentos padrão caso a API não retorne dados
        setDepartments([
          { id: 1, name: 'Tecnologia' },
          { id: 2, name: 'Marketing' },
          { id: 3, name: 'Vendas' },
          { id: 4, name: 'Recursos Humanos' }
        ]);
      }
    } catch (error) {
      console.error('Erro ao carregar departamentos:', error);
      // Departamentos padrão em caso de erro
      setDepartments([
        { id: 1, name: 'Tecnologia' },
        { id: 2, name: 'Marketing' },
        { id: 3, name: 'Vendas' },
        { id: 4, name: 'Recursos Humanos' }
      ]);
    }
  };

  const filterTasks = () => {
    let result = tasks;

    // Filtrar pelo termo de pesquisa (case insensitive)
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(task => 
        task.title?.toLowerCase().includes(term) || 
        task.description?.toLowerCase().includes(term)
      );
    }

    // Filtrar por status
    if (filterStatus !== 'all') {
      if (filterStatus === 'active') {
        result = result.filter(task => task.isActive);
      } else if (filterStatus === 'inactive') {
        result = result.filter(task => !task.isActive);
      } else if (filterStatus === 'completed') {
        result = result.filter(task => task.status === 'completed');
      } else if (filterStatus === 'pending') {
        result = result.filter(task => task.status === 'pending');
      }
    }

    // Filtrar por categoria
    if (filterCategory !== 'all') {
      result = result.filter(task => task.category === filterCategory);
    }

    // Filtrar por departamento
    if (filterDepartment !== 'all') {
      if (filterDepartment === 'general') {
        result = result.filter(task => task.isGeneral);
      } else {
        result = result.filter(task => task.departmentId === parseInt(filterDepartment));
      }
    }

    setFilteredTasks(result);
  };

  // Aplicar filtros quando os estados de filtro mudarem
  useEffect(() => {
    filterTasks();
  }, [searchTerm, filterStatus, filterCategory, filterDepartment, tasks]);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'general',
      points: 10,
      difficulty: 'easy',
      isActive: true,
      dueDate: '',
      isGeneral: true,
      isSprint: false,
      requirements: [],
      departmentId: null,
      teamId: null
    });
    setSelectedTask(null);
  };

  const handleAddNewTask = () => {
    resetForm();
    setModalMode('create');
    setShowModal(true);
  };

  const handleViewTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      setSelectedTask(task);
      setModalMode('view');
      setShowModal(true);
    }
  };

  const loadTaskForEdit = async (taskId) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      if (task) {
        setFormData({
          ...task,
          dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        });
        setSelectedTask(task);
        setModalMode('edit');
      }
    } catch (error) {
      console.error('Erro ao carregar tarefa para edição:', error);
    }
  };

  const handleEditTask = (taskId) => {
    loadTaskForEdit(taskId);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalLoading(true);

    try {
      const payload = {
        ...formData,
        points: Number(formData.points)
      };

      let result;
      if (modalMode === 'edit' && selectedTask) {
        result = await updateTask(selectedTask.id, payload);
      } else {
        result = await createTask(payload);
      }

      if (result) {
        setShowModal(false);
        loadTasks(); // Recarregar tarefas
        resetForm();
      }
    } catch (error) {
      console.error('Erro ao salvar tarefa:', error);
      alert('Erro ao salvar tarefa. Por favor, tente novamente.');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      const result = await deleteTask(taskId);
      if (result) {
        // Remover a tarefa do estado
        setTasks(tasks.filter(task => task.id !== taskId));
      }
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
      alert('Erro ao excluir tarefa. Por favor, tente novamente.');
    }
  };

  const statusOptions = [
    { value: 'all', label: 'Todos os Status' },
    { value: 'active', label: 'Ativo' },
    { value: 'inactive', label: 'Inativo' },
    { value: 'completed', label: 'Concluído' },
    { value: 'pending', label: 'Pendente' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'Todos os Departamentos' },
    { value: 'general', label: 'Tarefas Gerais' },
    ...departments.map(dept => ({ value: dept.id.toString(), label: dept.name }))
  ];

  const categoryOptions = [
    { value: 'all', label: 'Todas as Categorias' },
    ...categories.map(cat => ({ value: cat.id, label: cat.name }))
  ];

  const difficultyOptions = [
    { value: 'easy', label: 'Fácil' },
    { value: 'medium', label: 'Médio' },
    { value: 'hard', label: 'Difícil' }
  ];

  const columns = [
    {
      id: 'title',
      label: 'Título',
      className: styles.titleColumn,
      render: (row) => (
        <div className={styles.titleCell}>
          <span className={styles.taskTitle}>{row.title}</span>
          <span className={styles.taskDescription}>{row.description}</span>
        </div>
      )
    },
    {
      id: 'category',
      label: 'Categoria',
      className: styles.categoryColumn,
      render: (row) => (
        <span className={styles.cellCategory}>
          {categories.find(cat => cat.id === row.category)?.name || row.category || 'Geral'}
        </span>
      )
    },
    {
      id: 'points',
      label: 'Pontos',
      className: styles.pointsColumn,
      render: (row) => (
        <span className={styles.cellPoints}>{row.points}</span>
      )
    },
    {
      id: 'difficulty',
      label: 'Dificuldade',
      className: styles.difficultyColumn,
      render: (row) => {
        const difficultyMap = {
          easy: { label: 'Fácil', className: styles.difficultyEasy },
          medium: { label: 'Médio', className: styles.difficultyMedium },
          hard: { label: 'Difícil', className: styles.difficultyHard }
        };
        
        const difficulty = difficultyMap[row.difficulty] || 
          { label: row.difficulty || 'Médio', className: styles.difficultyMedium };
          
        return <span className={difficulty.className}>{difficulty.label}</span>;
      }
    },
    {
      id: 'status',
      label: 'Status',
      className: styles.statusColumn,
      render: (row) => (
        <span className={`${styles.status} ${row.isActive ? styles.statusActive : styles.statusInactive}`}>
          {row.isActive ? 'Ativa' : 'Inativa'}
        </span>
      )
    },
    {
      id: 'type',
      label: 'Tipo',
      className: styles.typeColumn,
      render: (row) => (
        <div className={styles.cellType}>
          {row.isGeneral && <span className={styles.typeBadge}>Geral</span>}
          {row.isSprint && <span className={`${styles.typeBadge} ${styles.typeSprint}`}>Sprint</span>}
          {!row.isGeneral && !row.isSprint && <span className={styles.typeBadge}>Específico</span>}
        </div>
      )
    },
    {
      id: 'actions',
      label: 'Ações',
      className: styles.actionsColumn,
      render: (row) => (
        <div className={styles.actions}>
          <button 
            onClick={() => handleViewTask(row.id)} 
            className={`${styles.actionButton} ${styles.viewButton}`}
            title="Ver detalhes"
          >
            Ver
          </button>
          <button 
            onClick={() => handleEditTask(row.id)} 
            className={`${styles.actionButton} ${styles.editButton}`}
            title="Editar tarefa"
          >
            Editar
          </button>
          <button 
            onClick={() => {
              if (window.confirm(`Tem certeza que deseja excluir a tarefa "${row.title}"?`)) {
                handleDelete(row.id);
              }
            }} 
            className={`${styles.actionButton} ${styles.deleteButton}`}
            title="Excluir tarefa"
          >
            Excluir
          </button>
        </div>
      )
    }
  ];

  return (
    <DefaultLayout>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Gerenciamento de Tarefas</h1>
        <Button 
          onClick={handleAddNewTask}
          color="primary"
          className={styles.addButton}
        >
          Nova Tarefa
        </Button>
      </div>

      {/* Filtros */}
      <div className={styles.filterRow}>
        <div className={styles.searchContainer}>
          <Input
            placeholder="Buscar tarefas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <div className={styles.filterContainer}>
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            options={statusOptions}
            placeholder="Status"
            className={styles.filterSelect}
          />
          <Combo
            value={filterCategory}
            onChange={(e) => {
              const value = e.target ? e.target.value : e;
              setFilterCategory(value);
            }}
            options={categoryOptions}
            placeholder="Categoria"
            className={styles.filterSelect}
          />
          <Select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            options={departmentOptions}
            placeholder="Departamento"
            className={styles.filterSelect}
          />
        </div>
      </div>

      {/* Tabela de tarefas */}
      {loading ? (
        <div className={styles.loadingContainer}>
          <Loading />
        </div>
      ) : (
        <>
          {filteredTasks.length > 0 ? (
            <Table
              data={filteredTasks}
              columns={columns}
              className={styles.tasksTable}
            />
          ) : (
            <div className={styles.emptyState}>
              {searchTerm || filterStatus !== 'all' || filterCategory !== 'all' || filterDepartment !== 'all' ? 
                'Nenhuma tarefa encontrada com os filtros atuais.' : 
                'Nenhuma tarefa cadastrada no sistema.'}
            </div>
          )}
        </>
      )}

      {/* Modal de Tarefa */}
      <TaskModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        onSuccess={loadTasks}
        task={selectedTask}
        mode={modalMode}
        categories={categories}
        departments={departments}
      />
    </DefaultLayout>
  );
}
