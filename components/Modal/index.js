'use client';

import React, { useEffect } from 'react';
import styles from './styles.module.css';
import { Button } from '@/components';

/**
 * Componente de Modal reutilizável
 * @param {Object} props
 * @param {boolean} props.isOpen - Se o modal está aberto ou não
 * @param {Function} props.onClose - Função executada ao fechar o modal
 * @param {string} props.title - Título do modal
 * @param {React.ReactNode} props.children - Conteúdo do modal
 * @param {string} props.size - Tamanho do modal (sm, md, lg, xl)
 * @param {React.ReactNode} props.footer - Rodapé do modal (opcional)
 * @param {boolean} props.closeOnClickOutside - Se o modal deve fechar ao clicar fora (padrão: true)
 * @param {boolean} props.closeOnEsc - Se o modal deve fechar ao pressionar ESC (padrão: true)
 * @param {string} props.className - Classes CSS adicionais
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  footer,
  closeOnClickOutside = true,
  closeOnEsc = true,
  className = '',
}) {
  // Impedir o scroll do body quando o modal estiver aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Listener para fechar o modal ao pressionar ESC
  useEffect(() => {
    if (!closeOnEsc) return;

    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose, closeOnEsc]);

  if (!isOpen) return null;

  // Manipular clique fora do modal
  const handleOverlayClick = (e) => {
    if (closeOnClickOutside && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={handleOverlayClick}>
      <div className={`${styles.modal} ${styles[size]} ${className}`}>
        {/* Cabeçalho do Modal */}
        <div className={styles.modalHeader}>
          <h2>{title}</h2>
          <button 
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Fechar modal"
          >
            ×
          </button>
        </div>

        {/* Conteúdo do Modal */}
        <div className={styles.modalContent}>
          {children}
        </div>

        {/* Rodapé do Modal (opcional) */}
        {footer && <div className={styles.modalFooter}>{footer}</div>}
      </div>
    </div>
  );
}

// Componentes adicionais para tornar o uso mais fácil
export const ModalActions = ({ children, align = 'right', className = '' }) => (
  <div className={`${styles.modalActions} ${styles[`align${align.charAt(0).toUpperCase() + align.slice(1)}`]} ${className}`}>
    {children}
  </div>
);

export const ModalContent = ({ children, className = '' }) => (
  <div className={`${styles.modalBody} ${className}`}>
    {children}
  </div>
);

export const ModalFormGroup = ({ children, className = '' }) => (
  <div className={`${styles.formGroup} ${className}`}>
    {children}
  </div>
);

export const ModalFormRow = ({ children, className = '' }) => (
  <div className={`${styles.formRow} ${className}`}>
    {children}
  </div>
);

export const ModalConfirm = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Confirmação', 
  message = 'Tem certeza que deseja continuar?',
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  danger = false,
  isLoading = false
}) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    size="sm"
  >
    <ModalContent>
      <p className={styles.confirmMessage}>{message}</p>
    </ModalContent>
    
    <ModalActions>
      <Button 
        onClick={onClose} 
        color="secondary"
        disabled={isLoading}
      >
        {cancelText}
      </Button>
      <Button 
        onClick={onConfirm} 
        color={danger ? 'danger' : 'primary'}
        disabled={isLoading}
      >
        {isLoading ? 'Processando...' : confirmText}
      </Button>
    </ModalActions>
  </Modal>
);
