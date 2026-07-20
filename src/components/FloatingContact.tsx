import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export const FloatingContact: React.FC = () => {
  const { addToast } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message || !email) return;
    try {
      await addDoc(collection(db, 'quick_messages'), {
        email: email,
        message: message,
        timestamp: new Date().toISOString()
      });
      addToast('Message sent! Support agent will contact you shortly.', 'success');
      setMessage('');
      setEmail('');
      setIsOpen(false);
    } catch (err: any) {
      addToast('Failed to send message. Please try again.', 'error');
      console.error('Firestore Quick Message Error:', err);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4 pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-80 md:w-96 glass-panel rounded-3xl border-white/10 shadow-2xl overflow-hidden pointer-events-auto bg-slate-950/90 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="relative p-5 bg-gradient-to-r from-brand-blue to-brand-purple text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <div>
                  <h4 className="text-sm font-extrabold tracking-wide flex items-center gap-1">
                    Rahi Live Support <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                  </h4>
                  <p className="text-[10px] text-slate-300 font-medium">Typically replies in under 5 minutes</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
                aria-label="Close support chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body & Form */}
            <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-blue/50 focus:ring-1 focus:ring-brand-blue/50 transition-all"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">How can we help?</label>
                <textarea
                  placeholder="How do I register my tag? Or bulk order enquiry..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-blue/50 focus:ring-1 focus:ring-brand-blue/50 transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-bold text-white rounded-xl shadow-lg shadow-brand-blue/20 hover:scale-[1.02] transition-all"
              >
                <span>Send Message</span>
                <Send className="w-3 h-3" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-success" />
                <span>Your contact info is secure & encrypted.</span>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white shadow-2xl shadow-brand-blue/30 relative pointer-events-auto border border-white/10 group overflow-hidden"
        aria-label="Toggle contact chat"
      >
        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </motion.div>
        {/* Glow effect */}
        <span className="absolute -inset-1 rounded-full bg-gradient-to-tr from-brand-blue to-brand-purple blur-md opacity-40 -z-10 group-hover:opacity-60 transition-opacity animate-pulse-slow" />
      </motion.button>
    </div>
  );
};
