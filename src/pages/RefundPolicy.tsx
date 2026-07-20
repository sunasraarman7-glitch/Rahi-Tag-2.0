import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';

export const RefundPolicy: React.FC = () => {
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

        {/* Refund Content */}
        <div className="glass-card rounded-[32px] border border-white/10 p-8 md:p-10 bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-6 hover:border-brand-blue/20 transition-all duration-300">
          <div className="flex items-center gap-4 border-b border-white/10 pb-6">
            <div className="p-3 bg-zinc-900 border border-white/10 rounded-2xl text-brand-blue-glow">
              <RefreshCw className="w-6 h-6 animate-spin-slow" />
            </div>
            <div className="flex flex-col text-left">
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Refund & Replacement</h1>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Last Updated: July 2026</span>
            </div>
          </div>

          <div className="text-xs text-slate-300 flex flex-col gap-6 leading-relaxed text-left font-sans">
            <p className="text-slate-400 font-medium">
              We strive to deliver the highest quality reflective stickers and secure services. Read our policy on refunds, replacements, and shipping claims below.
            </p>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">1. Transit Damages</h3>
              <p className="text-slate-400">
                If your Rahi package arrives bent, scratched, or otherwise damaged by shipping carriers, we will dispatch a brand new replacement package completely free of cost. Contact citizen support with a photo of the package.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">2. Return Window</h3>
              <p className="text-slate-400">
                We offer a 14-day hassle-free return window. If you change your mind and have not activated the QR sticker, you can return the package to our warehouse for a full refund, excluding logistics shipping costs.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">3. Activation Cancellation</h3>
              <p className="text-slate-400">
                Once a QR sticker is registered, activated, and linked to a vehicle plate on the Rahi security server, the package cannot be refunded. We will, however, gladly support transferring the active profile to a different vehicle or owner for free.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
