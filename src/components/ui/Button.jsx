import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Button = forwardRef(({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  loading = false,
  children,
  ...props 
}, ref) => {
  const baseClasses = 'btn';
  const variantClasses = {
    primary: 'btn--primary',
    secondary: 'btn--secondary',
    outline: 'btn--outline',
    ghost: 'btn--ghost',
  };
  const sizeClasses = {
    sm: 'btn--sm',
    md: '',
    lg: 'btn--lg',
  };

  return (
    <button
      ref={ref}
      className={clsx(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="animate-spin" style={{ display: 'inline-block' }}>⏳</span>}
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export { Button };