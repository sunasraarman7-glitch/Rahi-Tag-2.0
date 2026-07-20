import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldCheck, ArrowLeft, CreditCard, Sparkles, Plus, Minus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import confetti from 'canvas-confetti';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useAdminStore } from '../store/useAdminStore';

const orderSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().regex(/^[6-9]\d{9}$/, { message: 'Please enter a valid 10-digit Indian mobile number.' }),
  address: z.string().min(10, { message: 'Please enter a detailed shipping address.' }),
  pincode: z.string().regex(/^\d{6}$/, { message: 'PIN code must be exactly 6 digits.' }),
  vehicleNumber: z.string().optional(),
});

type OrderFormValues = z.infer<typeof orderSchema>;

export const OrderNow: React.FC = () => {
  const { t, addToast } = useAppStore();
  const { pricingRules } = useAdminStore();
  const basePrice = pricingRules.stickerBasePrice;

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const qtyParam = parseInt(searchParams.get('qty') || '2');

  const [quantity, setQuantity] = useState(qtyParam || 2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
  });

  // Calculate pricing model dynamically
  const getCalculatedPrice = (qty: number) => {
    let unitPrice = basePrice;
    let discountPercent = 0;
    if (qty >= 2 && qty <= 4) {
      unitPrice = Math.round(basePrice * 0.9);
      discountPercent = 10;
    } else if (qty >= 5 && qty <= 9) {
      unitPrice = Math.round(basePrice * 0.8);
      discountPercent = 20;
    } else if (qty >= 10) {
      unitPrice = Math.round(basePrice * 0.67);
      discountPercent = 33;
    }
    const baseTotal = basePrice * qty;
    const finalTotal = unitPrice * qty;
    const savings = baseTotal - finalTotal;
    
    return { unitPrice, discountPercent, finalTotal, savings };
  };

  const { unitPrice, discountPercent, finalTotal, savings } = getCalculatedPrice(quantity);

  const onSubmit = async (data: OrderFormValues) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'orders'), {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
        pincode: data.pincode,
        vehicleNumber: data.vehicleNumber || '',
        selectedPack: `${quantity} Reflective Sticker(s)`,
        amount: `₹${finalTotal}`,
        status: 'pending',
        timestamp: new Date().toISOString()
      });
      
      setIsSubmitting(false);
      setIsSuccess(true);
      addToast(t('orderSuccess'), 'success');
      
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (err: any) {
      setIsSubmitting(false);
      addToast('Failed to save order in Firestore. Please try again.', 'error');
      console.error('Firestore Order Error:', err);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden flex flex-col items-center justify-center bg-black font-sans text-slate-200">
      {/* Background elements */}
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />
      <div className="absolute top-[-30%] left-[-20%] w-[60%] h-[60%] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-30%] right-[-20%] w-[60%] h-[60%] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO MAIN SITE</span>
        </Link>

        {isSuccess ? (
          // Success Screen
          <div className="glass-card rounded-3xl border-brand-success/20 p-8 md:p-12 text-center max-w-2xl mx-auto flex flex-col items-center gap-6 bg-zinc-950/80 backdrop-blur-xl">
            <div className="w-16 h-16 rounded-full bg-brand-emerald/15 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald">
              <ShieldCheck className="w-8 h-8" />
            </div>
            
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">Order Confirmed!</h2>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                Your payment simulation was successful. We will dispatch your reflective tags package via express delivery to your address.
              </p>
            </div>

            <div className="p-6 bg-black/60 border border-white/5 rounded-2xl w-full text-left flex flex-col gap-3 font-sans">
              <div className="flex justify-between text-xs text-slate-500 font-bold uppercase">
                <span>Selected Pack</span>
                <span className="text-white">{quantity} Reflective Sticker(s)</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500 font-bold uppercase">
                <span>Shipping Status</span>
                <span className="text-brand-emerald">Processing Dispatch</span>
              </div>
              <div className="h-[1px] bg-white/5 my-1" />
              <div className="flex justify-between text-sm font-extrabold">
                <span className="text-slate-300">Amount Paid</span>
                <span className="text-[#e5c158] font-mono">₹{finalTotal}</span>
              </div>
            </div>

            <Link
              to="/"
              className="px-8 py-3.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-full hover:scale-105 transition-all shadow-indigo"
            >
              Return Home
            </Link>
          </div>
        ) : (
          // Order Form Screen
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Pack Selection & Receipt Detail */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                  {t('orderTitle')}
                </h1>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Select your reflective sticker quantity, fill in coordinates, and checkout securely.
                </p>
              </div>

              {/* Quantity Stepper selector */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center bg-white/2 border border-white/5 p-5 rounded-2xl">
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-xs font-extrabold text-white">Stickers Quantity</span>
                    <span className="text-[10px] text-slate-500 font-medium">₹{unitPrice} per vehicle tag</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="w-8 h-8 rounded-lg bg-black border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/10 font-extrabold transition-all"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-extrabold text-white w-5 text-center select-none">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(prev => Math.min(25, prev + 1))}
                      className="w-8 h-8 rounded-lg bg-black border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/10 font-extrabold transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Volumetric Savings Details */}
                <div className="bg-black/60 p-5 rounded-2xl border border-white/5 flex flex-col gap-3.5 text-left font-sans">
                  <div className="flex justify-between text-xs text-slate-400 font-bold uppercase tracking-wider pb-2 border-b border-white/5">
                    <span>Base Amount ({quantity} x ₹{basePrice})</span>
                    <span className="text-slate-500 line-through font-mono">₹{basePrice * quantity}</span>
                  </div>
                  
                  {savings > 0 && (
                    <div className="flex justify-between text-xs text-brand-emerald font-bold uppercase tracking-wider pb-2 border-b border-white/5">
                      <span>Volume Savings ({discountPercent}%)</span>
                      <span className="font-mono">-₹{savings}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-xs text-slate-400 font-bold uppercase tracking-wider pb-2 border-b border-white/5">
                    <span>Shipping Charges</span>
                    <span className="text-brand-emerald font-extrabold">FREE SHIPPING</span>
                  </div>

                  <div className="flex justify-between text-sm font-extrabold mt-1">
                    <span className="text-slate-300">Total Payable</span>
                    <span className="text-[#e5c158] text-base font-mono">₹{finalTotal}</span>
                  </div>
                </div>
              </div>

              {/* Secure banner */}
              <div className="p-4 bg-black/60 border border-white/5 rounded-2xl flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-[#e5c158]" />
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-bold text-white uppercase">One-Time Lifetime Fee</span>
                  <span className="text-[8.5px] text-slate-500 leading-normal">Free routing, notification dashboard, and updates for life.</span>
                </div>
              </div>
            </div>

            {/* Right: Checkout Shipping Address Form */}
            <div className="lg:col-span-7">
              <div className="glass-card rounded-3xl border-white/5 p-8 shadow-2xl bg-zinc-950/40 backdrop-blur-xl">
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-300 border-b border-white/5 pb-3.5 text-left">
                    Shipping Details
                  </h3>
                  
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t('formName')}</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sen"
                      {...register('name')}
                      className={`bg-white/5 border rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none transition-all ${
                        errors.name ? 'border-red-500/50 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#caa156]/50'
                      }`}
                    />
                    {errors.name && <span className="text-[9px] text-red-400 font-semibold">{errors.name.message}</span>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t('formPhone')}</label>
                      <input
                        type="text"
                        placeholder="e.g. 9876543210"
                        {...register('phone')}
                        className={`bg-white/5 border rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none transition-all ${
                          errors.phone ? 'border-red-500/50 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#caa156]/50'
                        }`}
                      />
                      {errors.phone && <span className="text-[9px] text-red-400 font-semibold">{errors.phone.message}</span>}
                    </div>

                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t('formEmail')}</label>
                      <input
                        type="email"
                        placeholder="e.g. rahul@example.com"
                        {...register('email')}
                        className={`bg-white/5 border rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none transition-all ${
                          errors.email ? 'border-red-500/50 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#caa156]/50'
                        }`}
                      />
                      {errors.email && <span className="text-[9px] text-red-400 font-semibold">{errors.email.message}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="sm:col-span-2 flex flex-col gap-1.5 text-left">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Detailed Shipping Address</label>
                      <input
                        type="text"
                        placeholder="Flat No, Building, Street, Area coordinates"
                        {...register('address')}
                        className={`bg-white/5 border rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none transition-all ${
                          errors.address ? 'border-red-500/50 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#caa156]/50'
                        }`}
                      />
                      {errors.address && <span className="text-[9px] text-red-400 font-semibold">{errors.address.message}</span>}
                    </div>

                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">PIN Code</label>
                      <input
                        type="text"
                        placeholder="e.g. 400001"
                        maxLength={6}
                        {...register('pincode')}
                        className={`bg-white/5 border rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none transition-all ${
                          errors.pincode ? 'border-red-500/50 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#caa156]/50'
                        }`}
                      />
                      {errors.pincode && <span className="text-[9px] text-red-400 font-semibold">{errors.pincode.message}</span>}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Vehicle Number (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. DL-3C-XX-9821"
                      {...register('vehicleNumber')}
                      className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#caa156]/50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo mt-4 flex items-center justify-center gap-1.5 hover:scale-[1.01] transition-transform disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Processing Order...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Place Simulation Order</span>
                      </>
                    )}
                  </button>

                  <span className="block text-center text-[9.5px] text-slate-500 leading-normal max-w-sm mx-auto font-medium font-sans">
                    By checking out, you authorize the secure linkage of QR sticker profiles. Invoices are stored in your billing logs.
                  </span>
                </form>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
