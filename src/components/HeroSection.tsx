import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, BellRing, Activity, Sparkles, Send, X, ChevronRight, Scan } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAdminStore } from '../store/useAdminStore';
import { RahiSticker } from './RahiSticker';
import confetti from 'canvas-confetti';

export const HeroSection: React.FC = () => {
  const { addToast } = useAppStore();
  const { cmsContent } = useAdminStore();
  const heroRef = useRef<HTMLDivElement>(null);
  


  // Phone Simulator states
  const [showSimulator, setShowSimulator] = useState(false);
  const [simStep, setSimStep] = useState(0); // 0: scanning, 1: alert form, 2: locked notifications banner
  const [simAlertType, setSimAlertType] = useState<'blocked' | 'lights' | 'window'>('blocked');
  const [simMessage, setSimMessage] = useState('');
  const [simSending, setSimSending] = useState(false);
  const [vibratePhone, setVibratePhone] = useState(false);
  const [plateText, setPlateText] = useState('RT25A7B9X01');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  const cardX = useTransform(mouseX, [-500, 500], [-10, 10]);
  const cardY = useTransform(mouseY, [-500, 500], [-10, 10]);
  const tag1X = useTransform(mouseX, [-500, 500], [-18, 18]);
  const tag1Y = useTransform(mouseY, [-500, 500], [-6, 6]);
  const tag2X = useTransform(mouseX, [-500, 500], [15, -15]);
  const tag2Y = useTransform(mouseY, [-500, 500], [-18, 18]);

  // Simulator step 0 scan progress transition
  useEffect(() => {
    if (showSimulator && simStep === 0) {
      const timer = setTimeout(() => {
        setSimStep(1);
        addToast('QR Code scan completed. Redirected to alert hub.', 'success');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [showSimulator, simStep]);

  const handleSendAlert = () => {
    setSimSending(true);
    setTimeout(() => {
      setSimSending(false);
      setSimStep(2);
      setVibratePhone(true);
      setTimeout(() => setVibratePhone(false), 500);
      confetti({ particleCount: 65, spread: 80, origin: { y: 0.6 } });
    }, 1200);
  };

  const getSimMessage = () => {
    if (simMessage.trim()) return simMessage;
    const defaults = {
      blocked: 'Excuse me, your vehicle is blocking the driveway. Please relocate.',
      lights: 'Notice: Your vehicle lights appear to be left switched on.',
      window: 'Notice: One of the windows of your vehicle is left open.'
    };
    return defaults[simAlertType];
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-black"
    >
      {/* Visual background grids and glows */}
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-brand-blue/5 to-transparent pointer-events-none" />
      
      {/* Deep Space Parallax Auroras */}
      <div className="absolute top-[15%] left-[-150px] w-[500px] h-[500px] rounded-full bg-brand-blue/5 blur-[140px] pointer-events-none animate-aurora-blue" />
      <div className="absolute bottom-[20%] right-[-100px] w-[600px] h-[500px] rounded-full bg-[#caa156]/4 blur-[140px] pointer-events-none animate-aurora-gold" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10 items-center">

          {/* ── Left Column ── */}
          <div className="lg:col-span-6 flex flex-col gap-8 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="self-center lg:self-start"
            >
              <span className="section-badge-indigo">
                <Sparkles className="w-3.5 h-3.5 text-brand-blue-glow" />
                {cmsContent.announcementText || "Introducing Rahi Tag v2.0"}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex flex-col gap-2"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
                {cmsContent.heroTitle || "Protect Your Vehicle Smart."}
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-base sm:text-lg text-zinc-400 max-w-md mx-auto lg:mx-0 leading-relaxed font-sans"
            >
              {cmsContent.heroSub || "India's premium reflective smart QR sticker. Citizens scan, you get instant emergency alerts — all anonymized. No apps required."}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link to="/order" className="btn-primary w-full sm:w-auto text-sm bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white shadow-indigo hover:shadow-[0_12px_35px_rgba(37,99,235,0.4)]">
                Get Protected Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => {
                  setShowSimulator(true);
                  setSimStep(0);
                }}
                className="btn-ghost w-full sm:w-auto text-sm bg-white/5 border-white/5 hover:border-[#caa156]/45 hover:text-[#e5c158]"
              >
                See It In Action
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2"
            >
              {['Free Express Shipping', 'No Apps Required', 'Lifetime Protection'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-zinc-500 text-xs font-semibold">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald shadow-[0_0_6px_#10b981]" />
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right Column (Interactive Showcase & Smartphone Simulator) ── */}
          <div className="lg:col-span-6 relative flex justify-center items-center h-[520px] sm:h-[580px]">
            <div className="absolute w-80 h-80 rounded-full bg-brand-blue/10 blur-[80px] pointer-events-none" />
            <div className="absolute w-60 h-60 rounded-full bg-[#caa156]/5 blur-[60px] pointer-events-none" />

            <motion.div
              style={{ x: cardX, y: cardY }}
              animate={vibratePhone ? { x: [0, -5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-[340px] sm:max-w-[380px]"
            >
              <AnimatePresence mode="wait">
                {!showSimulator ? (
                  /* STEP 1: STICKER PRODUCT SHOWCASE & MATERIAL CUSTOMIZER */
                  <motion.div
                    key="sticker-customizer"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center gap-6 w-full"
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-full relative px-4"
                    >
                      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(202,161,86,0.12),transparent_70%)] pointer-events-none -z-10 blur-xl" />
                      <RahiSticker 
                        className="w-full scale-105" 
                        interactive={true} 
                        stickerId={plateText}
                      />
                    </motion.div>

                    {/* License Plate Customizer */}
                    <div className="flex flex-col gap-2 w-full max-w-xs px-4">
                      <label className="text-[8.5px] font-bold text-slate-500 uppercase tracking-widest text-center">Type Your Vehicle Plate Live</label>
                      <div className="relative rounded-xl border border-white/10 bg-zinc-950/40 p-[1px] focus-within:border-[#caa156]/50 transition-all duration-300">
                        <input
                          type="text"
                          value={plateText === 'RT25A7B9X01' ? '' : plateText}
                          onChange={(e) => {
                            const val = e.target.value.toUpperCase().slice(0, 11);
                            setPlateText(val || 'RT25A7B9X01');
                          }}
                          placeholder="e.g. DL-3C-XX-9821"
                          className="w-full bg-black/60 rounded-xl px-4 py-2.5 text-center text-xs text-white uppercase font-mono tracking-widest focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Quality Badges */}
                    <div className="text-center font-sans mt-1">
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Smart Vehicle Identity</p>
                      <p className="text-[9px] text-[#caa156] mt-1.5 font-medium leading-none">Waterproof • UV Protected • Scratch Resistant</p>
                    </div>

                    <button
                      onClick={() => { setShowSimulator(true); setSimStep(0); }}
                      className="glass-panel text-[#e5c158] hover:border-[#caa156]/40 text-xs font-bold px-6 py-3.5 rounded-full flex items-center gap-2 hover:bg-[#caa156]/15 transition-all shadow-glow"
                    >
                      <Sparkles className="w-4 h-4 text-[#e5c158] animate-pulse" />
                      Scan & Try Simulator
                    </button>
                  </motion.div>
                ) : (
                  /* STEP 2: SMARTPHONE SIMULATOR PLAYGROUND (GLASS DEVICE FRAME) */
                  <motion.div
                    key="smartphone-simulator"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-[280px] h-[520px] rounded-[48px] border-4 border-white/10 bg-zinc-950/85 backdrop-blur-3xl relative shadow-2xl overflow-hidden flex flex-col p-4 mx-auto select-none"
                  >
                    {/* iPhone Top Notch */}
                    <div className="absolute top-0 inset-x-0 w-32 h-5 bg-black rounded-b-2xl mx-auto z-40 flex items-center justify-center">
                      <div className="w-8 h-1 bg-zinc-900 rounded-full mb-1" />
                    </div>

                    {/* Status Bar */}
                    <div className="flex justify-between items-center text-[8px] font-bold text-zinc-400 px-3 pt-1 pb-3 relative z-30 font-mono">
                      <span>9:41 AM</span>
                      <div className="flex items-center gap-1">
                        <span>5G</span>
                        <div className="w-3.5 h-1.5 border border-zinc-500 rounded-sm p-[1px] flex items-center"><div className="w-full h-full bg-zinc-400 rounded-sm" /></div>
                      </div>
                    </div>

                    {/* Simulator Screens Content */}
                    <div className="flex-1 flex flex-col justify-between relative z-20">
                      <AnimatePresence mode="wait">
                        {simStep === 0 && (
                          /* PHASE 1: SCANNING ANIMATION */
                          <motion.div
                            key="sim-scanning"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex-grow flex flex-col items-center justify-center gap-4 text-center"
                          >
                            <div className="w-20 h-20 rounded-2xl border border-dashed border-[#caa156] flex items-center justify-center relative overflow-hidden">
                              <Scan className="w-8 h-8 text-[#e5c158] animate-pulse" />
                              <motion.div 
                                className="absolute inset-x-0 h-0.5 bg-[#e5c158]"
                                animate={{ y: [-40, 40, -40] }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                              />
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-white uppercase tracking-wider">Scanning QR Tag...</p>
                              <p className="text-[8px] text-zinc-500 mt-1">Connecting anonymous channel</p>
                            </div>
                          </motion.div>
                        )}

                        {simStep === 1 && (
                          /* PHASE 2: ALERTS DISPATCH FORM */
                          <motion.div
                            key="sim-form"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col gap-4 text-left flex-grow justify-between"
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Rahi Security Hub</span>
                              <button onClick={() => setShowSimulator(false)} className="text-zinc-600 hover:text-white transition-colors">
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="bg-brand-emerald/10 border border-brand-emerald/20 rounded-xl p-2.5 flex items-center gap-2">
                              <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald shrink-0" />
                              <div>
                                <p className="text-[8.5px] font-black text-white uppercase leading-none">Vehicle Verified</p>
                                <p className="text-[7.5px] text-zinc-500 mt-0.5 font-mono">DL-3C-XX-**** &bull; Active</p>
                              </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-wider">Warning Type</span>
                              <div className="grid grid-cols-3 gap-1">
                                {(['blocked', 'lights', 'window'] as const).map((type) => (
                                  <button
                                    key={type}
                                    type="button"
                                    onClick={() => setSimAlertType(type)}
                                    className={`py-1.5 rounded-lg text-[7.5px] font-bold uppercase tracking-wider border transition-all ${
                                      simAlertType === type 
                                        ? 'border-[#caa156] bg-[#caa156]/15 text-[#e5c158]' 
                                        : 'border-white/5 bg-white/5 text-zinc-500 hover:text-zinc-300'
                                    }`}
                                  >
                                    {type}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-wider">Message Description</span>
                              <textarea
                                value={simMessage}
                                onChange={(e) => setSimMessage(e.target.value)}
                                placeholder="Detail warning, e.g. Left headlight flashing..."
                                rows={2}
                                className="bg-white/5 border border-white/10 rounded-xl p-2 text-[10px] text-white focus:outline-none focus:border-[#caa156]/50 resize-none font-sans"
                              />
                            </div>

                            <button
                              onClick={handleSendAlert}
                              disabled={simSending}
                              className="w-full py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white text-[9px] font-bold uppercase tracking-wider rounded-xl shadow-indigo flex items-center justify-center gap-1"
                            >
                              {simSending ? (
                                <>
                                  <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                  <span>Dispatching...</span>
                                </>
                              ) : (
                                <>
                                  <Send className="w-3 h-3" />
                                  <span>Send Alert Anonymously</span>
                                </>
                              )}
                            </button>
                          </motion.div>
                        )}

                        {simStep === 2 && (
                          /* PHASE 3: MOCK PUSH NOTIFICATION ON LOCK SCREEN */
                          <motion.div
                            key="sim-locked"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col justify-between flex-grow text-center relative"
                          >
                            {/* Frosted push notification card sliding from top */}
                            <motion.div
                              initial={{ y: -60, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ type: 'spring', damping: 15 }}
                              className="bg-zinc-900/90 border border-brand-blue/30 p-2.5 rounded-2xl text-left shadow-lg relative z-50 backdrop-blur-md"
                            >
                              <div className="flex items-center justify-between border-b border-white/5 pb-1 mb-1">
                                <div className="flex items-center gap-1.5">
                                  <div className="w-3.5 h-3.5 rounded bg-brand-blue flex items-center justify-center text-white text-[7px] font-black">RT</div>
                                  <span className="text-[7.5px] font-bold text-white uppercase tracking-wider">Rahi Security Link</span>
                                </div>
                                <span className="text-[6px] text-zinc-500 font-mono">Just Now</span>
                              </div>
                              <p className="text-[8.5px] font-extrabold text-white leading-tight uppercase">🚨 {simAlertType === 'blocked' ? 'Driveway Blocked' : simAlertType === 'lights' ? 'Lights On Warning' : 'Window Open alert'}</p>
                              <p className="text-[8px] text-zinc-400 font-sans mt-0.5 leading-relaxed truncate">{getSimMessage()}</p>
                            </motion.div>

                            {/* Simulated Smartphone Lockscreen clock details */}
                            <div className="flex flex-col items-center justify-center mt-10">
                              <span className="text-3xl font-light text-white tracking-tight leading-none font-mono">09:41</span>
                              <span className="text-[8px] text-zinc-500 mt-1 uppercase tracking-widest font-bold">Friday, July 18</span>
                            </div>

                            <button
                              onClick={() => {
                                setSimStep(1);
                                setSimMessage('');
                              }}
                              className="mx-auto px-4 py-2 border border-white/5 hover:border-white/10 text-zinc-500 hover:text-white rounded-xl text-[8px] font-bold uppercase tracking-wider transition-all"
                            >
                              Test Again
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Bottom home bar */}
                    <div className="w-20 h-1 bg-zinc-700 rounded-full mx-auto mt-2" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Floating Status Badges (only visible when simulator is NOT open) */}
              {!showSimulator && (
                <>
                  <motion.div
                    style={{ x: tag1X, y: tag1Y }}
                    className="absolute -top-8 -right-4 sm:-right-10 glass-panel rounded-2xl border border-white/5 p-3.5 flex items-center gap-3 shadow-xl backdrop-blur-md"
                  >
                    <div className="p-2 bg-brand-emerald/10 rounded-xl">
                      <Activity className="w-4 h-4 text-brand-emerald animate-pulse" />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] text-zinc-400 font-semibold leading-none">Vehicle Protected</p>
                      <p className="text-xs font-bold text-white flex items-center gap-1.5 mt-1">
                        Active
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald inline-block shadow-[0_0_6px_#10b981]" />
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    style={{ x: tag2X, y: tag2Y }}
                    className="absolute -bottom-10 -left-4 sm:-left-10 glass-panel rounded-2xl border border-white/5 p-3.5 flex items-center gap-3 shadow-xl backdrop-blur-md"
                  >
                    <div className="p-2 bg-[#caa156]/10 rounded-xl">
                      <BellRing className="w-4 h-4 text-[#e5c158]" />
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wide leading-none">Live Alert</p>
                      <p className="text-xs font-bold text-white mt-1">QR Scanned &bull; Dwarka</p>
                      <p className="text-[9px] text-[#caa156] font-semibold mt-0.5 leading-none">Notification Dispatched</p>
                    </div>
                  </motion.div>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
