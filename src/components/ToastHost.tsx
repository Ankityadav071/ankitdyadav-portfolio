import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { ToastItem, ToastTone } from '../utils/toast';

function getToneClass(tone: ToastTone): string {
  switch (tone) {
    case 'sun':
      return 'bg-[var(--sun)] text-[var(--ink)]';
    case 'coral':
      return 'bg-[var(--coral)] text-white';
    case 'mint':
      return 'bg-[var(--mint)] text-[var(--ink)]';
    default:
      return 'bg-[var(--lime)] text-[var(--ink)]';
  }
}

export function ToastHost({ items }: { items: ToastItem[] }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="no-print pointer-events-none fixed bottom-5 left-1/2 z-[80] flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4"
    >
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20, scale: 0.9, rotate: -1 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className={`pop-shadow-sm inline-flex items-center gap-2 rounded-full border-[2.5px] border-[var(--ink)] px-4 py-2 text-xs font-extrabold ${getToneClass(
              item.tone
            )}`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{item.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
