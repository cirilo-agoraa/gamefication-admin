'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Select from '@/components/Select';
import styles from './DepartmentModal.module.css';
import apiService from '@/lib/apiService';

export default function DepartmentModal({ isOpen, onClose, onSuccess, categories, setCategories }) {
  const [newCategory, setNewCategory] = useState({ name: '', color: '#1976d2' });
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState('create'); // create, edit, view
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentTab, setCurrentTab] = useState('create'); // create, list

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Mostrar toast de carregamento
    const toastLoading = toast.loading(
      mode === 'create' ? 'Criando departamento...' : 'Atualizando departamento...'
    );
    
    try {
      if (mode === 'create') {
        // Tentar criar departamento na API
        const result = await apiService.createCategory({
          name: newCategory.name,
          color: newCategory.color
        });
        
        toast.success('Departamento criado com sucesso!', { id: toastLoading });
      } else if (mode === 'edit' && selectedCategory) {
        // Atualizar departamento existente
        await apiService.updateCategory(selectedCategory.id, {
          name: newCategory.name,
          color: newCategory.color
        });
        
        toast.success('Departamento atualizado com sucesso!', { id: toastLoading });
      }
      
      // Recarregar lista de departamentos
      if (typeof onSuccess === 'function') {
        await onSuccess();
      }
      
      // Limpar e fechar modal
      resetForm();
      onClose();
    } catch (err) {
      console.error('Erro ao salvar departamento:', err);
      toast.error(
        `Erro ao ${mode === 'create' ? 'criar' : 'atualizar'} departamento: ${err.message || 'Tente novamente'}`, 
        { id: toastLoading }
      );
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setNewCategory({
      name: category.label || category.name,
      color: category.color
    });
    setMode('edit');
    setCurrentTab('create');
  };
  
  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm('Tem certeza que deseja excluir este departamento?')) {
      setIsLoading(true);
      
      // Mostrar toast de carregamento
      const toastLoading = toast.loading('Excluindo departamento...');
      
      try {
        await apiService.deleteCategory(categoryId);
        
        // Recarregar lista de departamentos
        if (typeof onSuccess === 'function') {
          await onSuccess();
        }
        
        toast.success('Departamento excluído com sucesso!', { id: toastLoading });
      } catch (err) {
        console.error('Erro ao excluir departamento:', err);
        toast.error(`Erro ao excluir departamento: ${err.message || 'Tente novamente'}`, { id: toastLoading });
      } finally {
        setIsLoading(false);
      }
    }
  };
  
  const resetForm = () => {
    setNewCategory({ name: '', color: '#1976d2' });
    setSelectedCategory(null);
    setMode('create');
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>{mode === 'create' ? 'Adicionar Departamento' : 'Editar Departamento'}</h2>
          <Button 
            color="outline" 
            size="sm" 
            className={styles.closeBtn} 
            onClick={onClose}
          >
            ×
          </Button>
        </div>
        
        <div className={styles.modalTabs}>
          <button 
            className={`${styles.tabButton} ${currentTab === 'create' ? styles.active : ''}`}
            onClick={() => setCurrentTab('create')}
          >
            {mode === 'create' ? 'Criar Departamento' : 'Editar Departamento'}
          </button>
          <button 
            className={`${styles.tabButton} ${currentTab === 'list' ? styles.active : ''}`}
            onClick={() => setCurrentTab('list')}
          >
            Listar Departamentos
          </button>
        </div>

        {isLoading && (
          <div className={styles.loadingContainer}>
            <div className={styles.spinner}></div>
            <p>Carregando...</p>
          </div>
        )}
        
        {!isLoading && currentTab === 'create' && (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <Input
                type="text"
                id="newCategory"
                name="newCategory"
                label="Nome do departamento"
                placeholder="Digite o nome do departamento"
                required
                value={newCategory.name}
                onChange={e => setNewCategory({ ...newCategory, name: e.target.value })}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="categoryColor">Cor do departamento</label>
              <div className={styles.colorPickerWrapper}>
                <input
                  type="color"
                  id="categoryColor"
                  name="categoryColor"
                  value={newCategory.color}
                  onChange={e => setNewCategory({ ...newCategory, color: e.target.value })}
                  className={styles.colorPicker}
                />
                <div 
                  className={styles.colorPreview} 
                  style={{ backgroundColor: newCategory.color }}
                ></div>
                <span className={styles.colorValue}>{newCategory.color}</span>
              </div>
            </div>
            <div className={styles.formActions}>
              {mode === 'edit' && (
                <Button 
                  type="button" 
                  color="secondary" 
                  onClick={resetForm}
                >
                  Cancelar Edição
                </Button>
              )}
              <Button 
                type="button" 
                color="outline" 
                onClick={onClose}
              >
                Fechar
              </Button>
              <Button 
                type="submit" 
                color="primary"
                disabled={isLoading}
              >
                {isLoading ? 'Salvando...' : mode === 'create' ? 'Salvar Departamento' : 'Atualizar Departamento'}
              </Button>
            </div>
          </form>
        )}

        {!isLoading && currentTab === 'list' && (
          <div className={styles.categoriesList}>
            <h3>Departamentos Cadastrados</h3>
            {categories && categories.length > 0 ? (
              <div className={styles.categoriesGrid}>
                {categories.map(category => (
                  <div key={category.value} className={styles.categoryCard}>
                    <div className={styles.categoryLeftSection}>
                      <div 
                        className={styles.categoryColor} 
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <div className={styles.categoryInfo}>
                        <h4>{category.label || category.name}</h4>
                      </div>
                    </div>
                    <div className={styles.categoryActions}>
                      <button 
                        className={styles.editBtn} 
                        onClick={() => handleEditCategory(category)}
                      >
                        Editar
                      </button>
                      <button 
                        className={styles.deleteBtn} 
                        onClick={() => handleDeleteCategory(category.value)}
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.emptyMessage}>Nenhum departamento cadastrado.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
