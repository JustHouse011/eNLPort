import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedFormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
}

export function AnimatedForm({ children, className = '', ...rest }: AnimatedFormProps) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.form
      className={className}
      initial={shouldReduce ? undefined : { opacity: 0, y: 8 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: 'easeOut' }}
      {...rest}
    >
      {children}
    </motion.form>
  );
}

export default AnimatedForm;
