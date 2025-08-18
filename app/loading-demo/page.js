'use client';

import { useState } from 'react';
import { Loading } from '@/components';
import styles from './LoadingDemo.module.css';

export default function LoadingDemo() {
  const [currentType, setCurrentType] = useState('spinner');
  const [currentSize, setCurrentSize] = useState('medium');
  const [showFullScreen, setShowFullScreen] = useState(false);

  const types = [
    { value: 'spinner', label: 'Spinner Colorido' },
    { value: 'dots', label: 'Dots Animados' },
    { value: 'pulse', label: 'Pulse' },
    { value: 'skeleton', label: 'Skeleton' }
  ];

  const sizes = [
    { value: 'small', label: 'Pequeno' },
    { value: 'medium', label: 'Médio' },
    { value: 'large', label: 'Grande' }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Demonstração - Componente Loading</h1>
        <p>Diferentes tipos e tamanhos de loading disponíveis</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlGroup}>
          <label>Tipo de Loading:</label>
          <select 
            value={currentType} 
            onChange={(e) => setCurrentType(e.target.value)}
            className={styles.select}
          >
            {types.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.controlGroup}>
          <label>Tamanho:</label>
          <select 
            value={currentSize} 
            onChange={(e) => setCurrentSize(e.target.value)}
            className={styles.select}
          >
            {sizes.map(size => (
              <option key={size.value} value={size.value}>
                {size.label}
              </option>
            ))}
          </select>
        </div>

        <button 
          onClick={() => setShowFullScreen(true)}
          className={styles.fullScreenBtn}
        >
          Testar Tela Cheia
        </button>
      </div>

      <div className={styles.examples}>
        <div className={styles.example}>
          <h3>Loading Atual:</h3>
          <div className={styles.previewContainer}>
            <Loading 
              type={currentType}
              size={currentSize}
              message={`Loading ${currentType} - ${currentSize}`}
            />
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.gridItem}>
            <h4>Spinner - Pequeno</h4>
            <Loading type="spinner" size="small" message="Carregando..." />
          </div>
          
          <div className={styles.gridItem}>
            <h4>Dots - Médio</h4>
            <Loading type="dots" size="medium" message="Processando..." />
          </div>
          
          <div className={styles.gridItem}>
            <h4>Pulse - Grande</h4>
            <Loading type="pulse" size="large" message="Sincronizando..." />
          </div>
          
          <div className={styles.gridItem}>
            <h4>Skeleton</h4>
            <Loading type="skeleton" message="Carregando dados..." />
          </div>
        </div>
      </div>

      {showFullScreen && (
        <Loading 
          type="spinner"
          size="large"
          message="Loading em tela cheia - clique para fechar"
          fullScreen={true}
          onClick={() => setShowFullScreen(false)}
        />
      )}
    </div>
  );
}
