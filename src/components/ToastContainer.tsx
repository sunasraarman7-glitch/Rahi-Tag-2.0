import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useAppStore();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-brand-emerald" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-brand-warning" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-brand-danger" />;
      default:
        return <Info className="w-4 h-4 text-brand-blue-glow" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-brand-emerald/20 bg-brand-emerald/5';
      case 'warning':
        return 'border-brand-warning/20 bg-brand-warning/5';
      case 'error':
        return 'border-brand-danger/20 bg-brand-danger/5';
      default:
        return 'border-brand-blue/20 bg-brand-blue/5';
    }
  };

  return (
    <div className="fixed top-24 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9, transition: { duration: 0.2 } }}
            className={`w-full glass-panel rounded-2xl border p-4 shadow-xl flex items-start gap-3 pointer-events-auto backdrop-blur-md ${getBorderColor(
              toast.type
            )}`}
          >
            <div className="mt-0.5">{getIcon(toast.type)}</div>
            <p className="text-xs font-semibold text-white leading-relaxed flex-1">
              {toast.text}
            </p>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close toast"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
