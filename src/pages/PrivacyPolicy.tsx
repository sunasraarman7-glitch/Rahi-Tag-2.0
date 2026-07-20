import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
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

        {/* Policy Content */}
        <div className="glass-card rounded-[32px] border border-white/10 p-8 md:p-10 bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-6 hover:border-brand-blue/20 transition-all duration-300">
          <div className="flex items-center gap-4 border-b border-white/10 pb-6">
            <div className="p-3 bg-zinc-900 border border-white/10 rounded-2xl text-brand-blue-glow">
              <Shield className="w-6 h-6" />
            </div>
            <div className="flex flex-col text-left">
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Privacy Policy</h1>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Last Updated: July 2026</span>
            </div>
          </div>

          <div className="text-xs text-slate-300 flex flex-col gap-6 leading-relaxed text-left font-sans">
            <p className="text-slate-400 font-medium">
              At Rahi Security, safeguarding your vehicle privacy is our core mission. This policy describes what information we collect when you order, activate, or scan a tag, and how we protect your confidentiality.
            </p>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">1. Phone Number Anonymization</h3>
              <p className="text-slate-400">
                We route all calls and text communications through secure anonymized gateways. When a citizen scans your QR code and taps "Call Owner", our secure server bridges the call. Neither party can view the other's real phone digits at any point.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">2. Emergency Medical Profile</h3>
              <p className="text-slate-400">
                Adding your blood group or relative's emergency contact to your tag is completely optional. If added, this data is encrypted and displayed only when your active vehicle QR is scanned. You can edit or remove these details instantly from your client portal.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">3. Storage & Encryption</h3>
              <p className="text-slate-400">
                All customer information (shipping address, PIN verification codes, vehicle plate details) is encrypted in transit using TLS 1.3 and stored in databases encrypted with AES-256 keys. We do not sell user metadata to third-party advertising companies.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">4. User Rights</h3>
              <p className="text-slate-400">
                You maintain full control of your tags. You can temporarily disable alerts, change contact phone numbers, or transfer/wipe tag data permanently from your client portal in real time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
