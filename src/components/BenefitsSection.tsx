import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserCheck, Sparkles, Building2, Smartphone, 
  Volume2, ShieldCheck, MailWarning, CheckCircle2
} from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'owner' | 'citizen' | 'business'>('owner');

  const tabs = [
    { id: 'owner', label: 'For Owners', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'citizen', label: 'For Citizens', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'business', label: 'For Businesses', icon: <Building2 className="w-4 h-4" /> }
  ];

  const benefits = {
    owner: {
      items: [
        {
          title: "Never miss parking alerts",
          desc: "Relocate your vehicle quickly when blocking a spot. Avoid traffic fines, towing, or scratching."
        },
        {
          title: "First responder medical sync",
          desc: "Accident situations show emergency medical details (blood group, family numbers) immediately."
        },
        {
          title: "100% Caller ID Protection",
          desc: "Stop printing phone numbers on your dashboard. Anonymized routing masks your details completely."
        }
      ],
      preview: (
        <div className="flex flex-col gap-4 w-full max-w-[280px]">
          {/* Phone mock receiving alert */}
          <div className="bg-zinc-950/70 p-4 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <div className="flex justify-between items-center text-[7px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-2">
              <span>Rahi Alert System</span>
              <span>Just Now</span>
            </div>
            
            <div className="flex items-start gap-2.5 mt-3 text-left">
              <div className="p-1.5 bg-brand-blue/10 border border-brand-blue/20 rounded-lg text-brand-blue-glow">
                <Volume2 className="w-4 h-4" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-extrabold text-white">Relocate Vehicle Alert</span>
                <span className="text-[9px] text-zinc-400 font-sans">Excuse me, your Fortuner is blocking a driveway. Please move it.</span>
              </div>
            </div>

            <div className="absolute inset-0 bg-brand-blue/5 blur-3xl pointer-events-none" />
          </div>

          <div className="bg-zinc-950/70 p-4 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3 text-left relative overflow-hidden backdrop-blur-xl">
            <div className="p-1.5 bg-brand-emerald/10 border border-brand-emerald/20 rounded-lg text-brand-emerald">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-extrabold text-white">100% Privacy Shield Active</span>
              <span className="text-[8px] text-zinc-500">Contact number remains hidden from public view</span>
            </div>
          </div>
        </div>
      )
    },
    citizen: {
      items: [
        {
          title: "Quickly notify vehicle owners",
          desc: "Alert the owner immediately if they left headlights on, leaked fluid, or left a window open."
        },
        {
          title: "Confrontation-free resolutions",
          desc: "No need to honk or argue. Scan the QR code, trigger a notification, and resolve parking issues peacefully."
        },
        {
          title: "Anonymized rescuer pings",
          desc: "Send warnings without revealing your own cellular number. Keep both sides safe and private."
        }
      ],
      preview: (
        <div className="flex flex-col gap-4 w-full max-w-[280px]">
          {/* Mock scanner panel */}
          <div className="bg-zinc-950/70 p-4 rounded-2xl border border-white/10 shadow-2xl text-left relative overflow-hidden backdrop-blur-xl">
            <div className="flex justify-between items-center text-[7px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-2">
              <span>Rescuer Reporting Tool</span>
              <span>Active Scan</span>
            </div>

            <div className="flex flex-col gap-2 mt-3">
              <span className="text-[8px] font-bold text-zinc-500 uppercase">Alert Category</span>
              <div className="grid grid-cols-2 gap-2">
                <span className="py-1.5 px-2 rounded-lg bg-brand-blue/15 border border-brand-blue/30 text-brand-blue-glow text-[8px] font-bold uppercase tracking-wider text-center">
                  🚗 Blocked
                </span>
                <span className="py-1.5 px-2 rounded-lg bg-zinc-900/60 border border-white/5 text-zinc-500 text-[8px] font-bold uppercase tracking-wider text-center">
                  💡 Lights On
                </span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950/70 p-4 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3 text-left relative overflow-hidden backdrop-blur-xl">
            <div className="p-1.5 bg-brand-purple/10 border border-brand-purple/20 rounded-lg text-brand-purple">
              <MailWarning className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-extrabold text-white">Confrontation-free resolution</span>
              <span className="text-[8px] text-zinc-500">Pings owner directly to move vehicle</span>
            </div>
          </div>
        </div>
      )
    },
    business: {
      items: [
        {
          title: "Master Fleet Administrator",
          desc: "Register, pause, and audit hundreds of corporate cabs or delivery vehicles under a single profile."
        },
        {
          title: "Custom Brand Stickers",
          desc: "Get custom QR stickers printed in bulk with your organization logos and branding lines."
        },
        {
          title: "Insurance & Compliance tracking",
          desc: "Track scan logs and registration status in real time to verify fleet performance."
        }
      ],
      preview: (
        <div className="flex flex-col gap-4 w-full max-w-[280px]">
          {/* Corporate panel mock */}
          <div className="bg-zinc-950/70 p-4 rounded-2xl border border-white/10 shadow-2xl text-left relative overflow-hidden backdrop-blur-xl">
            <div className="flex justify-between items-center text-[7px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-2">
              <span>Corporate Fleet Admin</span>
              <span>12 Active Cars</span>
            </div>

            <div className="flex flex-col gap-2 mt-3">
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[8px] font-extrabold text-white">Car #01 (DL-3C)</span>
                <span className="text-[7.5px] font-bold text-brand-emerald bg-brand-emerald/15 px-1 py-0.2 rounded uppercase">Active</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[8px] font-extrabold text-white">Car #02 (HR-26)</span>
                <span className="text-[7.5px] font-bold text-brand-emerald bg-brand-emerald/15 px-1 py-0.2 rounded uppercase">Active</span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950/70 p-4 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3 text-left relative overflow-hidden backdrop-blur-xl">
            <div className="p-1.5 bg-[#caa156]/10 border border-[#caa156]/20 rounded-lg text-[#e5c158]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-extrabold text-white">Bulk printing & custom logos</span>
              <span className="text-[8px] text-zinc-500">Corporate fleet design setups available</span>
            </div>
          </div>
        </div>
      )
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-black font-sans">
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none animate-aurora-blue" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
          <span className="section-badge-indigo mx-auto">
            Target Audience Value
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            Tailored Security Benefits
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-sans">
            Discover how Rahi Tag resolves road friction, helps first responders, and shields user identity across domains.
          </p>
        </div>

        {/* Custom Tab selectors (Frosted glass container wrapper) */}
        <div className="flex justify-center mb-16">
          <div className="flex bg-zinc-950/70 p-1.5 rounded-full border border-white/10 backdrop-blur-2xl">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`relative px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeBenefitTab"
                      className="absolute inset-0 bg-gradient-to-r from-brand-blue to-[#caa156] rounded-full -z-10 shadow-lg"
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                  )}
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Layout Container (Frosted glass panel card) */}
        <div className="max-w-5xl mx-auto min-h-[340px] bg-white/[0.02] border border-white/10 p-6 md:p-10 rounded-[32px] backdrop-blur-2xl shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Checklist of 3 benefits */}
              <div className="lg:col-span-7 flex flex-col gap-6 text-left">
                {benefits[activeTab].items.map((benefit, idx) => (
                  <div key={idx} className="flex gap-4 items-start group">
                    <div className="p-1 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue-glow shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-sm font-extrabold text-white group-hover:text-[#e5c158] transition-colors">
                        {benefit.title}
                      </h4>
                      <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: Visual Showcase Container */}
              <div className="lg:col-span-5 flex justify-center items-center h-full min-h-[220px] bg-zinc-950/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
                {benefits[activeTab].preview}
                {/* Visual glow overlay */}
                <div className="absolute w-40 h-40 rounded-full bg-brand-blue/5 blur-3xl pointer-events-none" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
