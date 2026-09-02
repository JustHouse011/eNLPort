import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedTableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children: React.ReactNode;
}

export function AnimatedTable({ children, className = '', ...rest }: AnimatedTableProps) {
  const shouldReduce = useReducedMotion();
  return (
    <table className={className} {...rest}>
      <tbody>
        {React.Children.map(children as any, (child: any, i) => (
          <motion.tr
            initial={shouldReduce ? undefined : { opacity: 0, y: 8 }}
            animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03, duration: 0.28 }}
          >
            {child.props.children}
          </motion.tr>
        ))}
      </tbody>
    </table>
  );
}

export default AnimatedTable;
