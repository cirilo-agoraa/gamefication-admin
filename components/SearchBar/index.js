import React from 'react';
import Input from '../Input';
import styles from './styles.module.css';

const SearchBar = ({
  value = '',
  onChange,
  placeholder = 'Pesquisar...',
  onClear,
  className = '',
  ...props
}) => {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ target: { value: '' } });
    }
  };

  const searchIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.71,20.29,18,16.61A9,9,0,1,0,16.61,18l3.68,3.68a1,1,0,0,0,1.42,0A1,1,0,0,0,21.71,20.29ZM11,18a7,7,0,1,1,7-7A7,7,0,0,1,11,18Z"/>
    </svg>
  );

  return (
    <div className={`${styles.searchContainer} ${className}`}>
      <Input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        variant="search"
        icon={searchIcon}
        className={styles.searchInput}
        {...props}
      />
      
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className={styles.clearButton}
          title="Limpar pesquisa"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
          </svg>
        </button>
      )}
    </div>
  );
};

export default SearchBar;
