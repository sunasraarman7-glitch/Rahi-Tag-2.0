import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QrCode, AlertOctagon, Heart, Phone, Send, CheckCircle, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { collection, query, where, getDocs, collectionGroup, addDoc } from 'firebase/firestore';
import { useAppStore } from '../store/useAppStore';

interface StickerData {
  stickerId: string;
  vehicle: string;
  status: 'active' | 'inactive';
}

interface OwnerDetails {
  uid: string;
  bloodGroup?: string;
  relativeMobile?: string;
}

export const ScanPortal: React.FC = () => {
  const { stickerId } = useParams<{ stickerId: string }>();
  const { addToast } = useAppStore();

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [sticker, setSticker] = useState<StickerData | null>(null);
  const [owner, setOwner] = useState<OwnerDetails | null>(null);

  // Form states
  const [alertType, setAlertType] = useState<'blocked' | 'lights' | 'window' | 'sos' | 'other'>('blocked');
  const [customMessage, setCustomMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Geolocation states
  const [shareLocation, setShareLocation] = useState(false);
  const [locationCoords, setLocationCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [fetchingLocation, setFetchingLocation] = useState(false);

  useEffect(() => {
    const fetchStickerOwner = async () => {
      if (!stickerId) return;
      setLoading(true);
      try {
        const stickersQuery = query(
          collectionGroup(db, 'stickers'),
          where('stickerId', '==', stickerId.toUpperCase())
        );
        const snap = await getDocs(stickersQuery);

        if (snap.empty) {
          setNotFound(true);
          setLoading(false);
          return;
        }

        const stickerDoc = snap.docs[0];
        const stickerData = stickerDoc.data() as StickerData;
        setSticker(stickerData);

        const ownerUid = stickerDoc.ref.parent.parent?.id;

        if (ownerUid) {
          const usersSnap = await getDocs(query(collection(db, 'users')));
          const userDocData = usersSnap.docs.find(d => d.id === ownerUid)?.data();

          setOwner({
            uid: ownerUid,
            bloodGroup: userDocData?.bloodGroup || 'Not Provided',
            relativeMobile: userDocData?.relativeMobile || ''
          });
        }
      } catch (err) {
        console.error('Error lookup scan portal:', err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchStickerOwner();
  }, [stickerId]);

  const handleLocationToggle = () => {
    if (!shareLocation) {
      setFetchingLocation(true);
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setLocationCoords({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
            setShareLocation(true);
            setFetchingLocation(false);
            addToast('GPS coordinates captured successfully!', 'success');
          },
          (error) => {
            console.error('Error fetching geolocation:', error);
            setFetchingLocation(false);
            addToast('Could not access location. Please enable GPS permissions.', 'error');
          },
          { enableHighAccuracy: true, timeout: 8000 }
        );
      } else {
        setFetchingLocation(false);
        addToast('Geolocation is not supported by this browser.', 'error');
      }
    } else {
      setShareLocation(false);
      setLocationCoords(null);
    }
  };

  const getAlertMessage = () => {
    const plate = sticker ? sticker.vehicle : 'registered vehicle';
    switch (alertType) {
      case 'blocked':
        return `Excuse me, your vehicle ${plate} is blocking access. Please relocate it at your earliest convenience.`;
      case 'lights':
        return `Notice: Your vehicle ${plate} lights appear to be left switched on. Please turn them off to avoid battery drain.`;
      case 'window':
        return `Notice: One of the windows of your vehicle ${plate} is left open. Please secure it.`;
      case 'sos':
        return `CRITICAL: Your vehicle ${plate} QR tag has been scanned under an SOS emergency alert by a citizen.`;
      default:
        return `A citizen has initiated a security alert for your vehicle ${plate}.`;
    }
  };

  const handleSendAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sticker || !owner) return;
    setSubmitting(true);

    let title = 'Vehicle Alert';
    switch (alertType) {
      case 'blocked':
        title = 'Driveway Blocked 🚗';
        break;
      case 'lights':
        title = 'Lights Left On 💡';
        break;
      case 'window':
        title = 'Window Open 🚪';
        break;
      case 'sos':
        title = '🚨 SOS EMERGENCY';
        break;
      case 'other':
        title = 'Security Alert ⚠️';
        break;
    }

    const defaultMsg = getAlertMessage();

    try {
      const alertData: any = {
        stickerId: sticker.stickerId,
        vehicle: sticker.vehicle,
        title,
        message: customMessage.trim() || defaultMsg,
        type: alertType,
        read: false,
        timestamp: new Date().toISOString()
      };

      if (shareLocation && locationCoords) {
        alertData.latitude = locationCoords.lat;
        alertData.longitude = locationCoords.lng;
        alertData.mapsUrl = `https://www.google.com/maps?q=${locationCoords.lat},${locationCoords.lng}`;
      }

      await addDoc(collection(db, `users/${owner.uid}/alerts`), alertData);

      if (alertType === 'sos' && owner.relativeMobile) {
        addToast(`Emergency contacts notified! Calling ${owner.relativeMobile} privately...`, 'success');
      }

      setSubmitted(true);
      addToast('Alert dispatched securely to owner.', 'success');
    } catch (err) {
      console.error('Error sending alert:', err);
      addToast('Failed to dispatch alert. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const launchWhatsAppTemplate = () => {
    const defaultMsg = customMessage.trim() || getAlertMessage();
    let locationSuffix = '';
    if (shareLocation && locationCoords) {
      locationSuffix = `\n📍 Location: https://www.google.com/maps?q=${locationCoords.lat},${locationCoords.lng}`;
    }
    const formattedText = encodeURIComponent(`${defaultMsg}${locationSuffix}\n\nSent anonymously via Rahi Tag.`);
    window.open(`https://wa.me/?text=${formattedText}`, '_blank');
  };

  const maskVehicleNumber = (vehicleStr: string) => {
    const parts = vehicleStr.split('(');
    if (parts.length < 2) return vehicleStr;
    const plate = parts[1].replace(')', '');
    if (plate.length < 5) return vehicleStr;
    const maskedPlate = plate.substring(0, plate.length - 4) + '****';
    return `${parts[0]} (${maskedPlate})`;
  };

  return (
    <div className="min-h-screen bg-black flex flex-col justify-center items-center p-6 relative overflow-hidden font-sans text-slate-200">
      {/* Background gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/5 rounded-full blur-[125px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-brand-gold/5 rounded-full blur-[125px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card rounded-[32px] border border-white/10 p-6 bg-zinc-950/60 backdrop-blur-xl relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-blue/30 to-transparent" />

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Scanning QR Security Code...</span>
          </div>
        ) : notFound ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <AlertOctagon className="w-12 h-12 text-red-500 animate-pulse" />
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-extrabold text-white">Sticker Not Found</h2>
              <p className="text-xs text-slate-400">The scanned Rahi Tag security code is either invalid or inactive.</p>
            </div>
            <Link 
              to="/" 
              className="mt-2 px-5 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-xl border border-white/10 transition-colors"
            >
              Go to Homepage
            </Link>
          </div>
        ) : submitted ? (
          /* Submission success state */
          <div className="flex flex-col items-center gap-5 py-8 text-center">
            <div className="w-14 h-14 rounded-full bg-brand-emerald/15 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald animate-bounce">
              <CheckCircle className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="text-lg font-extrabold text-white">Alert Sent Successfully!</h2>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                Your message has been securely sent to the owner. They will receive an anonymous push alert. Thank you for being a responsible citizen!
              </p>
            </div>
            
            <div className="flex flex-col gap-2.5 w-full mt-3">
              <button 
                onClick={launchWhatsAppTemplate}
                className="w-full py-2.5 bg-[#25d366]/15 hover:bg-[#25d366]/25 border border-[#25d366]/30 text-[#25d366] text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <span>WhatsApp Owner Directly</span>
              </button>
              <Link 
                to="/" 
                className="w-full py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white text-xs font-bold rounded-xl shadow-indigo text-center"
              >
                Order Rahi Tag
              </Link>
            </div>
          </div>
        ) : (
          /* Form interface */
          <div className="flex flex-col gap-6">
            {/* Owner/Vehicle Branding header */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-[#e5c158]" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">{stickerId?.toUpperCase()}</span>
              </div>
              <span className="text-[8px] font-bold text-brand-emerald bg-brand-emerald/15 px-2 py-0.5 rounded-full uppercase tracking-wider border border-brand-emerald/20">
                Secure Link Active
              </span>
            </div>

            <div className="flex flex-col gap-1 text-left">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Scanned Vehicle</span>
              <h3 className="text-base font-extrabold text-white">
                {sticker ? maskVehicleNumber(sticker.vehicle) : 'Registered Vehicle'}
              </h3>
              <p className="text-[10px] text-slate-400">Your connection is fully anonymous. The owner will not see your phone number.</p>
            </div>

            <form onSubmit={handleSendAlert} className="flex flex-col gap-4 text-left">
              {/* Alert Category Selection */}
              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Select Alert Type</label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => { setAlertType('blocked'); setCustomMessage(''); }}
                    className={`py-3 px-4 rounded-xl border text-[10px] font-bold uppercase tracking-wider text-center transition-all ${
                      alertType === 'blocked' 
                        ? 'border-[#caa156]/40 bg-[#caa156]/10 text-[#e5c158]' 
                        : 'border-white/10 bg-zinc-900/40 text-slate-400 hover:text-white backdrop-blur-xl'
                    }`}
                  >
                    🚗 Vehicle Blocked
                  </button>

                  <button
                    type="button"
                    onClick={() => { setAlertType('lights'); setCustomMessage(''); }}
                    className={`py-3 px-4 rounded-xl border text-[10px] font-bold uppercase tracking-wider text-center transition-all ${
                      alertType === 'lights' 
                        ? 'border-[#caa156]/40 bg-[#caa156]/10 text-[#e5c158]' 
                        : 'border-white/10 bg-zinc-900/40 text-slate-400 hover:text-white backdrop-blur-xl'
                    }`}
                  >
                    💡 Lights Left On
                  </button>

                  <button
                    type="button"
                    onClick={() => { setAlertType('window'); setCustomMessage(''); }}
                    className={`py-3 px-4 rounded-xl border text-[10px] font-bold uppercase tracking-wider text-center transition-all ${
                      alertType === 'window' 
                        ? 'border-[#caa156]/40 bg-[#caa156]/10 text-[#e5c158]' 
                        : 'border-white/10 bg-zinc-900/40 text-slate-400 hover:text-white backdrop-blur-xl'
                    }`}
                  >
                    🚪 Window Open
                  </button>

                  <button
                    type="button"
                    onClick={() => { setAlertType('sos'); setCustomMessage(''); }}
                    className={`py-3 px-4 rounded-xl border text-[10px] font-bold uppercase tracking-wider text-center transition-all ${
                      alertType === 'sos' 
                        ? 'border-red-500/40 bg-red-500/10 text-red-400 font-extrabold' 
                        : 'border-white/10 bg-zinc-900/40 text-slate-400 hover:text-white backdrop-blur-xl'
                    }`}
                  >
                    🆘 SOS Emergency
                  </button>
                </div>
              </div>

              {/* SOS Special Panel details */}
              {alertType === 'sos' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="p-4 rounded-2xl bg-red-500/5 border border-red-500/15 flex flex-col gap-3.5"
                >
                  <div className="flex items-center gap-2 text-red-400">
                    <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Emergency Medical Profile</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-3">
                    <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Blood Group</span>
                      <span className="text-xs font-extrabold text-white mt-0.5">{owner?.bloodGroup}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Emergency Contact</span>
                      {owner?.relativeMobile ? (
                        <a 
                          href={`tel:${owner.relativeMobile}`}
                          className="text-xs font-extrabold text-[#e5c158] hover:underline flex items-center gap-1 mt-0.5"
                        >
                          <Phone className="w-3 h-3" />
                          <span>Call Relative</span>
                        </a>
                      ) : (
                        <span className="text-[10px] text-slate-400 mt-0.5">Not Shared</span>
                      )}
                    </div>
                  </div>
                  <p className="text-[9px] text-red-400 leading-relaxed font-sans font-medium">
                    Please use SOS for medical or severe vehicle accident situations only. Dispatching an SOS will notify all registered relative contacts.
                  </p>
                </motion.div>
              )}

              {/* Location Grabber Panel */}
              <div 
                onClick={handleLocationToggle}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                  shareLocation 
                    ? 'border-brand-blue bg-brand-blue/10 text-white' 
                    : 'border-white/10 bg-zinc-900/40 text-slate-400 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg border ${
                    shareLocation ? 'bg-brand-blue border-brand-blue text-white' : 'bg-zinc-950 border-white/10 text-slate-500'
                  }`}>
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-extrabold text-white">Attach GPS Location</span>
                    <span className="text-[8.5px] text-slate-500 font-medium">Allows owner to see where the vehicle is located</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {fetchingLocation && <div className="w-3 h-3 border border-brand-blue border-t-transparent rounded-full animate-spin" />}
                  <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                    shareLocation ? 'border-[#caa156] bg-[#caa156]' : 'border-slate-700 bg-transparent'
                  }`}>
                    {shareLocation && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                  </div>
                </div>
              </div>

              {/* Message inputs */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Custom Message (Optional)</label>
                <textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder={
                    alertType === 'blocked' ? 'e.g. Relocate from house no 4 driveway...' :
                    alertType === 'lights' ? 'e.g. Fog lights left on...' :
                    alertType === 'window' ? 'e.g. Left rear window fully open...' :
                    'Detail alert context...'
                  }
                  rows={3}
                  className="bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#caa156]/50 resize-none font-sans"
                />
              </div>

              {/* Submit alert button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo mt-2 flex items-center justify-center gap-1.5 hover:scale-[1.01] transition-transform disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Dispatching Alert...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4.5 h-4.5" />
                    <span>Send Alert Anonymously</span>
                  </>
                )}
              </button>

            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};
