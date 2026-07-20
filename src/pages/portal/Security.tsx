import React, { useState } from 'react';
import { Smartphone, Globe, Key } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface Session {
  id: string;
  device: string;
  browser: string;
  location: string;
  time: string;
  isCurrent: boolean;
}

export const Security: React.FC = () => {
  const { addToast } = useAppStore();
  const [sessions, setSessions] = useState<Session[]>([
    { id: '1', device: 'Windows PC (Desktop)', browser: 'Chrome Desktop / Edge', location: 'Dwarka, New Delhi', time: 'Active Now', isCurrent: true },
    { id: '2', device: 'OnePlus 11 Pro (Mobile)', browser: 'Chrome Mobile WebView', location: 'Gurgaon, Haryana', time: '12 hours ago', isCurrent: false }
  ]);

  const handleLogoutOtherDevices = () => {
    setSessions((prev) => prev.filter((s) => s.isCurrent));
    addToast('Logged out successfully from all other active sessions.', 'success');
  };

  return (
    <div className="flex flex-col gap-8 font-sans max-w-3xl bg-black min-h-screen text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">Security & Login Audit</h2>
          <p className="text-xs text-slate-400">Review current logged-in sessions, recent devices, and terminate secondary access points.</p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        
        {/* Active sessions list */}
        <div className="glass-card border-white/5 p-6 rounded-[24px] bg-zinc-950/40 flex flex-col gap-4 backdrop-blur-xl">
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-brand-blue-glow" />
              <span>Active Sessions</span>
            </h4>
            {sessions.length > 1 && (
              <button
                onClick={handleLogoutOtherDevices}
                className="text-[10px] font-bold text-red-400 hover:text-red-300 hover:underline uppercase tracking-wider"
              >
                Logout other devices
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {sessions.map((item) => (
              <div key={item.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl border border-white/5 text-xs text-left">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-zinc-950 border border-white/10 rounded-xl text-slate-400">
                    {item.device.includes('PC') ? <Globe className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      {item.device}
                      {item.isCurrent && (
                        <span className="text-[8px] font-bold uppercase tracking-wider text-brand-emerald bg-brand-emerald/15 px-2 py-0.5 rounded-full border border-brand-emerald/20">
                          Current Session
                        </span>
                      )}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase font-sans mt-0.5">
                      {item.browser} &bull; {item.location}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] text-slate-400 font-bold">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2FA Card Placeholder */}
        <div className="glass-card border-white/5 p-6 rounded-[24px] bg-zinc-950/40 flex justify-between items-center gap-4 backdrop-blur-xl">
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-brand-purple/5 border border-brand-purple/15 text-brand-purple rounded-xl">
              <Key className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-extrabold text-white">Two-Factor Authentication (2FA)</span>
              <span className="text-[10px] text-slate-500 font-sans mt-0.5">Secure logins with secondary SMS codes or authenticator apps (Coming soon).</span>
            </div>
          </div>

          <span className="text-[9px] font-bold text-slate-500 bg-white/5 px-2 py-1 rounded border border-white/10 uppercase tracking-wider">
            Disabled
          </span>
        </div>

      </div>

    </div>
  );
};
