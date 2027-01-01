import { useEffect, useState, useRef } from 'react';

export function Counter({ 
  end, 
  start = 0, 
  duration = 1500, 
  suffix = '', 
  prefix = '',
  className = '',
  easing = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  triggerRef,
}) {
  const [count, setCount] = useState(end);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);

  const animate = (currentTime) => {
    if (!startTimeRef.current) startTimeRef.current = currentTime;
    const elapsed = currentTime - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easing(progress);
    const current = Math.floor(start + (end - start) * easedProgress);
    setCount(current);
    
    if (progress < 1) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      setCount(end);
      setIsAnimating(false);
    }
  };

  const startAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCount(start);
    startTimeRef.current = null;
    animationRef.current = requestAnimationFrame(animate);
  };

  const reset = () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    setCount(end);
    setIsAnimating(false);
    startTimeRef.current = null;
  };

  useEffect(() => {
    const element = triggerRef?.current;
    if (!element) return;
    
    element.addEventListener('mouseenter', startAnimation);
    element.addEventListener('mouseleave', reset);
    return () => {
      element.removeEventListener('mouseenter', startAnimation);
      element.removeEventListener('mouseleave', reset);
    };
  }, [triggerRef, end, start, duration, easing]);

  return (
    <span className={className}>
      {prefix}{count}{suffix}
    </span>
  );
}

export function StatCard({ value, label }) {
  const numericValue = parseInt(value.replace(/\D/g, ''));
  const suffix = value.replace(/\d/g, '');
  const cardRef = useRef(null);

  return (
    <div className="stat-card" ref={cardRef}>
      <Counter 
        end={numericValue} 
        start={0}
        suffix={suffix}
        duration={1500}
        className="stat-value"
        triggerRef={cardRef}
      />
      <span className="stat-label">{label}</span>
    </div>
  );
}