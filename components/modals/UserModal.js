'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Select from '@/components/Select';
import styles from './UserModal.module.css';
import apiService from '@/lib/apiService';

export default function UserModal({ 
  isOpen, 
  onClose, 
  onSuccess, 
  mode = 'create', 
  user = null,
  categories = []
}) {
  
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    level: 1,
    totalPoints: 0,
    status: 'active',
    category: '',
    departmentId: ''
  });

  useEffect(() => {
    // Se estiver em modo de edição ou visualização e tiver um usuário
    if ((mode === 'edit' || mode === 'view') && user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        level: user.level || 1,
        totalPoints: user.points || user.totalPoints || 0,
        status: user.isActive ? 'active' : 'inactive',
        category: user.category || '',
        departmentId: user.category || user.departmentId || ''
      });
    } else {
      // Caso contrário, resetar para valores padrão
      setFormData({
        name: '',
        email: '',
        level: 1,
        totalPoints: 0,
        status: 'active',
        category: '',
        departmentId: ''
      });
    }
  }, [user, mode]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'view') {
      onClose();
      return;
    }

    setIsLoading(true);
    
    // Mostra um toast carregando
    const toastLoading = toast.loading(
      mode === 'create' ? 'Criando usuário...' : 'Atualizando usuário...'
    );
    
    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        level: parseInt(formData.level || 1),
        points: parseInt(formData.totalPoints || 0),
        isActive: formData.status === 'active',
        categoryId: formData.departmentId || formData.category,
        departmentId: formData.departmentId || formData.category
      };

      if (mode === 'create') {
        await apiService.createUser(userData);
        toast.success('Usuário criado com sucesso!', { id: toastLoading });
      } else if (mode === 'edit' && user) {
        await apiService.updateUser(user.id, userData);
        toast.success('Usuário atualizado com sucesso!', { id: toastLoading });
      }

      // Executa o callback de sucesso para atualizar os dados na lista
      if (typeof onSuccess === 'function') {
        onSuccess();
      }
      
      // Fecha o modal
      onClose();
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
      toast.error(
        `Erro ao ${mode === 'create' ? 'criar' : 'atualizar'} usuário: ${error.message || 'Tente novamente'}`, 
        { id: toastLoading }
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>
            {mode === 'create' && 'Criar Novo Usuário'}
            {mode === 'edit' && 'Editar Usuário'}
            {mode === 'view' && 'Detalhes do Usuário'}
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
          <div className={styles.userDetails}>
            <div className={styles.userHeader}>
              <div className={styles.userAvatar}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3>{user?.name}</h3>
                <p className={styles.userEmail}>{user?.email}</p>
                <div className={user?.isActive ? styles.activeStatus : styles.inactiveStatus}>
                  {user?.isActive ? 'Ativo' : 'Inativo'}
                </div>
              </div>
            </div>

            <div className={styles.detailsSection}>
              <h4>Informações Básicas</h4>
              <div className={styles.detailsGrid}>
                <div className={styles.detailGroup}>
                  <label>Nível:</label>
                  <div className={styles.levelBadge}>
                    {user?.level || 1}
                  </div>
                </div>
                <div className={styles.detailGroup}>
                  <label>Total de Pontos:</label>
                  <div className={styles.pointsBadge}>
                    {user?.points || user?.totalPoints || 0}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.detailsSection}>
              <h4>Departamento</h4>
              {categories.find(c => c.value === user?.category || c.value === String(user?.departmentId)) ? (
                <div className={styles.departmentCard}>
                  <div 
                    className={styles.departmentColor}
                    style={{
                      backgroundColor: categories.find(
                        c => c.value === user?.category || c.value === String(user?.departmentId)
                      )?.color || '#cccccc'
                    }}
                  ></div>
                  <span>
                    {categories.find(c => c.value === user?.category || c.value === String(user?.departmentId))?.label || 'Não definido'}
                  </span>
                </div>
              ) : (
                <p className={styles.noDepartment}>Nenhum departamento atribuído</p>
              )}
            </div>

            <div className={styles.formActions}>
              <Button color="outline" onClick={onClose}>Fechar</Button>
              {mode === 'view' && (
                <Button 
                  color="primary" 
                  onClick={() => {
                    // Aqui você pode implementar a lógica para mudar para o modo de edição
                    // Por exemplo, passando o evento para o componente pai
                  }}
                >
                  Editar
                </Button>
              )}
            </div>
          </div>
        ) : (
          <form className={styles.userForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <Input
                type="text"
                id="name"
                name="name"
                label="Nome"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Digite o nome"
              />
            </div>

            <div className={styles.formGroup}>
              <Input
                type="email"
                id="email"
                name="email"
                label="Email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Digite o email"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.sectionLabel}>Departamento</label>
              {categories.length > 0 ? (
                <div className={styles.categoryList}>
                  {categories.map(cat => (
                    <div 
                      key={cat.value} 
                      className={`${styles.categoryItem} ${
                        formData.departmentId === cat.value || formData.category === cat.value ? styles.selected : ''
                      }`}
                      onClick={() => setFormData(prev => ({ ...prev, departmentId: cat.value, category: cat.value }))}
                    >
                      <div 
                        className={styles.categoryColor} 
                        style={{ backgroundColor: cat.color }} 
                      />
                      <span className={styles.categoryName}>{cat.label}</span>
                      {(formData.departmentId === cat.value || formData.category === cat.value) && (
                        <span className={styles.checkmark}>✓</span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyCategories}>
                  Nenhum departamento disponível
                </div>
              )}
            </div>

            {/* Removidos campos de nível e pontos - usuários iniciam no nível 1 com 0 pontos */}

            <div className={styles.formGroup}>
              <label className={styles.sectionLabel}>Status</label>
              <div className={styles.statusToggle}>
                <button
                  type="button"
                  className={`${styles.statusButton} ${formData.status === 'active' ? styles.active : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, status: 'active' }))}
                >
                  <span className={styles.statusDot}></span>
                  Ativo
                </button>
                <button
                  type="button"
                  className={`${styles.statusButton} ${formData.status === 'inactive' ? styles.inactive : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, status: 'inactive' }))}
                >
                  <span className={styles.statusDot}></span>
                  Inativo
                </button>
              </div>
            </div>

            <div className={styles.formActions}>
              <Button type="button" color="outline" onClick={onClose}>Cancelar</Button>
              <Button type="submit" color="primary" disabled={isLoading}>
                {isLoading ? 'Salvando...' : 'Salvar'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
