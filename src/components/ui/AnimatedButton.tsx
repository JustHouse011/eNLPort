import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from './utils';

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

export function AnimatedButton({ className = '', children, ...props }: AnimatedButtonProps) {
  const shouldReduce = useReducedMotion();

  const whileHover = shouldReduce ? undefined : { scale: 1.02 };
  const whileTap = shouldReduce ? undefined : { scale: 0.97 };

  return (
    <motion.button
      type={(props as any).type ?? 'button'}
      whileHover={whileHover}
      whileTap={whileTap}
      transition={{ duration: 0.14, ease: 'easeOut' }}
      className={cn(
        'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#662E91] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default AnimatedButton;
