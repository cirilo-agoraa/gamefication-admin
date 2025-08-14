import React from 'react';
import styles from './styles.module.css';

export default function Button({
  children,
  color = 'primary',
  size = 'md',
  icon,
  type = 'button',
  disabled = false,
  onClick,
  style,
  circle = false,
  variant,
  className = '',
  ...props
}) {
  // Determinar variante (outline, text, etc.)
  const getVariant = () => {
    if (variant) return styles[variant];
    if (color === 'outline') return styles.outline;
    if (color === 'text') return styles.text;
    return '';
  };
  
  return (
    <button
      type={type}
      className={[
        styles.button,
        styles[color] || '',
        styles[size] || '',
        circle ? styles.circle : '',
        getVariant(),
        className
      ].filter(Boolean).join(' ')}
      disabled={disabled}
      onClick={onClick}
      style={style}
      {...props}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {children && <span>{children}</span>}
    </button>
  );
}
