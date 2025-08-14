import React from 'react';
import styles from './styles.module.css';

const Input = ({
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  onKeyPress,
  className = '',
  disabled = false,
  required = false,
  name = '',
  id = '',
  label = '',
  error = '',
  icon = null,
  variant = 'default', // default, search, form
  ...props
}) => {
  const inputClasses = `
    ${styles.input} 
    ${styles[variant]} 
    ${error ? styles.error : ''} 
    ${className}
  `.trim();

  return (
    <div className={styles.inputContainer}>
      {label && (
        <label htmlFor={id || name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={styles.inputWrapper}>
        {icon && <div className={styles.icon}>{icon}</div>}
        
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyPress={onKeyPress}
          className={inputClasses}
          disabled={disabled}
          required={required}
          name={name}
          id={id || name}
          {...props}
        />
      </div>
      
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Input;
