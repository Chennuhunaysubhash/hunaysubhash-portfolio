import { useEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';

const ScrollReveal = ({ 
  children, 
  className = '',
  variant = 'up',
  delay = 0,
  duration = 600,
  once = true,
  threshold = 0.1,
  rootMargin = '0px',
  ...props 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
          
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [delay, once, threshold, rootMargin]);

  const variantClasses = {
    up: 'reveal',
    down: 'reveal',
    left: 'reveal-left',
    right: 'reveal-right',
    scale: 'reveal-scale',
    fade: 'reveal',
  };

  const animationStyle = {
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
  };

  return (
    <div
      ref={elementRef}
      className={clsx(variantClasses[variant], className, isVisible && 'visible')}
      style={animationStyle}
      {...props}
    >
      {children}
    </div>
  );
};

ScrollReveal.displayName = 'ScrollReveal';

export { ScrollReveal };