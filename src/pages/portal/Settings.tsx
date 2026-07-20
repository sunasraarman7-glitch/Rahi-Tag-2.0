import React, { useState } from 'react';
import { Moon, Sun, Bell, Shield, Trash2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const Settings: React.FC = () => {
  const { theme, toggleTheme, addToast } = useAppStore();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  
  const [isPublicSearch, setIsPublicSearch] = useState(false);
  const [isFirstResponderOnly, setIsFirstResponderOnly] = useState(true);

  const handleDeleteRequest = () => {
    if (window.confirm('WARNING: Are you sure you want to request deletion of your Rahi Tag account? This action is irreversible.')) {
      addToast('Account deletion request queued. Our privacy officer will review it within 14 days.', 'warning');
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans max-w-3xl bg-black min-h-screen text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">System Settings</h2>
          <p className="text-xs text-slate-400">Configure notifications rules, application themes, and privacy limits.</p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        
        {/* Theme Settings */}
        <div className="glass-card border-white/5 p-6 rounded-[24px] bg-zinc-950/40 flex flex-col gap-4 backdrop-blur-xl">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-3">
            <Sun className="w-4 h-4 text-brand-blue-glow" />
            <span>App Theme Choice</span>
          </h4>

          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-extrabold text-white uppercase tracking-wider">Display Mode</span>
              <span className="text-[10px] text-slate-500 font-sans mt-0.5">Toggle website presentation theme.</span>
            </div>

            <button
              onClick={toggleTheme}
              className="px-4 py-2 border border-white/10 hover:border-white/20 rounded-xl text-xs font-bold text-white bg-zinc-900 flex items-center gap-2 transition-all"
            >
              {theme === 'dark' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-brand-purple" />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-yellow-500" />
                  <span>Light Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="glass-card border-white/5 p-6 rounded-[24px] bg-zinc-950/40 flex flex-col gap-4 backdrop-blur-xl">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-3">
            <Bell className="w-4 h-4 text-brand-purple" />
            <span>Communication preferences</span>
          </h4>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center py-1">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-white">Email Newsletters</span>
                <span className="text-[9px] text-slate-500 font-sans mt-0.5">Receive order dispatch, security alerts, and promo discounts.</span>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue bg-zinc-900 border-white/10 accent-brand-blue cursor-pointer"
              />
            </div>

            <div className="flex justify-between items-center py-1 border-t border-white/5 pt-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-white">WhatsApp Push</span>
                <span className="text-[9px] text-slate-500 font-sans mt-0.5">Instantly receive scans logs, citizen alerts, and emergency codes.</span>
              </div>
              <input
                type="checkbox"
                checked={whatsappAlerts}
                onChange={(e) => setWhatsappAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue bg-zinc-900 border-white/10 accent-brand-blue cursor-pointer"
              />
            </div>

            <div className="flex justify-between items-center py-1 border-t border-white/5 pt-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-white">SMS Backups (Future)</span>
                <span className="text-[9px] text-slate-500 font-sans mt-0.5">Receive OTP pings and support replies.</span>
              </div>
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue bg-zinc-900 border-white/10 accent-brand-blue cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Visibility settings */}
        <div className="glass-card border-white/5 p-6 rounded-[24px] bg-zinc-950/40 flex flex-col gap-4 backdrop-blur-xl">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-3">
            <Shield className="w-4 h-4 text-brand-cyan" />
            <span>Privacy Visibility Control</span>
          </h4>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center py-1">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-white">Allow Public Plate Search</span>
                <span className="text-[9px] text-slate-500 font-sans mt-0.5">Permit citizens to look up your QR status via vehicle registration plate.</span>
              </div>
              <input
                type="checkbox"
                checked={isPublicSearch}
                onChange={(e) => setIsPublicSearch(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue bg-zinc-900 border-white/10 accent-brand-blue cursor-pointer"
              />
            </div>

            <div className="flex justify-between items-center py-1 border-t border-white/5 pt-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-white">Restrict Medical Sync</span>
                <span className="text-[9px] text-slate-500 font-sans mt-0.5">Only expose blood group/relative details if scanned by verified emergency responders.</span>
              </div>
              <input
                type="checkbox"
                checked={isFirstResponderOnly}
                onChange={(e) => setIsFirstResponderOnly(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue bg-zinc-900 border-white/10 accent-brand-blue cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Delete Account */}
        <div className="glass-card border-red-500/20 p-6 rounded-[24px] bg-red-500/5 flex flex-col gap-4 backdrop-blur-xl">
          <h4 className="text-xs font-bold text-red-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-red-500/10 pb-3">
            <Trash2 className="w-4 h-4" />
            <span>Danger Zone Actions</span>
          </h4>

          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-extrabold text-white uppercase tracking-wider">Request Profile Deletion</span>
              <span className="text-[9px] text-slate-500 font-sans mt-0.5">Completely erase personal parameters, order records, and vehicle mappings.</span>
            </div>

            <button
              onClick={handleDeleteRequest}
              className="px-4 py-2.5 bg-red-500/10 border border-red-500/20 hover:border-red-500/40 hover:bg-red-500 text-xs font-bold text-red-400 hover:text-white rounded-xl transition-all"
            >
              Delete Account
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
