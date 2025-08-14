import React from 'react';
import styles from './styles.module.css';

const DataGrid = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = 'Nenhum dado encontrado',
  className = '',
  onRowClick,
  responsive = true,
  striped = true,
  hover = true,
  ...props
}) => {
  const tableClasses = `
    ${styles.table}
    ${responsive ? styles.responsive : ''}
    ${striped ? styles.striped : ''}
    ${hover ? styles.hover : ''}
    ${className}
  `.trim();

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <span>Carregando...</span>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className={styles.emptyIcon}>
            <path d="M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M19,19H5V5H19V19M17,17V15H15V17H17M13,17V15H11V17H13M9,17V15H7V17H9M17,13V11H15V13H17M13,13V11H11V13H13M9,13V11H7V13H9M17,9V7H7V9H17Z"/>
          </svg>
          <p>{emptyMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={tableClasses} {...props}>
          <thead className={styles.thead}>
            <tr>
              {columns.map((column, index) => (
                <th
                  key={column.key || index}
                  className={`${styles.th} ${column.className || ''}`}
                  style={{ 
                    width: column.width,
                    minWidth: column.minWidth,
                    textAlign: column.align || 'left',
                    ...column.style 
                  }}
                >
                  {column.title || column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {data.map((row, rowIndex) => (
              <tr
                key={row.id || rowIndex}
                className={`${styles.tr} ${onRowClick ? styles.clickable : ''}`}
                onClick={() => onRowClick && onRowClick(row, rowIndex)}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={`${row.id || rowIndex}-${column.key || colIndex}`}
                    className={`${styles.td} ${column.className || ''}`}
                    style={{ 
                      textAlign: column.align || 'left',
                      ...column.style 
                    }}
                  >
                    {column.render 
                      ? column.render(row[column.key], row, rowIndex)
                      : row[column.key]
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataGrid;
