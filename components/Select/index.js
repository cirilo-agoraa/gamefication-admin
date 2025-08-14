import React from 'react';
import styles from './styles.module.css';

const Select = ({
  options = [],
  value = '',
  onChange,
  className = '',
  disabled = false,
  required = false,
  name = '',
  id = '',
  label = '',
  placeholder = 'Selecione...',
  error = '',
  variant = 'default', // default, form
  ...props
}) => {
  const selectClasses = `
    ${styles.select} 
    ${styles[variant]} 
    ${error ? styles.error : ''} 
    ${className}
  `.trim();

  return (
    <div className={styles.selectContainer}>
      {label && (
        <label htmlFor={id || name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={styles.selectWrapper}>
        <select
          value={value}
          onChange={onChange}
          className={selectClasses}
          disabled={disabled}
          required={required}
          name={name}
          id={id || name}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option, index) => (
            <option 
              key={option.value || option.id || index} 
              value={option.value || option.id}
            >
              {option.label || option.name || option}
            </option>
          ))}
        </select>
        
        <div className={styles.selectIcon}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"/>
          </svg>
        </div>
      </div>
      
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Select;
