import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Section = forwardRef(({ 
  variant = 'default', 
  size = 'md', 
  className = '', 
  children,
  id,
  ...props 
}, ref) => {
  const baseClasses = 'section';
  const sizeClasses = {
    sm: 'section--sm',
    md: '',
    lg: 'section--lg',
    xl: 'section--xl',
  };
  const variantClasses = {
    default: '',
    primary: 'section--primary',
    secondary: 'section--secondary',
    accent: 'section--accent',
  };

  return (
    <section
      ref={ref}
      id={id}
      className={clsx(baseClasses, sizeClasses[size], variantClasses[variant], className)}
      {...props}
    >
      <div className="container">
        {children}
      </div>
    </section>
  );
});

Section.displayName = 'Section';

export { Section };