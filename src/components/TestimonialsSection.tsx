import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, ChevronLeft, ChevronRight, Car, Bike, Truck, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const reviews = [
    {
      name: 'Rohit Sharma',
      role: 'BMW 3-Series Owner',
      location: 'New Delhi',
      text: 'Displaying your direct mobile number behind the windshield is a massive privacy risk. Rahi Tag solved this completely. Citizens can reach me without ever seeing my real number. Best security investment I\'ve made for my car.',
      rating: 5,
      avatar: 'RS',
      avatarGradient: 'from-[#caa156] to-amber-600',
      vehicleType: 'car' as const,
    },
    {
      name: 'Ananya Iyer',
      role: 'Royal Enfield Himalayan Rider',
      location: 'Bengaluru',
      text: 'I left my bike keys in the ignition by mistake. A passerby scanned the Rahi tag and sent me an anonymous WhatsApp alert. I rushed back and the bike was safe. It\'s incredibly fast to set up and works flawlessly.',
      rating: 5,
      avatar: 'AI',
      avatarGradient: 'from-brand-blue to-brand-purple',
      vehicleType: 'bike' as const,
    },
    {
      name: 'Vikram Malhotra',
      role: 'Fleet & Logistics Manager',
      location: 'Mumbai',
      text: 'We deployed Rahi Tags across our entire delivery fleet. The centralized dashboard lets us monitor alerts, manage driver assignments, and audit scan logs in real time. It has genuinely transformed how we manage our vehicle security.',
      rating: 5,
      avatar: 'VM',
      avatarGradient: 'from-brand-purple to-brand-cyan',
      vehicleType: 'truck' as const,
    },
  ];

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((p) => (p + 1) % reviews.length);
  };
  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((p) => (p - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (isHovered) { if (autoplayRef.current) clearInterval(autoplayRef.current); return; }
    autoplayRef.current = setInterval(handleNext, 5000);
    return () => { if (autoplayRef.current) clearInterval(autoplayRef.current); };
  }, [isHovered]);

  const getVehicleIcon = (type: string) => {
    if (type === 'bike') return <Bike className="w-3.5 h-3.5" />;
    if (type === 'truck') return <Truck className="w-3.5 h-3.5" />;
    return <Car className="w-3.5 h-3.5" />;
  };

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  const stats = [
    { value: '1,200+', label: 'Vehicles Protected' },
    { value: '4.9★', label: 'Average Rating' },
    { value: '5,800+', label: 'QR Scans Handled' },
    { value: '12+', label: 'Cities Active' },
  ];

  return (
    <section id="reviews" className="py-28 relative overflow-hidden bg-black">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-blue/5 blur-[120px] pointer-events-none animate-aurora-blue" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center gap-5"
        >
          <span className="section-badge-indigo">Customer Stories</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Trusted by Smart <span className="text-[#e5c158]">Vehicle Owners</span>
          </h2>
        </motion.div>

        {/* Stats Row (Frosted glass stats cards) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-14"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center py-4 px-3 bg-zinc-950/40 border border-white/5 backdrop-blur-md rounded-2xl gap-1">
              <span className="text-2xl font-black text-white">{stat.value}</span>
              <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Testimonial Carousel (frosted glass container panel) */}
        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) handleNext();
                else if (info.offset.x > 50) handlePrev();
              }}
              className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col gap-6 cursor-grab active:cursor-grabbing relative overflow-hidden backdrop-blur-2xl shadow-2xl text-left"
            >
              {/* Decorative quote */}
              <Quote className="absolute top-6 right-8 w-14 h-14 text-zinc-800/20 pointer-events-none" />

              {/* Stars + vehicle */}
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#e5c158] fill-[#e5c158]" />
                  ))}
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl text-zinc-400">
                  {getVehicleIcon(reviews[activeIndex].vehicleType)}
                  <span className="text-[10px] font-bold uppercase tracking-wider">{reviews[activeIndex].role}</span>
                </div>
              </div>

              {/* Quote text */}
              <p className="text-base md:text-lg text-zinc-200 leading-relaxed italic">
                "{reviews[activeIndex].text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between border-t border-white/5 pt-6">
                <div className="flex items-center gap-3.5">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${reviews[activeIndex].avatarGradient} p-[1.5px]`}>
                    <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center font-black text-xs text-white">
                      {reviews[activeIndex].avatar}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white flex items-center gap-1.5">
                      {reviews[activeIndex].name}
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                    </p>
                    <p className="text-[10px] text-zinc-500">{reviews[activeIndex].location} &bull; Verified Customer</p>
                  </div>
                </div>

                {/* Nav buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-[#caa156]/40 text-zinc-400 hover:text-[#e5c158] flex items-center justify-center transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-[#caa156]/40 text-zinc-400 hover:text-[#e5c158] flex items-center justify-center transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { setDirection(idx > activeIndex ? 1 : -1); setActiveIndex(idx); }}
                className={`h-1.5 rounded-full transition-all ${activeIndex === idx ? 'w-6 bg-[#caa156]' : 'w-1.5 bg-zinc-700 hover:bg-zinc-600'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
