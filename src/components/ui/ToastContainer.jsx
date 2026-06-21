import { AnimatePresence, motion } from 'framer-motion'
import { Icon } from './Icon.jsx'
import { useToast } from '../../context/ToastContext.jsx'

const VARIANT_ICON = {
  success: 'CheckCircle2',
  error: 'AlertCircle',
  default: 'Info',
}

const VARIANT_COLOR = {
  success: 'text-ok',
  error: 'text-err',
  default: 'text-amber',
}

export function ToastContainer() {
  const { toasts, dismissToast } = useToast()

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[100] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4 sm:bottom-6 sm:left-auto sm:right-6 sm:translate-x-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.15 } }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-base-border bg-base-panel/95 px-4 py-3 shadow-panel glass"
          >
            <Icon name={VARIANT_ICON[toast.variant] ?? 'Info'} size={16} className={VARIANT_COLOR[toast.variant] ?? 'text-amber'} />
            <span className="text-sm text-ink">{toast.message}</span>
            <button
              onClick={() => dismissToast(toast.id)}
              className="ml-1 text-ink-faint hover:text-ink-muted"
              aria-label="Dismiss notification"
            >
              <Icon name="X" size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
