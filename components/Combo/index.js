import React, { useState, useRef, useEffect } from 'react';
import styles from './styles.module.css';

const Combo = ({
  options = [],
  value = '',
  onChange,
  className = '',
  disabled = false,
  required = false,
  name = '',
  id = '',
  label = '',
  placeholder = 'Selecione ou digite...',
  error = '',
  variant = 'default', // default, form
  searchable = true,
  clearable = false,
  noOptionsMessage = 'Nenhuma opção encontrada',
  maxHeight = '200px',
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  
  const comboRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Encontrar a opção selecionada
  const selectedOption = options.find(opt => 
    (opt.value || opt.id) === value
  );

  const comboClasses = `
    ${styles.combo} 
    ${styles[variant]} 
    ${error ? styles.error : ''} 
    ${disabled ? styles.disabled : ''}
    ${className}
  `.trim();

  // Filtrar opções baseado na busca
  useEffect(() => {
    if (!searchable || !searchTerm) {
      setFilteredOptions(options);
      return;
    }

    const filtered = options.filter(option => {
      const label = option.label || option.name || option.toString();
      return label.toLowerCase().includes(searchTerm.toLowerCase());
    });
    
    setFilteredOptions(filtered);
    setHighlightedIndex(-1);
  }, [searchTerm, options, searchable]);

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (comboRef.current && !comboRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Navegação por teclado
  const handleKeyDown = (e) => {
    if (disabled) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex(prev => 
            prev < filteredOptions.length - 1 ? prev + 1 : 0
          );
        }
        break;
      
      case 'ArrowUp':
        e.preventDefault();
        if (isOpen) {
          setHighlightedIndex(prev => 
            prev > 0 ? prev - 1 : filteredOptions.length - 1
          );
        }
        break;
      
      case 'Enter':
        e.preventDefault();
        if (isOpen && highlightedIndex >= 0) {
          handleOptionSelect(filteredOptions[highlightedIndex]);
        } else if (!isOpen) {
          setIsOpen(true);
        }
        break;
      
      case 'Escape':
        setIsOpen(false);
        setSearchTerm('');
        setHighlightedIndex(-1);
        inputRef.current?.blur();
        break;
      
      case 'Tab':
        setIsOpen(false);
        setSearchTerm('');
        break;
    }
  };

  const handleInputClick = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
      if (searchable && !isOpen) {
        setSearchTerm('');
      }
    }
  };

  const handleInputChange = (e) => {
    if (searchable) {
      setSearchTerm(e.target.value);
      if (!isOpen) setIsOpen(true);
    }
  };

  const handleOptionSelect = (option) => {
    const newValue = option.value || option.id;
    
    if (onChange) {
      const event = {
        target: {
          name,
          value: newValue
        }
      };
      onChange(event);
    }
    
    setIsOpen(false);
    setSearchTerm('');
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  };

  const handleClear = (e) => {
    e.stopPropagation();
    
    if (onChange) {
      const event = {
        target: {
          name,
          value: ''
        }
      };
      onChange(event);
    }
    
    setSearchTerm('');
    setIsOpen(false);
  };

  const getDisplayValue = () => {
    if (searchable && isOpen && searchTerm) {
      return searchTerm;
    }
    return selectedOption ? (selectedOption.label || selectedOption.name) : '';
  };

  return (
    <div className={styles.comboContainer}>
      {label && (
        <label htmlFor={id || name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div 
        ref={comboRef}
        className={comboClasses}
        {...props}
      >
        <div className={styles.inputWrapper}>
          <input
            ref={inputRef}
            type="text"
            value={getDisplayValue()}
            onChange={handleInputChange}
            onClick={handleInputClick}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            name={name}
            id={id || name}
            className={styles.input}
            autoComplete="off"
            readOnly={!searchable}
          />
          
          <div className={styles.indicators}>
            {clearable && selectedOption && (
              <button
                type="button"
                onClick={handleClear}
                className={styles.clearButton}
                tabIndex={-1}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
                </svg>
              </button>
            )}
            
            <div className={`${styles.dropdownIcon} ${isOpen ? styles.open : ''}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"/>
              </svg>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className={styles.dropdown} style={{ maxHeight }}>
            <ul ref={listRef} className={styles.optionsList}>
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <li
                    key={option.value || option.id || index}
                    onClick={() => handleOptionSelect(option)}
                    className={`
                      ${styles.option} 
                      ${highlightedIndex === index ? styles.highlighted : ''}
                      ${(option.value || option.id) === value ? styles.selected : ''}
                    `}
                  >
                    {option.label || option.name || option}
                  </li>
                ))
              ) : (
                <li className={styles.noOptions}>
                  {noOptionsMessage}
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
      
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Combo;
