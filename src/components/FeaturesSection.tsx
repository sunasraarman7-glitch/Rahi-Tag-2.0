import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode, PhoneIncoming, Heart, LayoutDashboard,
  Zap, Search, RefreshCw, Milestone, History, Layers3, Phone, Smartphone
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAdminStore } from '../store/useAdminStore';

export const FeaturesSection: React.FC = () => {
  const { addToast } = useAppStore();
  const { cmsContent } = useAdminStore();
  const [isCalling, setIsCalling] = useState(false);
  const [vehicleStatus, setVehicleStatus] = useState<'active' | 'paused'>('active');

  const handleCallSimulate = () => {
    setIsCalling(true);
    addToast('Routing secure anonymous call...', 'info');
    setTimeout(() => {
      setIsCalling(false);
      addToast('Call connected. Both numbers remain hidden.', 'success');
    }, 3000);
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'Zap': return <Zap className="w-4 h-4" />;
      case 'Search': return <Search className="w-4 h-4" />;
      case 'RefreshCw': return <RefreshCw className="w-4 h-4" />;
      case 'Milestone': return <Milestone className="w-4 h-4" />;
      case 'History': return <History className="w-4 h-4" />;
      case 'Layers3': return <Layers3 className="w-4 h-4" />;
      default: return <Zap className="w-4 h-4" />;
    }
  };

  const getColor = (name: string) => {
    switch (name) {
      case 'Zap': return 'text-brand-blue bg-brand-blue/10 border border-brand-blue/20';
      case 'Search': return 'text-[#e5c158] bg-[#caa156]/10 border border-[#caa156]/20';
      case 'RefreshCw': return 'text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20';
      case 'Milestone': return 'text-brand-emerald bg-brand-emerald/10 border border-brand-emerald/20';
      case 'History': return 'text-pink-400 bg-pink-400/10 border border-pink-400/20';
      case 'Layers3': return 'text-violet-400 bg-violet-400/10 border border-violet-400/20';
      default: return 'text-brand-blue bg-brand-blue/10 border border-brand-blue/20';
    }
  };

  const otherFeatures = (cmsContent.featuresList || []).map((f: any) => ({
    icon: getIcon(f.icon),
    color: getColor(f.icon),
    title: f.title,
    desc: f.description
  }));

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 18 } },
  };

  return (
    <section id="features" className="py-28 relative overflow-hidden bg-black">
      {/* Background radial Glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-brand-blue/6 blur-[120px] pointer-events-none animate-aurora-blue" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-[#caa156]/4 blur-[120px] pointer-events-none animate-aurora-gold" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-5"
        >
          <span className="section-badge-indigo">Security Layer Protocols</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Features Built for{' '}
            <span className="text-[#e5c158]">Real Protection</span>
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed max-w-lg font-sans">
            Packed with intelligent security controls to keep you, your vehicle, and your privacy completely secure.
          </p>
        </motion.div>

        {/* Bento Grid (Frosted Glass panels layout) */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-6 gap-5 max-w-5xl mx-auto mb-16"
        >
          {/* Card 1: Privacy Calling — col-span-4 */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-4 bg-white/[0.02] border border-white/5 hover:border-brand-blue/20 rounded-3xl p-6 flex flex-col md:flex-row justify-between gap-6 transition-all duration-300 group relative overflow-hidden backdrop-blur-2xl"
          >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#caa156]/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

            <div className="flex-grow flex flex-col justify-between gap-5 text-left">
              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue-glow">
                  <PhoneIncoming className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Privacy Anonymized Voice Routing</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                  Citizens connect to you via our anonymous cellular gateway — neither party reveals their real phone number, ever.
                </p>
              </div>
              <button
                onClick={handleCallSimulate}
                className="px-5 py-2.5 bg-brand-blue/10 border border-brand-blue/20 hover:bg-brand-blue/20 hover:border-brand-blue-glow text-white text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all w-fit"
              >
                Simulate Secure Call
              </button>
            </div>

            {/* Dialer widget (Frosted overlay) */}
            <div className="w-full md:w-52 bg-zinc-950/70 border border-white/10 rounded-2xl p-4 flex flex-col gap-3 shrink-0 backdrop-blur-xl">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Rahi Gateway</span>
                <div className="flex items-center gap-1 text-brand-emerald">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
                  <span className="text-[8px] font-bold">Secure</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {isCalling ? (
                  <motion.div key="calling" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-6 gap-3"
                  >
                    <div className="relative w-10 h-10 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-2 border-[#caa156]/30 animate-ping" />
                      <div className="w-10 h-10 rounded-full bg-[#caa156]/10 border border-[#caa156]/30 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-[#e5c158]" />
                      </div>
                    </div>
                    <p className="text-[10px] font-bold text-white">Connecting...</p>
                    <p className="text-[8px] text-zinc-500 uppercase">ID Masked</p>
                  </motion.div>
                ) : (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-6 gap-2"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <p className="text-[9px] font-bold text-zinc-300 text-center">Rescuer connects to owner</p>
                    <p className="text-[8px] text-zinc-500 text-center">via anonymous routing</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Card 2: Reflective Sticker — col-span-2 */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/[0.02] border border-white/5 hover:border-brand-blue/20 rounded-3xl p-6 flex flex-col justify-between gap-6 transition-all duration-300 group relative overflow-hidden backdrop-blur-2xl text-left"
          >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-blue/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue-glow">
                <QrCode className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Reflective Grade Vinyl</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Industrial premium retro-reflective tags. Survive monsoons, UV heat, and car washes.
              </p>
            </div>

            <div className="bg-zinc-950/70 p-3 rounded-xl border border-white/10 flex items-center gap-3 backdrop-blur-xl">
              <div className="w-8 h-8 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                <span className="text-base">☀️</span>
              </div>
              <div>
                <p className="text-[9px] font-bold text-white uppercase tracking-wider">Grade 7 Reflective</p>
                <p className="text-[8px] text-zinc-500">100% UV + waterproof layer</p>
              </div>
            </div>
          </motion.div>

          {/* Card 3: SOS Emergency — col-span-2 */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/[0.02] border border-white/5 hover:border-red-500/20 rounded-3xl p-6 flex flex-col justify-between gap-6 transition-all duration-300 group relative overflow-hidden backdrop-blur-2xl text-left"
          >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-500/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Emergency Medical SOS</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Store blood group and emergency contacts. First responders see critical SOS data on scan.
              </p>
            </div>

            <div className="bg-zinc-950/70 p-3 rounded-xl border border-white/10 flex justify-between items-center backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-lg">O+</span>
                <span className="text-[9px] text-zinc-500 font-semibold">Blood Group</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
                <span className="text-[8px] text-brand-emerald font-bold uppercase">SOS Active</span>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Multi-Vehicle Dashboard — col-span-4 */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-4 bg-white/[0.02] border border-white/5 hover:border-brand-purple/20 rounded-3xl p-6 flex flex-col md:flex-row justify-between gap-6 transition-all duration-300 group relative overflow-hidden backdrop-blur-2xl"
          >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

            <div className="flex-grow flex flex-col justify-between gap-5 text-left">
              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Unified Multi-Vehicle Dashboard</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                  Register all family vehicles from one account. Pause tags, view scan logs, and manage everything in real time.
                </p>
              </div>
              <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
                1 Dashboard &bull; Unified Fleet Protection
              </p>
            </div>

            {/* Dashboard widget */}
            <div className="w-full md:w-52 bg-zinc-950/70 border border-white/10 rounded-2xl p-4 flex flex-col gap-3 shrink-0 backdrop-blur-xl">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Fleet Manager</span>
                <span className="text-[8px] text-brand-purple font-bold">Live</span>
              </div>
              {[
                { name: 'Toyota Fortuner', status: 'active' },
                { name: 'Honda Activa', status: vehicleStatus },
              ].map((v, i) => (
                <div key={i} className="flex justify-between items-center bg-white/5 px-2.5 py-2 rounded-xl border border-white/5 text-left">
                  <span className="text-[8px] font-bold text-white truncate max-w-[100px]">{v.name}</span>
                  {i === 1 ? (
                    <button
                      onClick={() => {
                        const next = vehicleStatus === 'active' ? 'paused' : 'active';
                        setVehicleStatus(next);
                        addToast(next === 'active' ? 'Vehicle activated!' : 'Vehicle paused.', 'info');
                      }}
                      className={`text-[7px] font-bold px-2 py-1 rounded-lg uppercase tracking-wide transition-all ${
                        vehicleStatus === 'active' ? 'bg-brand-emerald/15 text-brand-emerald border border-brand-emerald/20' : 'bg-white/5 text-zinc-500'
                      }`}
                    >
                      {vehicleStatus}
                    </button>
                  ) : (
                    <span className="text-[7px] font-bold bg-brand-emerald/15 text-brand-emerald border border-brand-emerald/20 px-2 py-1 rounded-lg uppercase">active</span>
                  )}
                </div>
              ))}
              <div className="text-center mt-1">
                <span className="text-[7px] text-zinc-600">Click status to toggle</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Secondary Features */}
        <div className="max-w-5xl mx-auto border-t border-zinc-800/60 pt-14 text-left">
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-10 text-center">More Protection Capabilities</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: idx * 0.07 }}
                className="flex gap-4 items-start group"
              >
                <div className={`p-2.5 rounded-xl ${feature.color} flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white mb-1 group-hover:text-[#e5c158] transition-colors">{feature.title}</h5>
                  <p className="text-xs text-zinc-500 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
