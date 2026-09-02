import * as React from 'react';
import { useScroll, motion, useTransform } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <motion.div style={{ position: 'fixed', left: 0, top: 0, height: 3, zIndex: 60, width: '100%' }} aria-hidden>
      <motion.div
        style={{ width, height: '100%', background: 'linear-gradient(90deg,#7C3AED,#662E91)' }}
        transition={{ ease: 'easeOut', duration: 0.15 }}
      />
    </motion.div>
  );
}

export default ScrollProgress;
