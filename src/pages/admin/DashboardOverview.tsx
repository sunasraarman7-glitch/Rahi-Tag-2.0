import React from 'react';
import { Link } from 'react-router-dom';
import { 
  DollarSign, QrCode, ShoppingCart, LifeBuoy, TrendingUp, Clock, ChevronRight
} from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';

export const DashboardOverview: React.FC = () => {
  const { simulatedRole, auditLogs, tickets } = useAdminStore();

  const cards = [
    {
      label: "Today's Revenue",
      value: "₹12,490",
      change: "+18.2%",
      icon: <DollarSign className="w-5 h-5 text-brand-blue-glow" />,
      desc: "Base sticker sales + dynamic orders",
      color: "border-white/10 hover:border-brand-blue/30 shadow-indigo"
    },
    {
      label: "Active QR Tags",
      value: "1,894",
      change: "+24.5%",
      icon: <QrCode className="w-5 h-5 text-[#e5c158]" />,
      desc: "Stickers scanning active on road",
      color: "border-white/10 hover:border-brand-gold/30 shadow-indigo"
    },
    {
      label: "Pending Orders",
      value: "18 Packs",
      change: "Backlog",
      icon: <ShoppingCart className="w-5 h-5 text-yellow-500" />,
      desc: "Awaiting printing and shipping dispatch",
      color: "border-white/10 hover:border-yellow-500/30 shadow-none"
    },
    {
      label: "Open Tickets",
      value: `${tickets.filter(t => t.status === 'open').length} Tickets`,
      change: "Active Desk",
      icon: <LifeBuoy className="w-5 h-5 text-brand-cyan" />,
      desc: "Support queries requiring assistance",
      color: "border-white/10 hover:border-brand-cyan/30 shadow-none"
    }
  ];

  return (
    <div className="flex flex-col gap-8 text-left font-sans bg-black">
      
      {/* Top Banner and Greeting */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight font-sans">Enterprise Overview</h1>
          <p className="text-xs text-slate-400">
            Real-time operating metrics dashboard for Rahi Tag v2.0 Platform.
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-zinc-900/40 border border-white/10 px-4 py-2 rounded-xl text-xs text-slate-300 font-bold backdrop-blur-xl">
          <Clock className="w-4 h-4 text-[#e5c158] animate-pulse" />
          <span>Session: Active &bull; {simulatedRole.toUpperCase()}</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`glass-card border p-6 rounded-2xl flex flex-col justify-between relative group bg-zinc-950/40 backdrop-blur-xl transition-all duration-300 ${card.color}`}
          >
            <div className="flex justify-between items-start">
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{card.label}</span>
                <span className="text-2xl font-black text-white font-sans mt-1">{card.value}</span>
              </div>
              <div className="p-2.5 bg-zinc-950 border border-white/10 rounded-xl group-hover:scale-105 transition-all">
                {card.icon}
              </div>
            </div>

            <div className="h-[1px] bg-white/5 my-4" />

            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-400 font-medium leading-none">{card.desc}</span>
              <span className="text-brand-emerald bg-brand-emerald/10 px-2 py-0.5 rounded font-extrabold flex items-center gap-0.5 border border-brand-emerald/20">
                {card.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Split Charts / Live timelines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Interactive Sales Graph */}
        <div className="lg:col-span-8 glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col justify-between hover:border-brand-blue/20 transition-all duration-300">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div className="flex flex-col gap-0.5 text-left">
              <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">Revenue Growth Trend</h3>
              <span className="text-[10px] text-slate-500">Sticker sales and renewals (July 2026)</span>
            </div>
            <TrendingUp className="w-4 h-4 text-brand-blue-glow" />
          </div>

          {/* Simple Vector Area Chart */}
          <div className="h-48 relative my-6 flex items-end">
            <svg viewBox="0 0 100 30" className="w-full h-full text-brand-blue/20 fill-brand-blue/5 overflow-visible">
              <path 
                fill="currentColor"
                stroke="rgba(37, 99, 235, 1)"
                strokeWidth="0.8"
                d="M0,30 L10,24 L20,26 L30,18 L40,22 L50,12 L60,15 L70,8 L80,10 L90,3 L100,5 L100,30 Z"
              />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
          </div>

          <div className="flex justify-between text-[8px] text-slate-500 font-bold border-t border-white/5 pt-3 font-mono">
            <span>01 JUL</span>
            <span>05 JUL</span>
            <span>10 JUL</span>
            <span>15 JUL</span>
            <span>20 JUL</span>
            <span>25 JUL</span>
            <span>30 JUL</span>
          </div>
        </div>

        {/* Right: Live Activity Log Timeline */}
        <div className="lg:col-span-4 glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col justify-between hover:border-brand-gold/20 transition-all duration-300">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">Audit History</h3>
            <Clock className="w-4 h-4 text-[#e5c158]" />
          </div>

          <div className="flex-grow flex flex-col gap-4 overflow-y-auto max-h-[220px] my-4 pr-1">
            {auditLogs.length === 0 ? (
              <span className="text-xs text-slate-500 py-10 text-center">No action logs recorded in this session.</span>
            ) : (
              auditLogs.map((log, idx) => (
                <div key={idx} className="flex gap-3 text-left">
                  <div className="w-2 h-2 rounded-full bg-[#caa156] mt-1.5 shrink-0 shadow-[0_0_6px_#caa156]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-extrabold text-white">{log.action}</span>
                    <p className="text-[9px] text-slate-400 font-sans leading-normal">{log.details}</p>
                    <span className="text-[8px] text-slate-500 font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <Link
            to="/admin/settings"
            className="w-full py-2.5 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl text-[10px] font-bold text-slate-400 hover:text-white uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all mt-2"
          >
            <span>View Complete Logs</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>

    </div>
  );
};
