import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import useUIStore from '../../store/uiStore';
import styles from './Toast.module.css';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
};

export default function Toast() {
  const { toasts, removeToast } = useUIStore();

  return (
    <div className={styles.container}>
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = icons[toast.type] || icons.info;
          const toastTypeClass = 
            toast.type === 'success' ? styles.toastSuccess :
            toast.type === 'error' ? styles.toastError :
            styles.toastInfo;

          const iconTypeClass = 
            toast.type === 'success' ? styles.iconSuccess :
            toast.type === 'error' ? styles.iconError :
            styles.iconInfo;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              className={`${styles.toast} ${toastTypeClass}`}
              style={{ '--toast-duration': `${toast.duration ?? 5000}ms` }}
            >
              <div className={styles.iconWrap}>
                <Icon size={18} className={`${styles.icon} ${iconTypeClass}`} />
              </div>

              <div className={styles.content}>
                <p className={styles.message}>{toast.message}</p>
                <span className={styles.timerBar} aria-hidden="true" />
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className={styles.closeButton}
                aria-label="Dismiss"
              >
                <X size={16} />
              </button>

              <span className={styles.progressTrack} aria-hidden="true">
                <span className={styles.progressFill} />
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
