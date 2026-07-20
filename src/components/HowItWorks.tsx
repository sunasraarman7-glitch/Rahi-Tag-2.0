import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Truck, Power, QrCode, PhoneCall, UserCheck, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAdminStore } from '../store/useAdminStore';
import { RahiSticker } from './RahiSticker';

import stickerPackaged from '../assets/sticker_packaged.png';
import carWindshieldMockup from '../assets/car_windshield_mockup.png';

export const HowItWorks: React.FC = () => {
  const { t } = useAppStore();
  const { cmsContent } = useAdminStore();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: <ShoppingCart className="w-5 h-5" />,
      title: t('step1Title'),
      desc: t('step1Desc'),
      color: 'text-brand-blue border-brand-blue/20 bg-brand-blue/5',
      accentColor: '#2563eb',
      preview: (
        <motion.div
          key="step1"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full flex items-center justify-center p-6 h-full"
        >
          <RahiSticker className="w-full max-w-[280px]" interactive={true} />
        </motion.div>
      )
    },
    {
      icon: <Truck className="w-5 h-5" />,
      title: t('step2Title'),
      desc: t('step2Desc'),
      color: 'text-[#caa156] border-[#caa156]/20 bg-[#caa156]/5',
      accentColor: '#caa156',
      preview: (
        <motion.div
          key="step2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          className="w-full flex flex-col items-center justify-center gap-4 h-full p-4"
        >
          <img src={cmsContent.stickerImageUrl || stickerPackaged} alt="Sticker Packaging" className="w-64 h-auto object-contain rounded-2xl shadow-2xl border border-white/5" />
          <p className="text-[10px] text-[#e5c158] font-bold uppercase tracking-wider">Premium Eco-Friendly Packaging</p>
        </motion.div>
      )
    },
    {
      icon: <Power className="w-5 h-5" />,
      title: t('step3Title'),
      desc: t('step3Desc'),
      color: 'text-brand-cyan border-brand-cyan/20 bg-brand-cyan/5',
      accentColor: '#22d3ee',
      preview: (
        <motion.div
          key="step3"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full flex items-center justify-center h-full p-4"
        >
          <div className="w-[180px] h-[340px] rounded-[36px] bg-zinc-950 border-[4px] border-zinc-800 shadow-2xl flex flex-col relative overflow-hidden">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-zinc-800 rounded-full z-20" />
            <div className="flex-grow flex flex-col items-center justify-center p-4 text-center gap-4">
              <QrCode className="w-16 h-16 text-[#e5c158] animate-pulse" />
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-white uppercase tracking-wider">Scan & Link</p>
                <p className="text-[8px] text-zinc-500">Associate sticker ID with your vehicle in 30 seconds</p>
              </div>
              <div className="px-3 py-1 bg-[#caa156]/15 border border-[#caa156]/30 text-[#e5c158] text-[8px] font-black rounded-full uppercase tracking-wider">
                Ready to link
              </div>
            </div>
          </div>
        </motion.div>
      )
    },
    {
      icon: <UserCheck className="w-5 h-5" />,
      title: t('step4Title'),
      desc: t('step4Desc'),
      color: 'text-brand-emerald border-brand-emerald/20 bg-brand-emerald/5',
      accentColor: '#10b981',
      preview: (
        <motion.div
          key="step4"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          className="w-full flex flex-col items-center justify-center gap-4 h-full p-4"
        >
          <img src={cmsContent.mockupImageUrl || carWindshieldMockup} alt="Car windshield placement" className="w-64 h-auto object-contain rounded-2xl shadow-2xl border border-white/5" />
          <p className="text-[10px] text-brand-emerald font-bold uppercase tracking-wider">Reflective Shield Applied</p>
        </motion.div>
      )
    },
    {
      icon: <QrCode className="w-5 h-5" />,
      title: t('step5Title'),
      desc: t('step5Desc'),
      color: 'text-brand-purple border-brand-purple/20 bg-brand-purple/5',
      accentColor: '#8b5cf6',
      preview: (
        <motion.div
          key="step5"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full flex items-center justify-center h-full p-4"
        >
          <div className="w-[180px] h-[340px] rounded-[36px] bg-zinc-950 border-[4px] border-zinc-800 shadow-2xl flex flex-col relative overflow-hidden text-left">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-zinc-800 rounded-full z-20" />
            <div className="p-3 mt-4 flex flex-col gap-2 flex-grow">
              <div className="flex items-center gap-1.5 bg-brand-emerald/10 border border-brand-emerald/20 rounded-xl p-2">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                <span className="text-[8px] font-bold text-white uppercase tracking-wider">Verified Scan</span>
              </div>
              <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider mt-2">Message Owner</p>
              <div className="p-2.5 bg-zinc-900 border border-white/5 rounded-xl text-[7px] text-zinc-400">
                Hi, your headlights are currently turned on.
              </div>
              <div className="w-full bg-[#caa156] text-black text-[8px] font-black py-2 rounded-xl text-center mt-auto">
                Send Notification
              </div>
            </div>
          </div>
        </motion.div>
      )
    },
    {
      icon: <PhoneCall className="w-5 h-5" />,
      title: t('step6Title'),
      desc: t('step6Desc'),
      color: 'text-rose-500 border-rose-500/20 bg-rose-500/5',
      accentColor: '#f43f5e',
      preview: (
        <motion.div
          key="step6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full flex items-center justify-center h-full p-4"
        >
          <div className="w-full max-w-[260px] bg-zinc-950 border border-white/5 rounded-2xl p-4 flex flex-col gap-3 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-rose-500/5 blur-xl" />
            <div className="flex justify-between items-center text-[7px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-2">
              <span>Secure Gateway Call</span>
              <span className="text-brand-emerald">Routed</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 border border-rose-500/20">
                <PhoneCall className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white uppercase">Anonymized Connection</p>
                <p className="text-[8px] text-zinc-500">Contact established privately</p>
              </div>
            </div>
          </div>
        </motion.div>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-28 relative overflow-hidden bg-black">
      {/* Background patterns */}
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-brand-blue/5 blur-[120px] pointer-events-none animate-aurora-blue" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-2xl mx-auto mb-20 flex flex-col items-center gap-5"
        >
          <span className="section-badge-indigo">Product Journey Protocol</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            How Rahi Tag <span className="text-[#e5c158]">Works</span>
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            {t('howSub')}
          </p>
        </motion.div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-center">
          
          {/* Left: Interactive Step Selectors (Frosted glass container backdrop) */}
          <div className="lg:col-span-6 flex flex-col gap-3.5 relative bg-white/1 border border-white/5 p-4 rounded-3xl backdrop-blur-2xl">
            {/* Timeline connection line */}
            <div className="absolute left-[34px] top-8 bottom-8 w-[2px] bg-white/5 pointer-events-none hidden sm:block" />

            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`group flex items-start gap-4 p-4 rounded-2xl border transition-all duration-300 cursor-pointer text-left relative ${
                    isActive
                      ? 'bg-white/5 border-white/10 shadow-lg backdrop-blur-md'
                      : 'bg-transparent border-transparent hover:bg-white/2'
                  }`}
                >
                  {/* Left Active Glow Indicator Line */}
                  {isActive && (
                    <motion.div
                      layoutId="timeline-active-line"
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-blue rounded-r-md"
                    />
                  )}

                  {/* Icon */}
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 sm:z-10 ${
                      isActive ? 'scale-105' : 'group-hover:scale-105'
                    } ${step.color}`}
                    style={{ borderColor: isActive ? step.accentColor : undefined }}
                  >
                    {step.icon}
                  </div>

                  {/* Text Details */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[9px] font-bold text-zinc-500 font-mono">0{idx + 1}</span>
                      <h3
                        className={`text-sm font-bold transition-colors ${
                          isActive ? 'text-white' : 'text-zinc-400 group-hover:text-white'
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed font-sans">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Interactive Mockup Showcase (Frosted Glass Mockup Container) */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-[380px] aspect-[4/5] rounded-[32px] bg-zinc-950/70 border border-white/10 backdrop-blur-2xl relative overflow-hidden flex items-center justify-center shadow-2xl shadow-black/80">
              <div className="absolute inset-0 bg-radial-gradient from-white/5 to-transparent pointer-events-none" />
              
              <AnimatePresence mode="wait">
                {steps[activeStep].preview}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
