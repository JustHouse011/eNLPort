import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from './utils';

interface AnimatedCardProps extends React.ComponentPropsWithoutRef<'div'> {
  hoverable?: boolean;
}

export function AnimatedCard({ className = '', hoverable = true, children, ...props }: AnimatedCardProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      {...props}
      className={cn('rounded-3xl border border-border bg-white text-foreground dark:border-[#243764] dark:bg-[#0f1a3a] overflow-hidden', className)}
      initial={shouldReduce ? undefined : { opacity: 0, y: 18, scale: 0.995 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
      exit={shouldReduce ? undefined : { opacity: 0, y: 18, scale: 0.995 }}
      whileHover={shouldReduce ? undefined : hoverable ? { y: -2, boxShadow: '0px 18px 50px rgba(102,46,145,0.12)' } : undefined}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedCard;
