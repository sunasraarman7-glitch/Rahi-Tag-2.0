import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, QrCode } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const LoadingScreen: React.FC = () => {
  const { showLoadingScreen, dismissLoading } = useAppStore();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!showLoadingScreen) return;
    
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            dismissLoading();
          }, 400); // Small delay for smooth exit
          return 100;
        }
        return prev + 5;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [showLoadingScreen, dismissLoading]);

  return (
    <AnimatePresence>
      {showLoadingScreen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden"
        >
          {/* Neon grid background */}
          <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />
          
          {/* Background glowing blobs */}
          <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-brand-blue/20 blur-3xl animate-pulse-slow pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-brand-purple/20 blur-3xl animate-pulse-slow pointer-events-none" />

          <div className="relative flex flex-col items-center max-w-md w-full px-8 text-center z-10">
            {/* Logo animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-purple p-[1px] shadow-2xl shadow-brand-blue/20 mb-8"
            >
              <div className="flex items-center justify-center w-full h-full bg-slate-950 rounded-2xl">
                <motion.div
                  animate={{ 
                    rotateY: [0, 180, 360],
                    scale: [1, 1.05, 1] 
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 5, 
                    ease: "easeInOut" 
                  }}
                  className="relative flex items-center justify-center text-brand-blue-glow"
                >
                  <Shield className="w-12 h-12 text-brand-blue-glow" strokeWidth={1.5} />
                  <QrCode className="absolute w-5 h-5 text-white" strokeWidth={2.5} />
                </motion.div>
              </div>
            </motion.div>

            {/* Title / Slogan */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-2xl font-bold tracking-wider mb-2 font-sans"
            >
              RAHI <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue-glow to-brand-purple">TAG</span>
            </motion.h1>
            
            <motion.p
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 0.7 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-sm tracking-widest uppercase text-slate-400 font-medium mb-8"
            >
              Protecting Vehicles Smarter
            </motion.p>

            {/* Progress Bar Container */}
            <div className="w-full h-[3px] bg-slate-800 rounded-full overflow-hidden mb-4">
              <motion.div 
                className="h-full bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-purple"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              className="text-[11px] tracking-widest uppercase text-slate-500"
            >
              System Initializing {progress}%
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
