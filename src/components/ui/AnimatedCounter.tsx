import * as React from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  from?: number;
  to: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
}

export function AnimatedCounter({ from = 0, to, duration = 0.8, format, className }: AnimatedCounterProps) {
  const shouldReduce = useReducedMotion();
  const motionVal = useMotionValue(shouldReduce ? to : from);
  const spring = useSpring(motionVal, { damping: 20, stiffness: 150 });
  const rounded = useTransform(spring, (v) => Math.round(v));

  const [value, setValue] = React.useState<number>(shouldReduce ? to : from);

  React.useEffect(() => {
    motionVal.set(to);
  }, [to]);

  React.useEffect(() => {
    const unsub = rounded.on('change', (v: number) => setValue(v));
    return () => unsub();
  }, [rounded]);

  return <motion.span className={className}>{format ? format(value) : value}</motion.span>;
}

export default AnimatedCounter;
