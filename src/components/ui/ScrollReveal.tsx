import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export function ScrollReveal({ children, className = '', stagger = 0.06, ...rest }: ScrollRevealProps) {
  const shouldReduce = useReducedMotion();
  const container = shouldReduce
    ? undefined
    : {
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { staggerChildren: stagger } },
      };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={container}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
