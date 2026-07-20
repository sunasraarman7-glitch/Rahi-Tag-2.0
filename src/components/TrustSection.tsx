import React, { useEffect, useState, useRef } from 'react';
import { Users, ShieldCheck, MapPin, Bell, QrCode, Star } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  targetValue: number;
  suffix?: string;
  duration?: number;
  decimals?: number;
  color: string;
}

const StatCounter: React.FC<StatItemProps> = ({
  icon, label, targetValue, suffix = '', duration = 2000, decimals = 0, color,
}) => {
  const [value, setValue] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasStarted.current) {
        hasStarted.current = true;
        let startTimestamp: number | null = null;
        const step = (timestamp: number) => {
          if (!startTimestamp) startTimestamp = timestamp;
          const progress = Math.min((timestamp - startTimestamp) / duration, 1);
          setValue(Number((progress * targetValue).toFixed(decimals)));
          if (progress < 1) window.requestAnimationFrame(step);
          else setValue(targetValue);
        };
        window.requestAnimationFrame(step);
      }
    }, { threshold: 0.1 });
    if (elementRef.current) observer.observe(elementRef.current);
    return () => { if (elementRef.current) observer.unobserve(elementRef.current); };
  }, [targetValue, duration, decimals]);

  return (
    <div
      ref={elementRef}
      className="flex flex-col items-center text-center py-7 px-4 bg-zinc-900 border border-zinc-800 rounded-2xl gap-3 group hover:border-zinc-700 transition-all hover:-translate-y-0.5"
    >
      <div className={`p-3 rounded-xl ${color} group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <span className="text-3xl md:text-4xl font-black text-white tracking-tight select-none">
        {value.toFixed(decimals)}{suffix}
      </span>
      <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{label}</span>
    </div>
  );
};

export const TrustSection: React.FC = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <StatCounter icon={<Users className="w-5 h-5" />} label="Verified Customers" targetValue={1240} suffix="+" color="bg-brand-amber/10 text-brand-amber border border-brand-amber/20" />
          <StatCounter icon={<ShieldCheck className="w-5 h-5" />} label="Happy Owners" targetValue={99.8} suffix="%" decimals={1} color="bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20" />
          <StatCounter icon={<MapPin className="w-5 h-5" />} label="Active Cities" targetValue={12} suffix="+" color="bg-brand-blue/10 text-brand-blue-glow border border-brand-blue/20" />
          <StatCounter icon={<Bell className="w-5 h-5" />} label="Parking Alerts" targetValue={2800} suffix="+" color="bg-brand-purple/10 text-brand-purple border border-brand-purple/20" />
          <StatCounter icon={<QrCode className="w-5 h-5" />} label="QR Scans" targetValue={5820} suffix="+" color="bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20" />
          <StatCounter icon={<Star className="w-5 h-5 fill-brand-amber" />} label="Customer Rating" targetValue={4.9} suffix="/5" decimals={1} color="bg-brand-amber/10 text-brand-amber border border-brand-amber/20" />
        </div>
      </div>
    </section>
  );
};
