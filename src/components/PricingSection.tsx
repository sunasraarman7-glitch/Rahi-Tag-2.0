import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Zap, Flame, Building2, Check } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAdminStore } from '../store/useAdminStore';
import { motion } from 'framer-motion';

export const PricingSection: React.FC = () => {
  const { t } = useAppStore();
  const { pricingRules } = useAdminStore();
  const basePrice = pricingRules.stickerBasePrice;

  const [quantity, setQuantity] = useState(5);

  const getCalculatedPrice = (qty: number) => {
    let unitPrice = basePrice;
    let discountPercent = 0;
    if (qty >= 2 && qty <= 4) { unitPrice = Math.round(basePrice * 0.9); discountPercent = 10; }
    else if (qty >= 5 && qty <= 9) { unitPrice = Math.round(basePrice * 0.8); discountPercent = 20; }
    else if (qty >= 10) { unitPrice = Math.round(basePrice * 0.67); discountPercent = 33; }
    const baseTotal = basePrice * qty;
    const finalTotal = unitPrice * qty;
    return { unitPrice, discountPercent, finalTotal, savings: baseTotal - finalTotal };
  };

  const { unitPrice, discountPercent, finalTotal, savings } = getCalculatedPrice(quantity);

  const tiers = [
    {
      name: t('packSingle'), desc: 'Perfect for a single vehicle', price: t('priceSingle'), qty: 1,
      icon: <Zap className="w-5 h-5" />, iconColor: 'text-brand-blue bg-brand-blue/10 border border-brand-blue/20',
      features: ['1 Waterproof Reflective Sticker', 'Lifetime Anonymous Calling', 'WhatsApp & SMS Alerts', 'Basic Medical Profile', 'Free Ownership Transfer'],
      popular: false, badge: 'Starter',
      btnClass: 'bg-white/5 border border-white/5 hover:border-[#caa156]/40 hover:text-[#e5c158] text-white',
    },
    {
      name: t('packDouble'), desc: '2 vehicles, best for families', price: t('priceDouble'), qty: 2,
      icon: <Flame className="w-5 h-5" />, iconColor: 'text-[#e5c158] bg-[#caa156]/10 border border-[#caa156]/20',
      features: ['2 Waterproof Reflective Stickers', 'Lifetime Anonymous Calling', 'WhatsApp & SMS Alerts', 'Emergency Medical Sync', 'Free Ownership Transfer', 'Priority Support Route'],
      popular: true, badge: 'Most Popular',
      btnClass: 'bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white shadow-indigo hover:shadow-[0_12px_30px_rgba(37,99,235,0.4)]',
    },
    {
      name: t('packFleet'), desc: 'Full fleet or society use', price: t('priceFleet'), qty: 5,
      icon: <Building2 className="w-5 h-5" />, iconColor: 'text-brand-purple bg-brand-purple/10 border border-brand-purple/20',
      features: ['Up to 5 Reflective Stickers', 'Lifetime Anonymous Calling', 'WhatsApp & SMS Alerts', 'Full Emergency Profiling', 'Unified Fleet Dashboard', 'Bulk Ownership Transfers', '24/7 Fleet Priority Hotline'],
      popular: false, badge: 'Enterprise',
      btnClass: 'bg-white/5 border border-white/5 hover:border-[#caa156]/40 hover:text-[#e5c158] text-white',
    },
  ];

  return (
    <section id="pricing" className="py-28 relative overflow-hidden bg-black">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-brand-blue/5 blur-[150px] pointer-events-none animate-aurora-blue" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-5"
        >
          <span className="section-badge-indigo">Flexible Pricing</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Simple Plans,{' '}
            <span className="text-[#e5c158]">Infinite Security</span>
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed font-sans">
            {t('orderSub')}
          </p>
        </motion.div>

        {/* Fleet Calculator (Glassmorphism 3.0 wrapper container) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-3xl mx-auto mb-16 bg-white/[0.02] border border-white/10 rounded-3xl p-6 md:p-8 relative overflow-hidden backdrop-blur-2xl shadow-2xl"
        >
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#caa156]/30 to-transparent" />

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="flex-1 w-full flex flex-col gap-4 text-left">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Fleet Size Calculator</p>
                {discountPercent > 0 && (
                  <span className="text-[9px] font-bold text-brand-emerald bg-brand-emerald/10 border border-brand-emerald/20 px-3 py-1 rounded-full uppercase tracking-wider">
                    Save {discountPercent}% Off
                  </span>
                )}
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-3xl font-black text-white">{quantity} Vehicles</span>
                <span className="text-sm text-zinc-500 font-mono">₹{unitPrice}/sticker</span>
              </div>
              <input
                type="range" min="1" max="25" value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-brand-blue"
              />
              <div className="flex justify-between text-[8px] text-zinc-600 font-bold uppercase tracking-wide font-mono">
                <span>1 Tag</span><span>5 (20% Off)</span><span>10 (33% Off)</span><span>25</span>
              </div>
            </div>

            <div className="w-full md:w-56 bg-zinc-950/70 border border-white/10 rounded-2xl p-5 flex flex-col gap-3 relative overflow-hidden shrink-0 backdrop-blur-xl">
              <div className="absolute inset-0 bg-brand-blue/5 blur-xl pointer-events-none" />
              <div className="flex justify-between border-b border-white/5 pb-2 relative z-10 text-left">
                <span className="text-[9px] text-zinc-500 uppercase font-bold">Base Price</span>
                <span className="text-xs text-zinc-500 line-through font-mono">₹{basePrice * quantity}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-brand-emerald relative z-10 text-left">
                  <span className="text-[9px] uppercase font-bold">Your Savings</span>
                  <span className="text-xs font-bold font-mono">-₹{savings}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline mt-1 relative z-10 text-left">
                <span className="text-[9px] text-zinc-400 uppercase font-bold">Total</span>
                <span className="text-2xl font-black text-white font-mono">₹{finalTotal}</span>
              </div>
              <Link
                to={`/order?qty=${quantity}`}
                className="btn-primary w-full py-3 text-xs rounded-xl flex items-center justify-center gap-1.5 mt-1 relative z-10 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white shadow-indigo"
              >
                Order Fleet <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Pricing Cards (Enhanced Glassmorphism layout) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden transition-all duration-300 backdrop-blur-2xl ${
                tier.popular
                  ? 'bg-white/[0.04] border border-[#caa156]/40 shadow-[0_20px_50px_rgba(202,161,86,0.12)] md:-translate-y-3 md:scale-[1.02]'
                  : 'bg-white/[0.02] border border-white/5 hover:border-white/15'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#caa156]/60 to-transparent" />
              )}

              <div className="flex flex-col gap-6 text-left">
                {/* Badge + icon */}
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${
                    tier.popular
                      ? 'bg-[#caa156]/15 border-[#caa156]/25 text-[#e5c158]'
                      : 'bg-white/5 border border-white/5 text-zinc-400'
                  }`}>
                    {tier.badge}
                  </span>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${tier.iconColor}`}>
                    {tier.icon}
                  </div>
                </div>

                {/* Name & desc */}
                <div>
                  <h3 className="text-xl font-black text-white mb-1">{tier.name}</h3>
                  <p className="text-xs text-zinc-500">{tier.desc}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-black font-mono ${tier.popular ? 'text-[#e5c158]' : 'text-white'}`}>
                    {tier.price}
                  </span>
                  <span className="text-xs text-zinc-500">/ lifetime</span>
                </div>

                <div className="h-px bg-white/5" />

                {/* Features */}
                <ul className="flex flex-col gap-2.5">
                  {tier.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2.5 text-sm">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        tier.popular ? 'bg-[#caa156]/15 text-[#e5c158]' : 'bg-white/5 text-zinc-400'
                      }`}>
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-zinc-300 text-xs leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="mt-8 flex flex-col gap-3">
                <Link
                  to={`/order?qty=${tier.qty}`}
                  className={`w-full py-3.5 rounded-2xl text-sm font-bold text-center flex items-center justify-center gap-2 transition-all hover:scale-[1.01] ${tier.btnClass}`}
                >
                  Select Package <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-center text-[9px] text-zinc-600 font-bold uppercase tracking-wider">
                  {t('shippingFree')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mt-12 flex items-center justify-center gap-3 py-4 px-8 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-md"
        >
          <ShieldCheck className="w-5 h-5 text-brand-emerald flex-shrink-0" />
          <p className="text-xs text-zinc-400 text-center">
            <span className="text-white font-semibold">30-day sticker replacement guarantee.</span> If your sticker gets damaged or lost, we'll replace it free of charge.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
