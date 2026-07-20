import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, User, MapPin, Heart, HelpCircle, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { db } from '../../firebase';
import { doc, setDoc } from 'firebase/firestore';
import confetti from 'canvas-confetti';

export const Onboarding: React.FC = () => {
  const { addToast } = useAppStore();
  const { user, setOnboardedStatus } = useAuthStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);

  // Form State Values
  const [mobile, setMobile] = useState('');
  const [altMobile, setAltMobile] = useState('');
  
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [landmark, setLandmark] = useState('');
  const [cityName, setCityName] = useState('');
  const [stateName, setStateName] = useState('Delhi');
  const [pincode, setPincode] = useState('');
  const country = 'India';

  const [bloodGroup, setBloodGroup] = useState('O+');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [relationship, setRelationship] = useState('');

  const [source, setSource] = useState('Instagram');
  const [customSource, setCustomSource] = useState('');
  const [preferredLang, setPreferredLang] = useState('en');
  const [notifWhatsApp, setNotifWhatsApp] = useState(true);
  const [notifSMS] = useState(true);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const stepsList = [
    { label: 'Personal', icon: <User className="w-4 h-4" /> },
    { label: 'Address', icon: <MapPin className="w-4 h-4" /> },
    { label: 'Emergency', icon: <Heart className="w-4 h-4" /> },
    { label: 'Preferences', icon: <HelpCircle className="w-4 h-4" /> }
  ];

  const handleNext = () => {
    // Validations per step
    if (step === 0) {
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        addToast('Please enter a valid 10-digit mobile number.', 'warning');
        return;
      }
      if (altMobile && !/^[6-9]\d{9}$/.test(altMobile)) {
        addToast('Please enter a valid 10-digit alternate mobile number.', 'warning');
        return;
      }
    } else if (step === 1) {
      if (!addressLine1.trim()) {
        addToast('Please enter Address Line 1.', 'warning');
        return;
      }
      if (!cityName.trim()) {
        addToast('Please enter your city.', 'warning');
        return;
      }
      if (!/^\d{6}$/.test(pincode)) {
        addToast('Please enter a valid 6-digit PIN code.', 'warning');
        return;
      }
    } else if (step === 2) {
      if (!emergencyName.trim()) {
        addToast('Please enter emergency contact name.', 'warning');
        return;
      }
      if (!/^[6-9]\d{9}$/.test(emergencyPhone)) {
        addToast('Please enter a valid 10-digit emergency contact phone.', 'warning');
        return;
      }
      if (!relationship.trim()) {
        addToast('Please specify the relationship.', 'warning');
        return;
      }
    }
    setStep(prev => Math.min(3, prev + 1));
  };

  const handleBack = () => {
    setStep(prev => Math.max(0, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!acceptTerms) {
      addToast('Please accept the Terms & Conditions and Privacy Policy to proceed.', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const finalSource = source === 'Other' ? customSource.trim() : source;
      const fullAddress = `${addressLine1}, ${addressLine2 ? addressLine2 + ', ' : ''}${landmark ? 'Near ' + landmark + ', ' : ''}${cityName}, ${stateName} - ${pincode}, ${country}`;
      
      const profileData = {
        fullName: user.displayName || '',
        email: user.email || '',
        photoURL: user.photoURL || '',
        mobile,
        altMobile,
        address: fullAddress,
        addressDetails: {
          line1: addressLine1,
          line2: addressLine2,
          landmark,
          city: cityName,
          state: stateName,
          pincode,
          country
        },
        bloodGroup,
        emergencyName,
        emergencyPhone,
        relationship,
        referralSource: finalSource,
        preferredLanguage: preferredLang,
        notificationPreferences: {
          whatsapp: notifWhatsApp,
          sms: notifSMS
        },
        isOnboarded: true,
        onboardedAt: new Date().toISOString()
      };

      // Save user details to Firestore
      await setDoc(doc(db, 'users', user.uid), profileData, { merge: true });
      
      setOnboardedStatus(true, profileData);
      setSuccess(true);
      
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      addToast('Security profile setup successfully!', 'success');
      
      setTimeout(() => {
        navigate('/portal/dashboard', { replace: true });
      }, 2500);

    } catch (err) {
      console.error('Error saving onboarding data:', err);
      addToast('Onboarding failed. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const progressPercent = ((step + 1) / stepsList.length) * 100;

  return (
    <div className="min-h-screen bg-black flex flex-col justify-center items-center p-6 relative overflow-hidden font-sans text-slate-200">
      {/* Aurora glow indicators */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-brand-gold/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Main glass box wrapper */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl glass-card rounded-[32px] border-white/5 p-6 md:p-8 bg-zinc-950/60 backdrop-blur-xl relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#caa156]/30 to-transparent" />

        {success ? (
          /* Completion message */
          <div className="flex flex-col justify-center items-center text-center gap-6 py-12">
            <div className="w-16 h-16 rounded-full bg-brand-emerald/15 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald animate-bounce">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-extrabold text-white">Security Profile Link Active!</h2>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Your credentials and emergency sync configs have been deployed. Routing to your personal dashboard...
              </p>
            </div>
          </div>
        ) : (
          /* Onboarding Form Steps */
          <div className="flex flex-col gap-6">
            
            {/* Header branding */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-gold p-[1px] flex items-center justify-center text-white text-xs font-black">
                  R
                </div>
                <span className="text-sm font-extrabold text-white tracking-wider">RAHI SYSTEM</span>
              </div>
              <span className="text-[10px] text-zinc-500 font-mono font-bold">Step {step + 1} of 4</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-brand-blue to-brand-gold"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Steps Icons list */}
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              {stepsList.map((s, idx) => {
                const isCompleted = idx < step;
                const isCurrent = idx === step;
                return (
                  <div key={idx} className="flex items-center gap-1.5">
                    <div 
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-colors ${
                        isCompleted ? 'bg-brand-emerald/15 border-brand-emerald/30 text-brand-emerald' :
                        isCurrent ? 'border-[#caa156] bg-[#caa156]/15 text-[#e5c158]' :
                        'border-white/5 bg-white/5 text-zinc-500'
                      }`}
                    >
                      {isCompleted ? <Check className="w-3.5 h-3.5" /> : s.icon}
                    </div>
                    <span className={`text-[10px] font-extrabold uppercase tracking-wide hidden sm:inline ${isCurrent ? 'text-white' : 'text-zinc-500'}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Steps Content Form Panels */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="step0"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex flex-col gap-1">
                      <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">Personal Coordinates</h2>
                      <p className="text-[10px] text-zinc-400">Review your Google details and link your primary mobile contacts.</p>
                    </div>

                    <div className="flex items-center gap-4 bg-white/2 border border-white/5 p-4 rounded-2xl">
                      {user?.photoURL ? (
                        <img src={user.photoURL} alt="Google account" className="w-12 h-12 rounded-full border border-brand-blue/30" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center font-black text-white text-sm">US</div>
                      )}
                      <div>
                        <p className="text-xs font-bold text-white leading-tight">{user?.displayName}</p>
                        <p className="text-[10px] text-zinc-500 mt-1">{user?.email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Mobile Number (Required)</label>
                        <input
                          type="text"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="e.g. 9876543210"
                          maxLength={10}
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                          required
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Alternate Mobile (Optional)</label>
                        <input
                          type="text"
                          value={altMobile}
                          onChange={(e) => setAltMobile(e.target.value)}
                          placeholder="e.g. 9012345678"
                          maxLength={10}
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex flex-col gap-1">
                      <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">Shipping Coordinates</h2>
                      <p className="text-[10px] text-zinc-400">Where should we deliver your reflective Rahi security tags?</p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Address Line 1 (Building, Flat, Street)</label>
                      <input
                        type="text"
                        value={addressLine1}
                        onChange={(e) => setAddressLine1(e.target.value)}
                        placeholder="e.g. Flat B-402, Shanti Heights"
                        className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Address Line 2 (Area, Locality)</label>
                        <input
                          type="text"
                          value={addressLine2}
                          onChange={(e) => setAddressLine2(e.target.value)}
                          placeholder="e.g. MG Road, Sector 4"
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Landmark</label>
                        <input
                          type="text"
                          value={landmark}
                          onChange={(e) => setLandmark(e.target.value)}
                          placeholder="e.g. Opposite City Hospital"
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">City</label>
                        <input
                          type="text"
                          value={cityName}
                          onChange={(e) => setCityName(e.target.value)}
                          placeholder="e.g. Mumbai"
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                          required
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">State</label>
                        <select
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          className="bg-zinc-900 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50 h-[46px]"
                        >
                          <option value="Delhi">Delhi</option>
                          <option value="Maharashtra">Maharashtra</option>
                          <option value="Karnataka">Karnataka</option>
                          <option value="Gujarat">Gujarat</option>
                          <option value="Uttar Pradesh">Uttar Pradesh</option>
                          <option value="Haryana">Haryana</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">PIN Code</label>
                        <input
                          type="text"
                          value={pincode}
                          onChange={(e) => setPincode(e.target.value)}
                          placeholder="e.g. 400001"
                          maxLength={6}
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex flex-col gap-1">
                      <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">Emergency SOS Profiling</h2>
                      <p className="text-[10px] text-zinc-400">This data is synchronized securely with first responders on a scanner SOS trigger.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Blood Group</label>
                        <select
                          value={bloodGroup}
                          onChange={(e) => setBloodGroup(e.target.value)}
                          className="bg-zinc-900 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50 h-[46px]"
                        >
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Emergency Contact Name</label>
                        <input
                          type="text"
                          value={emergencyName}
                          onChange={(e) => setEmergencyName(e.target.value)}
                          placeholder="e.g. S. K. Verma"
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Contact Number</label>
                        <input
                          type="text"
                          value={emergencyPhone}
                          onChange={(e) => setEmergencyPhone(e.target.value)}
                          placeholder="Contact phone"
                          maxLength={10}
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                          required
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Relationship</label>
                        <input
                          type="text"
                          value={relationship}
                          onChange={(e) => setRelationship(e.target.value)}
                          placeholder="e.g. Spouse, Father"
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex flex-col gap-1">
                      <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">Preferences & Acceptance</h2>
                      <p className="text-[10px] text-zinc-400">Almost there! Finalize your notification modes and terms.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">How did you hear about us?</label>
                        <select
                          value={source}
                          onChange={(e) => setSource(e.target.value)}
                          className="bg-zinc-900 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50 h-[46px]"
                        >
                          <option value="Instagram">Instagram</option>
                          <option value="Facebook">Facebook</option>
                          <option value="Google">Google</option>
                          <option value="YouTube">YouTube</option>
                          <option value="Friend">Friend</option>
                          <option value="Dealer">Dealer</option>
                          <option value="Advertisement">Advertisement</option>
                          <option value="Event">Event</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Preferred Language</label>
                        <select
                          value={preferredLang}
                          onChange={(e) => setPreferredLang(e.target.value)}
                          className="bg-zinc-900 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50 h-[46px]"
                        >
                          <option value="en">English</option>
                          <option value="hi">Hindi</option>
                          <option value="gu">Gujarati</option>
                        </select>
                      </div>
                    </div>

                    {source === 'Other' && (
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Please Specify</label>
                        <input
                          type="text"
                          value={customSource}
                          onChange={(e) => setCustomSource(e.target.value)}
                          placeholder="e.g. Event stall"
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                          required
                        />
                      </div>
                    )}

                    <div className="flex flex-col gap-2 bg-white/2 p-4 border border-white/5 rounded-2xl font-sans text-[11px] text-zinc-400 space-y-2">
                      <p className="font-bold text-white uppercase text-[8px] tracking-wider mb-1">Acceptance Requirements</p>
                      
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifWhatsApp}
                          onChange={(e) => setNotifWhatsApp(e.target.checked)}
                          className="accent-brand-blue cursor-pointer"
                        />
                        <span>Send me real-time notifications on WhatsApp</span>
                      </label>

                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={acceptTerms}
                          onChange={(e) => setAcceptTerms(e.target.checked)}
                          className="accent-brand-blue cursor-pointer"
                          required
                        />
                        <span className="text-white font-semibold">I accept the Terms & Conditions and Privacy Policy</span>
                      </label>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Action Buttons */}
              <div className="flex gap-4 border-t border-white/5 pt-5 mt-4">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-5 py-3 border border-white/10 hover:border-white/20 text-xs font-bold text-slate-300 rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>
                )}
                
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 py-3 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-indigo"
                  >
                    Continue
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 py-3 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-indigo disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Registering security tags profile...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Complete Setup & Enter</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};
