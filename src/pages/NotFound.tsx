import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center text-center px-6 bg-black text-slate-200">
      
      {/* Dynamic Radar/Sonar Grid Backdrops */}
      <div className="absolute inset-0 grid-mesh-fine opacity-10 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none top-1/3 left-1/4" />
      <div className="absolute w-[300px] h-[300px] bg-brand-purple/5 rounded-full blur-[80px] pointer-events-none bottom-1/3 right-1/4" />

      {/* Interactive Floating Objects */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 right-[15%] opacity-15 hidden md:block"
      >
        <Navigation className="w-8 h-8 text-[#caa156]" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 max-w-md w-full glass-card rounded-[32px] border border-white/10 p-8 bg-zinc-950/40 backdrop-blur-xl shadow-2xl hover:border-brand-blue/30 transition-all duration-300"
      >
        {/* Neon scan indicator banner */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />

        {/* Searching Radar animation */}
        <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center rounded-full border border-red-500/20 bg-red-500/5">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-t border-r border-red-500/40 pointer-events-none"
          />
          <ShieldAlert className="w-8 h-8 text-red-500 animate-pulse" />
        </div>
        
        <div className="flex flex-col gap-2.5 text-center">
          <h1 className="text-5xl font-black text-white tracking-tight font-sans">404</h1>
          <h2 className="text-sm font-extrabold text-slate-300 uppercase tracking-widest">Route Out Of Bounds</h2>
          <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-sm">
            The page coordinates you requested are unavailable. Either the secure vehicle link was relocated, or you have navigated outside the Rahi Tag network.
          </p>
        </div>

        <div className="h-[1px] bg-white/10 my-6 w-full" />

        <Link
          to="/"
          className="w-full py-3.5 bg-white/5 border border-white/10 hover:border-white/20 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all hover:scale-[1.01]"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400" />
          <span>Return to Safety Dashboard</span>
        </Link>
      </motion.div>
    </div>
  );
};
