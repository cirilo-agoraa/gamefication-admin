import styles from './Loading.module.css';

const Loading = ({ 
  type = 'spinner', 
  size = 'medium', 
  message = 'Carregando...', 
  fullScreen = false,
  tableMode = false,
  className = '' 
}) => {
  const containerClass = fullScreen 
    ? `${styles.fullScreenContainer} ${className}`
    : tableMode 
    ? `${styles.tableContainer} ${className}`
    : `${styles.container} ${className}`;

  const renderSpinner = () => (
    <div className={`${styles.spinner} ${styles[size]}`}>
      <div className={styles.spinnerRing}></div>
      <div className={styles.spinnerRing}></div>
      <div className={styles.spinnerRing}></div>
      <div className={styles.spinnerRing}></div>
    </div>
  );

  const renderDots = () => (
    <div className={`${styles.dots} ${styles[size]}`}>
      <div className={styles.dot}></div>
      <div className={styles.dot}></div>
      <div className={styles.dot}></div>
    </div>
  );

  const renderPulse = () => (
    <div className={`${styles.pulse} ${styles[size]}`}>
      <div className={styles.pulseRing}></div>
    </div>
  );

  const renderSkeleton = () => (
    <div className={styles.skeleton}>
      <div className={styles.skeletonHeader}></div>
      <div className={styles.skeletonLine}></div>
      <div className={styles.skeletonLine}></div>
      <div className={styles.skeletonLine}></div>
    </div>
  );

  const renderTableSkeleton = () => (
    <div className={styles.tableSkeleton}>
      <div className={styles.tableSkeletonHeader}>
        <div className={styles.tableSkeletonHeaderCell}></div>
        <div className={styles.tableSkeletonHeaderCell}></div>
        <div className={styles.tableSkeletonHeaderCell}></div>
        <div className={styles.tableSkeletonHeaderCell}></div>
        <div className={styles.tableSkeletonHeaderCell}></div>
      </div>
      {[1, 2, 3, 4, 5].map(row => (
        <div key={row} className={styles.tableSkeletonRow}>
          <div className={styles.tableSkeletonCell}></div>
          <div className={styles.tableSkeletonCell}></div>
          <div className={styles.tableSkeletonCell}></div>
          <div className={styles.tableSkeletonCell}></div>
          <div className={styles.tableSkeletonCell}></div>
        </div>
      ))}
    </div>
  );

  const renderLoader = () => {
    if (tableMode && type === 'skeleton') {
      return renderTableSkeleton();
    }
    
    switch (type) {
      case 'dots':
        return renderDots();
      case 'pulse':
        return renderPulse();
      case 'skeleton':
        return renderSkeleton();
      default:
        return renderSpinner();
    }
  };

  return (
    <div className={containerClass}>
      <div className={styles.content}>
        {tableMode && type !== 'skeleton' && renderLoader()}
        {tableMode && type === 'skeleton' ? renderTableSkeleton() : (
          !tableMode && (
            <>
              {type !== 'skeleton' && renderLoader()}
              {type === 'skeleton' ? renderSkeleton() : (
                <p className={styles.message}>{message}</p>
              )}
            </>
          )
        )}
        {tableMode && type !== 'skeleton' && (
          <p className={styles.message}>{message}</p>
        )}
      </div>
    </div>
  );
};

export default Loading;
