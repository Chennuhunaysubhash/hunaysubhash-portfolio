import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Badge = forwardRef(({ 
  variant = 'default', 
  className = '', 
  children,
  ...props 
}, ref) => {
  const baseClasses = 'badge';
  const variantClasses = {
    default: '',
    primary: 'badge--primary',
    accent: 'badge--accent',
    success: 'badge--success',
    warning: 'badge--warning',
    error: 'badge--error',
  };

  return (
    <span
      ref={ref}
      className={clsx(baseClasses, variantClasses[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';

export { Badge };