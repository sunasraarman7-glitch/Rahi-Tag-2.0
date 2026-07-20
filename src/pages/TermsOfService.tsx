import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

export const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden flex flex-col items-center bg-black">
      <div className="absolute inset-0 grid-mesh-fine opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl w-full px-6 relative z-10 font-sans">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white mb-8 group transition-colors">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO MAIN SITE</span>
        </Link>

        {/* Terms Content */}
        <div className="glass-card rounded-[32px] border border-white/10 p-8 md:p-10 bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-6 hover:border-brand-blue/20 transition-all duration-300">
          <div className="flex items-center gap-4 border-b border-white/10 pb-6">
            <div className="p-3 bg-zinc-900 border border-white/10 rounded-2xl text-brand-blue-glow">
              <FileText className="w-6 h-6" />
            </div>
            <div className="flex flex-col text-left">
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Terms of Service</h1>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Last Updated: July 2026</span>
            </div>
          </div>

          <div className="text-xs text-slate-300 flex flex-col gap-6 leading-relaxed text-left font-sans">
            <p className="text-slate-400 font-medium">
              By purchasing, activating, or using Rahi Tag stickers and routing services, you agree to comply with the terms and conditions outlined below.
            </p>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">1. Usage & Verification</h3>
              <p className="text-slate-400">
                You agree to register accurate vehicle registration coordinates. You must only apply tags on vehicles you own, lease, or have explicit permission to represent. Misuse of emergency contacts is strictly prohibited.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">2. Acceptable Conduct</h3>
              <p className="text-slate-400">
                When using the messaging simulator or receiving anonymous text messages from other citizens, you agree to behave with respect. Swearing, spam pings, and harassment are grounds for permanent account suspend triggers.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">3. Service Uptime</h3>
              <p className="text-slate-400">
                While we maintain a 99.9% network reliability target for our call routing servers and WhatsApp gateways, network disruptions from local telecom operators are outside our liability. Rahi is a secondary aid and not a replacement for emergency responder services.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">4. Sticker Replacement</h3>
              <p className="text-slate-400">
                Stickers are waterproof and UV protected. If a sticker suffers physical damage, you can request a replacement tag from support for a small shipping fee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
