import React from 'react';
import styles from './styles.module.css';

const Textarea = ({
  value = '',
  onChange,
  className = '',
  disabled = false,
  required = false,
  name = '',
  id = '',
  label = '',
  placeholder = '',
  error = '',
  rows = 4,
  maxLength,
  resize = 'vertical', // none, vertical, horizontal, both
  variant = 'default', // default, form
  ...props
}) => {
  const textareaClasses = `
    ${styles.textarea} 
    ${styles[variant]} 
    ${styles[resize]} 
    ${error ? styles.error : ''} 
    ${className}
  `.trim();

  return (
    <div className={styles.textareaContainer}>
      {label && (
        <label htmlFor={id || name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <textarea
        value={value}
        onChange={onChange}
        className={textareaClasses}
        disabled={disabled}
        required={required}
        name={name}
        id={id || name}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        {...props}
      />
      
      <div className={styles.footer}>
        {error && <span className={styles.errorMessage}>{error}</span>}
        {maxLength && (
          <span className={styles.charCount}>
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
};

export default Textarea;
