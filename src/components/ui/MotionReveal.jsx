import { motion } from 'framer-motion';

const variants = {
  up: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  down: {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  left: {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  right: {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  },
};

export function MotionReveal({
  children,
  variant = 'up',
  once = true,
  threshold = 0.1,
  rootMargin = '0px',
  className = '',
  style = {},
  as = 'div',
  ...props
}) {
  const Component = motion[as];
  const animationVariants = variants[variant] || variants.up;

  return (
    <Component
      className={className}
      style={style}
      initial="hidden"
      animate="visible"
      variants={animationVariants}
      viewport={{ once, margin: rootMargin, amount: threshold }}
      {...props}
    >
      {children}
    </Component>
  );
}

export function MotionContainer({
  children,
  stagger = 0.1,
  delayChildren = 0.2,
  className = '',
  style = {},
  as = 'div',
  ...props
}) {
  const Component = motion[as];
  const customVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <Component
      className={className}
      style={style}
      initial="hidden"
      animate="visible"
      variants={customVariants}
      {...props}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, delay = 0, className = '', style = {}, as = 'div', ...props }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] } },
      }}
      {...props}
    >
      {children}
    </Component>
  );
}

export function MotionButton({ children, className = '', ...props }) {
  return (
    <motion.button
      className={className}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function MotionCard({ children, className = '', ...props }) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -8, boxShadow: 'var(--shadow-xl)' }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}