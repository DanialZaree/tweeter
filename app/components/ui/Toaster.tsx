'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useToastStore, type ToastType } from '@/app/store/useToastStore';

const VARIANT_CLASSES: Record<ToastType, string> = {
  success: 'bg-primary text-white',
  info: 'bg-primary text-white',
  error: 'bg-rose-600 text-white',
};

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const removeToast = useToastStore((s) => s.removeToast);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-20 sm:bottom-8 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 w-max max-w-[calc(100vw-2rem)] pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((item) => (
          <motion.button
            key={item.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            onClick={() => removeToast(item.id)}
            role={item.type === 'error' ? 'alert' : 'status'}
            className={`pointer-events-auto px-4 py-2.5 rounded-lg shadow-lg shadow-black/40 text-sm font-medium leading-snug text-center cursor-pointer transition-opacity hover:opacity-95 ${VARIANT_CLASSES[item.type]}`}
          >
            {item.message}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
