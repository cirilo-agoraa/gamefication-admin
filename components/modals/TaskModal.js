'use client';

import { useState, useEffect } from 'react';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Select from '@/components/Select';
import Combo from '@/components/Combo';
import Textarea from '@/components/Textarea';
import apiService from '@/lib/apiService';
import styles from './TaskModal.module.css';

export default function TaskModal({
  isOpen,
  onClose,
  onSuccess,
  task = null,
  mode = 'create', // create, edit, view
  categories = [],
  departments = []
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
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

  useEffect(() => {
    // Se estiver no modo de edição ou visualização e tiver uma tarefa
    if ((mode === 'edit' || mode === 'view') && task) {
      setFormData({
        ...task,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
      });
    } else {
      // Caso contrário, resetar para valores padrão
      resetForm();
    }
  }, [task, mode]);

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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'view') {
      onClose();
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        ...formData,
        points: Number(formData.points)
      };

      // Use as funções passadas pelo componente pai ou importar diretamente
      let result;
      if (mode === 'edit' && task) {
        result = await apiService.updateTask(task.id, payload);
      } else {
        result = await apiService.createTask(payload);
      }

      // Executar o callback de sucesso
      if (typeof onSuccess === 'function') {
        onSuccess();
      }

      // Fechar o modal e resetar o formulário
      onClose();
      resetForm();
    } catch (error) {
      console.error('Erro ao salvar tarefa:', error);
      alert('Erro ao salvar tarefa. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!task || !task.id) return;
    
    if (window.confirm(`Tem certeza que deseja excluir a tarefa "${task.title}"?`)) {
      setIsLoading(true);
      
      try {
        // Excluir a tarefa
        await apiService.deleteTask(task.id);
        
        // Executar o callback de sucesso
        if (typeof onSuccess === 'function') {
          onSuccess();
        }
        
        // Fechar o modal e resetar o formulário
        onClose();
        resetForm();
      } catch (error) {
        console.error('Erro ao excluir tarefa:', error);
        alert('Erro ao excluir tarefa. Por favor, tente novamente.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const difficultyOptions = [
    { value: 'easy', label: 'Fácil' },
    { value: 'medium', label: 'Médio' },
    { value: 'hard', label: 'Difícil' }
  ];

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>
            {mode === 'create' && 'Nova Tarefa'}
            {mode === 'edit' && 'Editar Tarefa'}
            {mode === 'view' && 'Detalhes da Tarefa'}
          </h2>
          <Button 
            className={styles.closeBtn}
            color="outline"
            size="sm"
            onClick={onClose}
          >
            ×
          </Button>
        </div>

        {isLoading ? (
          <div className={styles.modalLoading}>
            <div className={styles.spinner}></div>
            <p>Carregando...</p>
          </div>
        ) : mode === 'view' ? (
          <div className={styles.taskDetails}>
            <div className={styles.detailHeader}>
              <h3>{task?.title}</h3>
              <div className={styles.detailHeaderRight}>
                <span className={`${styles.status} ${task?.isActive ? styles.statusActive : styles.statusInactive}`}>
                  {task?.isActive ? 'Ativa' : 'Inativa'}
                </span>
                <span className={styles.pointsBadge}>{task?.points} pontos</span>
              </div>
            </div>
            <div className={styles.detailsGrid}>
              <div className={styles.detailColumn}>
                <div className={styles.detailGroup}>
                  <div className={styles.detailLabel}>Descrição</div>
                  <div className={styles.detailValue}>{task?.description || 'Sem descrição'}</div>
                </div>
                <div className={styles.detailGroup}>
                  <div className={styles.detailLabel}>Categoria</div>
                  <div className={styles.detailValue}>
                    <span className={styles.cellCategory}>
                      {categories.find(cat => cat.id === task?.category)?.name || task?.category || 'Geral'}
                    </span>
                  </div>
                </div>
                <div className={styles.detailGroup}>
                  <div className={styles.detailLabel}>Dificuldade</div>
                  <div className={styles.detailValue}>
                    {(() => {
                      const difficultyMap = {
                        easy: { label: 'Fácil', className: styles.difficultyEasy },
                        medium: { label: 'Médio', className: styles.difficultyMedium },
                        hard: { label: 'Difícil', className: styles.difficultyHard }
                      };
                      const difficulty = difficultyMap[task?.difficulty] || 
                        { label: task?.difficulty || 'Médio', className: styles.difficultyMedium };
                      return <span className={difficulty.className}>{difficulty.label}</span>;
                    })()}
                  </div>
                </div>
              </div>
              <div className={styles.detailColumn}>
                <div className={styles.detailGroup}>
                  <div className={styles.detailLabel}>Status</div>
                  <div className={styles.detailValue}>
                    {task?.status === 'completed' ? 'Concluída' : 'Pendente'}
                  </div>
                </div>
                <div className={styles.detailGroup}>
                  <div className={styles.detailLabel}>Data de Vencimento</div>
                  <div className={styles.detailValue}>
                    {task?.dueDate 
                      ? new Date(task.dueDate).toLocaleDateString('pt-BR') 
                      : 'Sem prazo definido'}
                  </div>
                </div>
                <div className={styles.detailGroup}>
                  <div className={styles.detailLabel}>Tipo</div>
                  <div className={styles.detailValue}>
                    <div className={styles.cellType}>
                      {task?.isGeneral && <span className={styles.typeBadge}>Geral</span>}
                      {task?.isSprint && <span className={`${styles.typeBadge} ${styles.typeSprint}`}>Sprint</span>}
                      {task && !task.isGeneral && !task.isSprint && <span className={styles.typeBadge}>Específico</span>}
                    </div>
                  </div>
                </div>
                <div className={styles.detailGroup}>
                  <div className={styles.detailLabel}>Data de Criação</div>
                  <div className={styles.detailValue}>
                    {task?.createdAt 
                      ? new Date(task.createdAt).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }) 
                      : 'N/A'}
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.formActions}>
              <div className={styles.actionLeft}>
                <Button
                  onClick={handleDelete}
                  color="danger"
                >
                  Excluir
                </Button>
              </div>
              <div className={styles.actionRight}>
                <Button
                  onClick={onClose}
                  color="outline"
                >
                  Fechar
                </Button>
                <Button
                  onClick={() => {
                    // Aqui você pode implementar a lógica para mudar para o modo de edição
                    // Por exemplo, passando o evento para o componente pai
                  }}
                  color="primary"
                >
                  Editar
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <form className={styles.taskForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <Input
                label="Título"
                value={formData.title || ''}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
                disabled={isLoading}
                placeholder="Digite o título da tarefa"
              />
            </div>
            <div className={styles.formGroup}>
              <Textarea
                label="Descrição"
                value={formData.description || ''}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={4}
                disabled={isLoading}
                placeholder="Digite a descrição da tarefa"
              />
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <Combo
                  label="Categoria"
                  value={formData.category || 'general'}
                  onChange={(e) => {
                    const value = e.target ? e.target.value : e;
                    setFormData({...formData, category: value});
                  }}
                  options={categories.length > 0 
                    ? categories.map(cat => ({ value: cat.id, label: cat.name }))
                    : [{ value: 'general', label: 'Geral' }]}
                  disabled={isLoading}
                />
              </div>
              <div className={styles.formGroup}>
                <Select
                  label="Dificuldade"
                  value={formData.difficulty || 'easy'}
                  onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
                  options={difficultyOptions}
                  disabled={isLoading}
                />
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <Input
                  label="Pontos"
                  type="number"
                  value={formData.points || 10}
                  onChange={(e) => setFormData({...formData, points: e.target.value})}
                  min="1"
                  disabled={isLoading}
                />
              </div>
              <div className={styles.formGroup}>
                <Input
                  label="Data de Vencimento"
                  type="date"
                  value={formData.dueDate || ''}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                  disabled={isLoading}
                />
              </div>
            </div>
            <div className={styles.checkboxGroup}>
              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                  disabled={isLoading}
                />
                Tarefa Ativa
              </label>
              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={formData.isGeneral}
                  onChange={(e) => setFormData({...formData, isGeneral: e.target.checked})}
                  disabled={isLoading}
                />
                Tarefa Geral (todos os departamentos)
              </label>
            </div>
            <div className={styles.formActions}>
              <Button
                type="button"
                onClick={onClose}
                color="outline"
                disabled={isLoading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                color="primary"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className={styles.buttonLoading}>
                    <span className={styles.buttonSpinner}></span>
                    Salvando...
                  </span>
                ) : (
                  mode === 'edit' ? 'Salvar Alterações' : 'Criar Tarefa'
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
