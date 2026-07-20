import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, MessageSquare, Activity, Compass, Bell, RefreshCw, BarChart2 } from 'lucide-react';

export const DashboardPreview: React.FC = () => {
  const [toastIndex, setToastIndex] = useState(0);
  const [showToast, setShowToast] = useState(false);

  const mockAlerts = [
    { title: 'Driveway Alert 🚗', body: 'Rescuer flagged your Fortuner as blocking a driveway.' },
    { title: 'Lights Warning 💡', body: 'Rescuer noticed headlights left on. Battery drain warning.' },
    { title: 'Emergency SOS 🆘', body: 'First responder checked medical profile card.' }
  ];

  useEffect(() => {
    const triggerInterval = setInterval(() => {
      setShowToast(true);
      const timer = setTimeout(() => {
        setShowToast(false);
        setToastIndex((prev) => (prev + 1) % mockAlerts.length);
      }, 3000);
      return () => clearTimeout(timer);
    }, 6000);

    return () => clearInterval(triggerInterval);
  }, []);

  const activityLogs = [
    { time: 'Just Now', location: 'Dwarka Sec-12, Delhi', action: 'WhatsApp Dispatch', status: 'Delivered' },
    { time: '2 hours ago', location: 'Indiranagar, Bangalore', action: 'Secure Voice Call', status: 'Completed' },
    { time: 'Yesterday', location: 'Andheri West, Mumbai', action: 'SMS Notification', status: 'Delivered' },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-zinc-900/30 font-sans">
      {/* Aurora glow shape behind laptop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 bg-white/5 border border-white/5 px-3 py-1 rounded-full w-fit mx-auto">
            Live Interface Preview
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            Secure Admin Dashboard
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-sans">
            Manage your smart stickers, toggle emergency health profile settings, audit vehicle scan histories, and review secure call routing logs.
          </p>
        </div>

        {/* Mock Laptop Container */}
        <div className="max-w-5xl mx-auto relative group flex flex-col items-center">
          
          {/* Neon Border Glow */}
          <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-brand-blue/30 via-brand-purple/20 to-brand-cyan/30 blur-lg opacity-20 group-hover:opacity-35 transition-opacity duration-500 animate-pulse-slow" />
          
          {/* Main Laptop Screen Body */}
          <div className="relative w-full glass-card rounded-2xl border-white/10 shadow-2xl bg-zinc-950 overflow-hidden flex flex-col h-[460px] z-10">
            
            {/* Window Top Bar Chrome */}
            <div className="px-6 py-3.5 bg-zinc-900/70 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
              </div>
              
              <div className="text-[9px] text-zinc-500 font-bold tracking-wide font-sans bg-zinc-950 px-4 py-1.5 rounded-lg border border-white/5">
                rahi.security/portal/dashboard
              </div>
              
              <div className="flex items-center gap-3 text-zinc-500">
                <Bell className="w-3.5 h-3.5 hover:text-white transition-colors" />
                <div className="w-6 h-6 rounded-full bg-brand-blue/20 flex items-center justify-center text-[10px] text-brand-blue-glow font-bold border border-brand-blue/20">
                  JS
                </div>
              </div>
            </div>

            {/* Dashboard Inner Shell */}
            <div className="flex-1 flex overflow-hidden relative">
              
              {/* Sidebar Mockup */}
              <div className="w-44 bg-zinc-950 border-r border-white/5 p-4 flex flex-col justify-between hidden md:flex text-left">
                <div className="flex flex-col gap-1">
                  <div className="px-3 py-2 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue-glow text-[10px] font-bold flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Overview</span>
                  </div>
                  <div className="px-3 py-2 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 text-[10px] font-bold flex items-center gap-2 transition-all">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Active Stickers</span>
                  </div>
                  <div className="px-3 py-2 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 text-[10px] font-bold flex items-center gap-2 transition-all">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Scan Logs</span>
                  </div>
                </div>

                <div className="p-3 bg-brand-success/5 border border-brand-success/15 rounded-xl flex items-center gap-2 text-[8.5px] text-brand-success font-extrabold uppercase tracking-wide">
                  <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Secure Core v2.0</span>
                </div>
              </div>

              {/* Main Workspace Body */}
              <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-5 bg-zinc-900/30 relative">
                
                {/* Simulated Floating Alert Notification Popup */}
                <AnimatePresence>
                  {showToast && (
                    <motion.div
                      initial={{ opacity: 0, y: -20, x: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute top-4 right-4 z-30 w-64 glass-panel border-brand-blue/30 bg-zinc-950 p-3.5 rounded-xl shadow-2xl flex gap-2.5 text-left border-l-4 border-l-brand-blue"
                    >
                      <div className="p-1 bg-brand-blue/10 text-brand-blue-glow rounded-lg h-fit mt-0.5">
                        <Bell className="w-3.5 h-3.5 animate-bounce" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[9px] font-extrabold text-white">{mockAlerts[toastIndex].title}</span>
                        <span className="text-[8px] text-zinc-400 leading-normal font-sans">{mockAlerts[toastIndex].body}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-4 text-left">
                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-white/5 flex flex-col">
                    <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider mb-0.5">My Stickers</span>
                    <span className="text-base font-extrabold text-white">02 Active</span>
                  </div>
                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-white/5 flex flex-col">
                    <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider mb-0.5">Total Pings</span>
                    <span className="text-base font-extrabold text-white">28 Scans</span>
                  </div>
                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-white/5 flex flex-col">
                    <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider mb-0.5">Secure Mode</span>
                    <span className="text-base font-extrabold text-brand-emerald flex items-center gap-1">
                      <span>ON</span>
                      <div className="w-2 h-2 rounded-full bg-brand-emerald shadow-[0_0_6px_#10b981]" />
                    </span>
                  </div>
                </div>

                {/* Split Charts / Logs */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  
                  {/* Left: Scan Activity Log */}
                  <div className="lg:col-span-7 bg-zinc-950 p-4 rounded-xl border border-white/5 flex flex-col gap-3 text-left">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <h4 className="text-[9px] font-bold text-white tracking-wide uppercase">Recent Scans Activity</h4>
                      <RefreshCw className="w-3 h-3 text-zinc-500 animate-spin-slow" />
                    </div>

                    <div className="flex flex-col gap-2">
                      {activityLogs.map((log, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[9px] py-0.5">
                          <div className="flex flex-col">
                            <span className="font-extrabold text-white">{log.location}</span>
                            <span className="text-zinc-500 text-[8px]">{log.time} &bull; {log.action}</span>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 text-[8px] font-extrabold uppercase">
                            {log.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: SVG Bar Chart Animating */}
                  <div className="lg:col-span-5 bg-zinc-950 p-4 rounded-xl border border-white/5 flex flex-col gap-3 justify-between text-left">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <h4 className="text-[9px] font-bold text-white tracking-wide uppercase">Scan Frequency</h4>
                      <BarChart2 className="w-3 h-3 text-brand-blue-glow" />
                    </div>

                    {/* Simple Bar Chart */}
                    <div className="flex items-end justify-between h-20 px-2 pt-2">
                      <motion.div animate={{ height: '40%' }} className="w-3.5 bg-brand-blue/30 rounded-t" transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }} />
                      <motion.div animate={{ height: '70%' }} className="w-3.5 bg-brand-blue/50 rounded-t" transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.5 }} />
                      <motion.div animate={{ height: '90%' }} className="w-3.5 bg-gradient-to-t from-brand-blue to-brand-purple rounded-t" transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2.5 }} />
                      <motion.div animate={{ height: '55%' }} className="w-3.5 bg-brand-purple/40 rounded-t" transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.8 }} />
                      <motion.div animate={{ height: '80%' }} className="w-3.5 bg-brand-purple/70 rounded-t" transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2.2 }} />
                    </div>

                    <div className="flex justify-between text-[7px] text-zinc-500 font-bold px-1 pt-1.5 border-t border-white/5">
                      <span>MON</span>
                      <span>TUE</span>
                      <span>WED</span>
                      <span>THU</span>
                      <span>FRI</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* Laptop Base Bezel Strip (The physical keyboard hinge mockup!) */}
          <div className="relative w-[103%] h-4 bg-zinc-900 border-t border-white/10 rounded-b-2xl -mt-1 shadow-2xl z-0" />
          <div className="w-20 h-1.5 bg-zinc-950 rounded-b-md shadow-inner -mt-0.5 z-0" />
        </div>
      </div>
    </section>
  );
};
