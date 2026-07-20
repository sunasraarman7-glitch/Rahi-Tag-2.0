import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, QrCode, Phone, MessageSquare, Heart, AlertOctagon, RefreshCw, Send, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { RahiSticker } from './RahiSticker';

export const InteractiveSimulator: React.FC = () => {
  const { t, addToast } = useAppStore();
  
  // Simulator States:
  // 'idle' -> Waiting to click scan
  // 'scanning' -> Showing laser camera lines
  // 'portal' -> Scanner browser opens simulated portal page
  const [simState, setSimState] = useState<'idle' | 'scanning' | 'portal'>('idle');
  const [activeTab, setActiveTab] = useState<'call' | 'ping' | 'emergency'>('call');
  const [pingMessage, setPingMessage] = useState('');
  const [isCalling, setIsCalling] = useState(false);

  const playBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(950, ctx.currentTime); // Realistic high beep
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {
      console.warn('Web Audio blocked/unsupported:', e);
    }
  };

  const startScanning = () => {
    setSimState('scanning');
    addToast('Simulating phone camera camera scanner...', 'info');
    setTimeout(() => {
      setSimState('portal');
      playBeep(); // Audio beep haptic trigger!
      addToast('QR Verified! Secure Portal opened successfully.', 'success');
    }, 2200);
  };

  const handleReset = () => {
    setSimState('idle');
    setActiveTab('call');
    setPingMessage('');
    setIsCalling(false);
  };

  const handleCall = () => {
    setIsCalling(true);
    addToast('Connecting anonymized routing path... Caller ID hidden.', 'info');
    setTimeout(() => {
      setIsCalling(false);
      addToast('Simulated call connected to owner.', 'success');
    }, 3000);
  };

  const handleSendPing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pingMessage.trim()) return;
    addToast(`Security Alert sent to owner: "${pingMessage}"`, 'success');
    setPingMessage('');
  };

  return (
    <section id="simulator" className="py-24 relative overflow-hidden bg-zinc-900/40">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            {t('simTitle')}
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-sans">
            {t('simSub')}
          </p>
        </div>

        {/* Simulator Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Left: Sticker Mockup Card */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-sans">
              {t('simStickLabel')}
            </span>
            
            {/* Reflective Rahi Tag Sticker Component */}
            <div className="w-72 max-w-full">
              <RahiSticker interactive={true} />
            </div>

            {/* Instruction button under sticker */}
            {simState === 'idle' && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startScanning}
                className="px-6 py-3 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-bold text-white rounded-full flex items-center gap-2 shadow-lg shadow-brand-blue/20"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('simBtnScan')}</span>
              </motion.button>
            )}

            {simState !== 'idle' && (
              <button
                onClick={handleReset}
                className="px-5 py-2.5 rounded-full border border-white/10 text-zinc-400 hover:text-white text-xs font-bold flex items-center gap-2 hover:bg-white/5 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t('simReset')}</span>
              </button>
            )}
          </div>

          {/* Center Connector Indicator */}
          <div className="hidden lg:col-span-2 lg:flex justify-center">
            <div className="h-20 w-[1px] bg-gradient-to-b from-brand-blue/20 via-brand-purple/20 to-transparent relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500">
                &rarr;
              </div>
            </div>
          </div>

          {/* Right: Phone Simulator Mockup */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-sans">
              {t('simPhoneLabel')}
            </span>

            {/* Phone Frame wrapper */}
            <div className="relative w-[300px] h-[580px] rounded-[48px] border-[6px] border-zinc-800 bg-zinc-950 p-2.5 shadow-2xl overflow-hidden flex flex-col group/phone hover:border-brand-blue/30 transition-colors duration-500 shadow-glow">
              {/* Dynamic island notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-zinc-950 rounded-full z-30 flex items-center justify-end px-4 gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-900 border border-zinc-800" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-800" />
              </div>

              {/* Phone screen workspace */}
              <div className="relative w-full h-full bg-zinc-900 rounded-[38px] overflow-hidden flex flex-col pt-6">
                
                {/* IDLE state layout */}
                {simState === 'idle' && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-zinc-950">
                    <QrCode className="w-16 h-16 text-zinc-700 mb-6 animate-pulse" strokeWidth={1} />
                    <h4 className="text-sm font-bold text-zinc-300 mb-1">Scanner Offline</h4>
                    <p className="text-[11px] text-zinc-500 max-w-[180px] leading-relaxed">
                      Click the "Scan QR Sticker" button on the left to simulate a citizen scanning the vehicle.
                    </p>
                  </div>
                )}

                {/* SCANNING state layout */}
                {simState === 'scanning' && (
                  <div className="flex-1 flex flex-col justify-between items-center p-6 bg-zinc-950 relative overflow-hidden">
                    {/* Camera view target box */}
                    <div className="my-auto relative w-48 aspect-square border-2 border-dashed border-brand-blue/30 rounded-3xl flex items-center justify-center bg-brand-blue/5">
                      {/* Scanning sweeping laser */}
                      <motion.div 
                        animate={{ y: [-48, 96, -48] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="absolute left-2 right-2 h-[3px] bg-emerald-500 shadow-[0_0_15px_#10b981,0_0_5px_#10b981]"
                      />
                      <QrCode className="w-16 h-16 text-brand-blue-glow opacity-60" strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-brand-blue-glow tracking-widest uppercase font-bold animate-pulse">
                      {t('simScanning')}
                    </span>
                  </div>
                )}

                {/* PORTAL state layout */}
                {simState === 'portal' && (
                  <div className="flex-1 flex flex-col bg-zinc-950">
                    {/* Top address bar mockup */}
                    <div className="px-4 py-2 bg-zinc-900 border-b border-white/5 flex items-center justify-between text-[9px] text-zinc-500 font-medium">
                      <span>rahi.security/tag/V2A89</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-success" />
                    </div>

                    {/* Portal content scroll area */}
                    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                      {/* Verification Badge */}
                      <div className="flex items-center gap-3 p-3.5 bg-zinc-900/60 border border-white/5 rounded-2xl">
                        <div className="w-10 h-10 rounded-xl bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-white">{t('portalVerified')}</span>
                          <span className="text-[9px] text-zinc-500 uppercase tracking-wide">Plate: DL 3C X 1234</span>
                        </div>
                      </div>

                      {/* Phone portal tab buttons */}
                      <div className="grid grid-cols-3 bg-zinc-900 p-1 rounded-xl">
                        <button
                          onClick={() => setActiveTab('call')}
                          className={`py-2 text-[10px] font-bold rounded-lg transition-all ${
                            activeTab === 'call' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          Call
                        </button>
                        <button
                          onClick={() => setActiveTab('ping')}
                          className={`py-2 text-[10px] font-bold rounded-lg transition-all ${
                            activeTab === 'ping' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          Alert
                        </button>
                        <button
                          onClick={() => setActiveTab('emergency')}
                          className={`py-2 text-[10px] font-bold rounded-lg transition-all ${
                            activeTab === 'emergency' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          Medical
                        </button>
                      </div>

                      {/* Tab Contents */}
                      <div className="flex-1 flex flex-col min-h-[220px]">
                        
                        {/* Tab Call */}
                        {activeTab === 'call' && (
                          <div className="flex-1 flex flex-col items-center justify-center text-center p-4 bg-zinc-900/20 border border-white/5 rounded-2xl gap-4">
                            <div className="p-3 bg-brand-blue/10 rounded-full border border-brand-blue/20 text-brand-blue-glow">
                              <Phone className={`w-5 h-5 ${isCalling ? 'animate-bounce' : ''}`} />
                            </div>
                            <div className="flex flex-col gap-1">
                              <h5 className="text-xs font-bold text-white">Anonymized Calling Gate</h5>
                              <p className="text-[9px] text-zinc-500 leading-normal max-w-[180px]">
                                Connect directly with the vehicle owner. Both numbers remain completely confidential.
                              </p>
                            </div>
                            <button
                              onClick={handleCall}
                              disabled={isCalling}
                              className="w-full py-2.5 bg-brand-blue hover:bg-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-lg shadow-brand-blue/15 transition-all flex items-center justify-center gap-1.5"
                            >
                              <span>{isCalling ? 'Calling...' : t('portalCall')}</span>
                            </button>
                          </div>
                        )}

                        {/* Tab Alert */}
                        {activeTab === 'ping' && (
                          <form onSubmit={handleSendPing} className="flex-1 flex flex-col gap-3 p-4 bg-zinc-900/20 border border-white/5 rounded-2xl">
                            <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                              <MessageSquare className="w-3.5 h-3.5 text-brand-purple" />
                              <span>Instant Alert Notification</span>
                            </h5>
                            
                            <textarea
                              placeholder="e.g. 'Hey, your window is open' or 'Please move your vehicle from lane 3...'"
                              value={pingMessage}
                              onChange={(e) => setPingMessage(e.target.value)}
                              rows={3}
                              className="bg-zinc-950 border border-white/5 rounded-xl py-2 px-3 text-[11px] text-white placeholder-slate-600 focus:outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/50 transition-all resize-none"
                              required
                            />

                            <button
                              type="submit"
                              className="py-2.5 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-bold text-white rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                            >
                              <span>Send Alert</span>
                              <Send className="w-3 h-3" />
                            </button>
                          </form>
                        )}

                        {/* Tab Medical */}
                        {activeTab === 'emergency' && (
                          <div className="flex-1 flex flex-col gap-3 p-4 bg-zinc-900/20 border border-white/5 rounded-2xl">
                            <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                              <Heart className="w-3.5 h-3.5 text-brand-danger fill-brand-danger" />
                              <span>{t('portalEmergency')}</span>
                            </h5>
                            
                            <div className="grid grid-cols-2 gap-2 text-[10px]">
                              <div className="bg-zinc-950 p-2.5 rounded-xl border border-white/5 flex flex-col gap-0.5">
                                <span className="text-[8px] text-zinc-500 uppercase font-bold">{t('portalBlood')}</span>
                                <span className="font-extrabold text-brand-danger text-sm">O+ (Positive)</span>
                              </div>
                              <div className="bg-zinc-950 p-2.5 rounded-xl border border-white/5 flex flex-col gap-0.5">
                                <span className="text-[8px] text-zinc-500 uppercase font-bold">Allergies</span>
                                <span className="font-bold text-zinc-300">None Reported</span>
                              </div>
                              <div className="col-span-2 bg-zinc-950 p-2.5 rounded-xl border border-white/5 flex flex-col gap-0.5">
                                <span className="text-[8px] text-zinc-500 uppercase font-bold">{t('portalInsurance')}</span>
                                <span className="font-bold text-zinc-300">Brother: +91 98*** **422</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1.5 p-2 bg-brand-danger/5 border border-brand-danger/10 rounded-xl text-[8px] text-brand-danger">
                              <AlertOctagon className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>Emergency data is only visible on active scans.</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Confidentiality Privacy note */}
                      <p className="text-[9px] text-zinc-600 text-center leading-normal mt-2">
                        {t('portalPrivacyText')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
