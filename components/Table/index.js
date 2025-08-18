'use client';

import { useState, useMemo, useEffect } from 'react';
import styles from './styles.module.css';

/**
 * Componente de tabela customizável com ordenação e paginação
 * @param {Object} props
 * @param {Array} props.data - Dados a serem exibidos na tabela
 * @param {Array} props.columns - Definição das colunas
 * @param {number} props.itemsPerPage - Itens por página (padrão: 10)
 * @param {boolean} props.showPagination - Exibir controles de paginação (padrão: true)
 * @param {string} props.defaultSort - Campo padrão para ordenação
 * @param {boolean} props.defaultSortDirection - Direção padrão de ordenação (true = asc, false = desc)
 * @param {Function} props.onRowClick - Função executada ao clicar em uma linha
 * @param {boolean} props.striped - Linhas zebradas (padrão: true)
 * @param {boolean} props.hoverable - Destacar linha ao passar o mouse (padrão: true)
 * @param {boolean} props.bordered - Adicionar borda à tabela (padrão: true)
 * @param {boolean} props.compact - Modo compacto (padrão: false)
 * @param {string} props.emptyMessage - Mensagem quando não houver dados (padrão: "Nenhum dado encontrado")
 */
export default function Table({
  data = [],
  columns = [],
  itemsPerPage = 10,
  showPagination = true,
  defaultSort = null,
  defaultSortDirection = true, // true = asc, false = desc
  onRowClick = null,
  striped = true,
  hoverable = true,
  bordered = true,
  compact = false,
  loading = false,
  emptyMessage = "Nenhum dado encontrado"
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState(defaultSort);
  const [sortDirection, setSortDirection] = useState(defaultSortDirection);
  
  // Resetar para a primeira página quando os dados mudam
  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  // Ordenar os dados
  const sortedData = useMemo(() => {
    if (!sortField || !Array.isArray(data) || data.length === 0) return Array.isArray(data) ? data : [];
    
    return [...data].sort((a, b) => {
      // Verificação de segurança para objetos nulos ou indefinidos
      if (!a || !b) return 0;
      
      // Verificar se os objetos têm a propriedade
      if (!a.hasOwnProperty(sortField) && !b.hasOwnProperty(sortField)) return 0;
      if (!a.hasOwnProperty(sortField)) return sortDirection ? 1 : -1;
      if (!b.hasOwnProperty(sortField)) return sortDirection ? -1 : 1;
      
      // Obter o valor do campo
      const aValue = typeof a[sortField] === 'string' ? a[sortField].toLowerCase() : a[sortField];
      const bValue = typeof b[sortField] === 'string' ? b[sortField].toLowerCase() : b[sortField];
      
      // Se algum valor for nulo, tratá-lo adequadamente
      if (aValue === null && bValue === null) return 0;
      if (aValue === null) return sortDirection ? 1 : -1;
      if (bValue === null) return sortDirection ? -1 : 1;
      
      // Comparar números
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection ? aValue - bValue : bValue - aValue;
      }
      
      // Comparar datas
      if (aValue instanceof Date && bValue instanceof Date) {
        return sortDirection ? aValue - bValue : bValue - aValue;
      }
      
      // Comparar strings
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection 
          ? aValue.localeCompare(bValue) 
          : bValue.localeCompare(aValue);
      }
      
      // Caso padrão
      return sortDirection
        ? (aValue > bValue ? 1 : -1)
        : (bValue > aValue ? 1 : -1);
    });
  }, [data, sortField, sortDirection]);

  // Calcular os dados paginados
  const paginatedData = useMemo(() => {
    if (!showPagination) return sortedData;
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedData, currentPage, itemsPerPage, showPagination]);

  // Calcular o número total de páginas
  const totalPages = useMemo(() => {
    return Math.ceil(sortedData.length / itemsPerPage);
  }, [sortedData.length, itemsPerPage]);

  // Alterar ordenação
  const handleSort = (field) => {
    if (sortField === field) {
      // Inverter a direção se clicar no mesmo campo
      setSortDirection(!sortDirection);
    } else {
      // Novo campo, definir direção padrão (ascendente)
      setSortField(field);
      setSortDirection(true);
    }
  };

  // Calcular classes CSS da tabela
  const tableClasses = [
    styles.table,
    striped ? styles.striped : '',
    hoverable ? styles.hoverable : '',
    bordered ? styles.bordered : '',
    compact ? styles.compact : ''
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.tableContainer}>
      {/* Tabela */}
      <table className={tableClasses}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th 
                key={index}
                className={column.sortable !== false ? styles.sortable : ''}
                onClick={() => column.sortable !== false && handleSort(column.field)}
                style={column.width ? { width: column.width } : {}}
              >
                <div className={styles.thContent}>
                  <span>{column.header}</span>
                  {column.sortable !== false && sortField === column.field && (
                    <span className={styles.sortIcon}>
                      {sortDirection ? '▲' : '▼'}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className={styles.loadingMessage}>
                <div className={styles.spinner}></div>
                <span>Carregando...</span>
              </td>
            </tr>
          ) : Array.isArray(paginatedData) && paginatedData.length > 0 ? (
            paginatedData.map((row, rowIndex) => (
              <tr 
                key={(row && row.id) ? row.id : rowIndex} 
                onClick={() => row && onRowClick && onRowClick(row)}
                className={onRowClick ? styles.clickable : ''}
              >
                {columns.map((column, colIndex) => (
                  <td 
                    key={colIndex}
                    className={column.className || ''}
                    style={{
                      ...(column.style || {}),
                      ...(column.width ? { width: column.width } : {})
                    }}
                  >
                    {(() => {
                      try {
                        // Usar renderizador personalizado se existir
                        if (column.render) {
                          return column.render(row);
                        }
                        
                        // Segurança para objetos nulos
                        if (!row) return '-';
                        
                        // Se o valor for undefined ou null, retornar string vazia
                        if (row[column.field] === undefined || row[column.field] === null) {
                          return '-';
                        }
                        
                        // Se o valor for um objeto, tentar extrair uma representação string adequada
                        if (typeof row[column.field] === 'object') {
                          // Verificar se é uma data e formatá-la
                          if (row[column.field] instanceof Date) {
                            return row[column.field].toLocaleDateString();
                          }
                          
                          // Tentar extrair propriedades comuns que representam o objeto
                          if (row[column.field].name) return row[column.field].name;
                          if (row[column.field].id) return String(row[column.field].id);
                          if (row[column.field].title) return row[column.field].title;
                          if (row[column.field].label) return row[column.field].label;
                          
                          // Se tiver método toString personalizado
                          if (typeof row[column.field].toString === 'function' && 
                              row[column.field].toString !== Object.prototype.toString) {
                            return row[column.field].toString();
                          }
                          
                          // Último recurso: indicar que é um objeto
                          return '[Objeto]';
                        }
                        
                        // Para outros tipos, converter para string
                        return String(row[column.field]);
                      } catch (error) {
                        console.error('Erro ao renderizar célula:', error);
                        return '-';
                      }
                    })()}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className={styles.emptyMessage}>
                <div className={styles.emptyStateContainer}>
                  <span className={styles.emptyIcon}>📋</span>
                  <p>{emptyMessage}</p>
                  {/* Podemos adicionar uma mensagem secundária opcional aqui se necessário */}
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Paginação */}
      {showPagination && totalPages > 1 && (
        <div className={styles.pagination}>
          <button 
            onClick={() => setCurrentPage(1)} 
            disabled={currentPage === 1}
            className={styles.paginationButton}
          >
            &laquo;
          </button>
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
            disabled={currentPage === 1}
            className={styles.paginationButton}
          >
            &lsaquo;
          </button>
          
          <span className={styles.pageInfo}>
            Página {currentPage} de {totalPages}
          </span>
          
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
            disabled={currentPage === totalPages}
            className={styles.paginationButton}
          >
            &rsaquo;
          </button>
          <button 
            onClick={() => setCurrentPage(totalPages)} 
            disabled={currentPage === totalPages}
            className={styles.paginationButton}
          >
            &raquo;
          </button>
        </div>
      )}
    </div>
  );
}
