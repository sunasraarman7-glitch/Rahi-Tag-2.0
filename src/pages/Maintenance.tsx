import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, ArrowRight } from 'lucide-react';

export const Maintenance: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center text-center px-6">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-md flex flex-col items-center gap-6">
        <div className="p-4 bg-brand-warning/15 border border-brand-warning/20 text-brand-warning rounded-2xl animate-pulse">
          <Activity className="w-8 h-8" />
        </div>
        
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">System Status</h1>
          <h2 className="text-xs font-bold text-brand-success uppercase tracking-wider flex items-center justify-center gap-1.5 mt-1">
            <ShieldCheck className="w-4 h-4" />
            <span>All systems operational</span>
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed font-sans mt-3">
            Rahi secure anonymized gateways, WhatsApp message dispatch portals, SMS triggers, and client database nodes are fully operational.
          </p>
        </div>

        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-bold text-white rounded-full hover:scale-105 transition-all shadow-lg"
        >
          <span>Return Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
