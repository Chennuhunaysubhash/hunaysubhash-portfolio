import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Card = forwardRef(({ 
  variant = 'default', 
  className = '', 
  children,
  hover = true,
  ...props 
}, ref) => {
  const baseClasses = 'card';
  const variantClasses = {
    default: '',
    glass: 'card--glass',
    elevated: '',
  };
  const hoverClasses = hover ? 'hover-lift' : '';

  return (
    <div
      ref={ref}
      className={clsx(baseClasses, variantClasses[variant], hoverClasses, className)}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export { Card };