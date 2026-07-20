import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const CookieConsent: React.FC = () => {
  const { showCookieConsent, acceptCookies } = useAppStore();

  return (
    <AnimatePresence>
      {showCookieConsent && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 max-w-sm z-50 pointer-events-auto"
        >
          <div className="glass-card rounded-[24px] border border-white/10 p-5 shadow-2xl flex flex-col gap-4 bg-zinc-950/40 backdrop-blur-xl hover:border-brand-blue/30 transition-all duration-300">
            <div className="flex gap-4">
              <div className="p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-brand-blue-glow h-fit shrink-0">
                <Cookie className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <h4 className="text-xs font-black tracking-wide text-white uppercase">
                  Privacy Preferences
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  We use essential cookies to encrypt vehicle tag scans, route anonymized calls, and optimize dashboard analytics. No ad tracking, ever.
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-end gap-3 mt-1 border-t border-white/5 pt-3">
              <button
                onClick={acceptCookies}
                className="text-[10px] font-bold text-slate-500 hover:text-slate-350 px-2 py-2 transition-colors uppercase tracking-wider"
              >
                Declined
              </button>
              <button
                onClick={acceptCookies}
                className="text-[10px] font-bold bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white px-5 py-2.5 rounded-xl shadow-indigo transition-all hover:scale-[1.02] uppercase tracking-wider"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
