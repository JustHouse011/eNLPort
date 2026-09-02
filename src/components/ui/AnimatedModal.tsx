import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from './utils';

interface AnimatedModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export function AnimatedModal({
  isOpen,
  onClose,
  title,
  className,
  contentClassName,
  children,
}: AnimatedModalProps) {
  return (
    <AnimatePresence mode="wait">
      {isOpen ? (
        <motion.div
          className={cn('fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8', className)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className={cn(
              'relative z-10 w-full max-w-lg overflow-hidden rounded-[28px] border border-border bg-white px-6 py-6 shadow-[0_20px_60px_rgba(38,15,83,0.15)] dark:border-[#243764] dark:bg-[#071226]',
              contentClassName,
            )}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            {title ? <div className="mb-4 text-center text-lg font-semibold text-[#36205a] dark:text-[#F8FAFC]">{title}</div> : null}
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default AnimatedModal;
