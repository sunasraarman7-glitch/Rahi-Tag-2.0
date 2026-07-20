import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle, Package, Lock } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAdminStore } from '../store/useAdminStore';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onToggle }) => (
  <div className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
    isOpen ? 'border-brand-amber/25 bg-zinc-900' : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
  }`}>
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-5 text-left group"
    >
      <span className={`text-sm font-semibold pr-4 leading-snug transition-colors ${
        isOpen ? 'text-brand-amber-glow' : 'text-white group-hover:text-zinc-200'
      }`}>
        {question}
      </span>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.22 }}
        className={`flex-shrink-0 w-7 h-7 rounded-xl flex items-center justify-center transition-colors ${
          isOpen ? 'bg-brand-amber/10 text-brand-amber' : 'bg-zinc-800 text-zinc-500'
        }`}
      >
        <ChevronDown className="w-3.5 h-3.5" />
      </motion.div>
    </button>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="px-5 pb-5 border-t border-zinc-800/60">
            <div className="w-10 h-px bg-brand-amber/30 mb-3 mt-3" />
            <p className="text-sm text-zinc-400 leading-relaxed">{answer}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const FAQSection: React.FC = () => {
  const { t } = useAppStore();
  const { cmsContent } = useAdminStore();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<'general' | 'stickers' | 'privacy'>('general');

  const categories = [
    { id: 'general' as const, label: 'General', icon: <MessageCircle className="w-3.5 h-3.5" /> },
    { id: 'stickers' as const, label: 'Stickers & Shipping', icon: <Package className="w-3.5 h-3.5" /> },
    { id: 'privacy' as const, label: 'Privacy & Security', icon: <Lock className="w-3.5 h-3.5" /> },
  ];

  const faqs = {
    general: (cmsContent.faqGeneral || []).map((f: any) => ({ q: f.q, a: f.a })),
    stickers: (cmsContent.faqStickers || []).map((f: any) => ({ q: f.q, a: f.a })),
    privacy: (cmsContent.faqPrivacy || []).map((f: any) => ({ q: f.q, a: f.a })),
  };

  return (
    <section id="faq" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 grid-mesh opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center gap-5"
        >
          <span className="section-badge">Knowledge Base</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            {t('faqTitle')}
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            {t('faqSub')}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setOpenIndex(null); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? 'bg-brand-amber/10 border-brand-amber/25 text-brand-amber-glow'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-white'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordions */}
        <div className="max-w-2xl mx-auto flex flex-col gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-3"
            >
              {faqs[activeCategory].map((faq, idx) => (
                <FAQItem
                  key={idx}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openIndex === idx}
                  onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
