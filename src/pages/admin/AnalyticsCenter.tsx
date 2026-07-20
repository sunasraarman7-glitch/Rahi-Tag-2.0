import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, RefreshCw } from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';

interface SessionUser {
  id: string;
  page: string;
  browser: string;
  os: string;
  device: string;
  location: string;
  duration: string;
  status: 'active' | 'idle';
}

export const AnalyticsCenter: React.FC = () => {
  const { addAuditLog } = useAdminStore();
  const [sessions, setSessions] = useState<SessionUser[]>([
    { id: 'SES-9912', page: '/scan/TAG-99-Z', browser: 'Safari Mobile', os: 'iOS', device: 'Mobile', location: 'New Delhi, DL', duration: '1m 15s', status: 'active' },
    { id: 'SES-9918', page: '/', browser: 'Chrome Mobile', os: 'Android', device: 'Mobile', location: 'Mumbai, MH', duration: '4m 30s', status: 'active' },
    { id: 'SES-9924', page: '/order', browser: 'Chrome', os: 'Windows', device: 'Desktop', location: 'Bangalore, KA', duration: '8m 42s', status: 'idle' },
    { id: 'SES-9930', page: '/portal/dashboard', browser: 'Firefox', os: 'macOS', device: 'Desktop', location: 'Pune, MH', duration: '12m 05s', status: 'active' }
  ]);

  // Simulate real-time session additions
  useEffect(() => {
    const pages = ['/', '/order', '/support', '/scan/TAG-101-A', '/scan/TAG-88-M'];
    const locations = ['Hyderabad, TS', 'Ahmedabad, GJ', 'Chennai, TN', 'Kolkata, WB', 'Jaipur, RJ'];
    const browsers = ['Chrome Mobile', 'Safari Mobile', 'Samsung Browser'];
    
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * pages.length);
      const newSession: SessionUser = {
        id: `SES-${Math.floor(1000 + Math.random() * 9000)}`,
        page: pages[randomIdx],
        browser: browsers[Math.floor(Math.random() * browsers.length)],
        os: Math.random() > 0.4 ? 'Android' : 'iOS',
        device: 'Mobile',
        location: locations[Math.floor(Math.random() * locations.length)],
        duration: '10s',
        status: 'active'
      };

      setSessions(prev => [newSession, ...prev.slice(0, 5)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Today's Visitors", value: "482 Users", sub: "+12% vs yesterday" },
    { label: "Bounce Rate", value: "32.4%", sub: "Highly engaged sessions" },
    { label: "Average Session", value: "4m 12s", sub: "+8s vs last week" },
    { label: "Total QR Scans", value: "1,894 Scans", sub: "Scan success rate: 98.4%" }
  ];

  return (
    <div className="flex flex-col gap-8 text-left font-sans bg-black">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight">Visitor & QR Analytics</h1>
          <p className="text-xs text-slate-400">
            Real-time traffic acquisition channels, device logs, and QR scan metrics.
          </p>
        </div>
        <button 
          onClick={() => {
            addAuditLog('Refresh Analytics', 'Manually refreshed online visitor sessions logs');
          }}
          className="p-2.5 bg-zinc-900/40 border border-white/10 hover:border-white/20 rounded-xl text-slate-400 hover:text-white transition-all backdrop-blur-xl"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Grid Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, idx) => (
          <div key={idx} className="glass-card border border-white/10 p-5 rounded-2xl bg-zinc-950/40 backdrop-blur-xl hover:border-brand-blue/30 transition-all duration-300">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{item.label}</span>
            <span className="text-xl font-black text-white block mt-1">{item.value}</span>
            <span className="text-[9px] text-slate-400 mt-2 block font-medium">{item.sub}</span>
          </div>
        ))}
      </div>

      {/* Live Monitoring & Active Map Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Active Live Sessions Table */}
        <div className="lg:col-span-8 glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col justify-between hover:border-brand-blue/20 transition-all duration-300">
          <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
            <div className="flex flex-col text-left gap-0.5">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Live Online Sessions</h3>
              <span className="text-[10px] text-slate-500">Real-time sessions updating every 5s</span>
            </div>
            <span className="text-[9px] font-extrabold text-brand-emerald bg-brand-emerald/15 px-3 py-1 rounded-full uppercase tracking-wider animate-pulse flex items-center gap-1.5 border border-brand-emerald/20">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
              Live Feed
            </span>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                  <th className="pb-3 pr-2">Session ID</th>
                  <th className="pb-3 pr-2">Location</th>
                  <th className="pb-3 pr-2">Active Page</th>
                  <th className="pb-3 pr-2">Device & OS</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-[10px]">
                <AnimatePresence>
                  {sessions.map((user) => (
                    <motion.tr 
                      key={user.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="group hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3 pr-2 font-bold text-white font-mono">{user.id}</td>
                      <td className="py-3 pr-2 text-slate-300 font-sans">📍 {user.location}</td>
                      <td className="py-3 pr-2 text-[#60a5fa] font-bold font-mono">{user.page}</td>
                      <td className="py-3 pr-2 text-slate-400 font-sans">{user.device} ({user.browser})</td>
                      <td className="py-3 text-right">
                        <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                          user.status === 'active' ? 'bg-brand-success/15 text-brand-success border border-brand-success/20' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Traffic Acquisition Sources */}
        <div className="lg:col-span-4 glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col justify-between hover:border-brand-gold/20 transition-all duration-300">
          <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Acquisition Channels</h3>
            <Globe className="w-4 h-4 text-brand-blue-glow" />
          </div>

          <div className="flex flex-col gap-4 text-left">
            {[
              { source: 'Direct URL / Bookmark', share: '45%', count: '217 users', color: 'bg-brand-blue' },
              { source: 'Sticker QR Scans', share: '30%', count: '144 users', color: 'bg-brand-purple' },
              { source: 'Google Search Traffic', share: '15%', count: '72 users', color: 'bg-brand-cyan' },
              { source: 'Instagram Referral Links', share: '10%', count: '49 users', color: 'bg-brand-success' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col gap-1.5 font-sans">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-slate-300">{item.source}</span>
                  <span className="text-white">{item.share} ({item.count})</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                  <div className={`h-full ${item.color}`} style={{ width: item.share }} />
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-4 mt-4 text-[9px] text-slate-500 font-semibold leading-normal">
            * Data computed based on anonymous router logs from Vercel edge handlers.
          </div>
        </div>

      </div>

    </div>
  );
};
