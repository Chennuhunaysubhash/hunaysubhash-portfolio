import { forwardRef } from 'react';
import { clsx } from 'clsx';

const sizeMap = {
  xs: '12px',
  sm: '16px',
  md: '20px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
};

const Icon = forwardRef(({ 
  children, 
  size = 'md', 
  className = '', 
  style = {},
  'aria-label': ariaLabel,
  ...props 
}, ref) => {
  const computedSize = sizeMap[size] || size;

  return (
    <span
      ref={ref}
      className={clsx('icon', className)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: computedSize,
        height: computedSize,
        fontSize: computedSize,
        lineHeight: 1,
        flexShrink: 0,
        ...style,
      }}
      aria-hidden={!ariaLabel}
      aria-label={ariaLabel}
      {...props}
    >
      {typeof children === 'function' ? children({ size: computedSize }) : children}
    </span>
  );
});

Icon.displayName = 'Icon';

export { Icon };