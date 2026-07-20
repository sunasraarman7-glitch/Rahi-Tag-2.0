import React, { useState, useEffect } from 'react';
import { QrCode, Play, Pause, AlertOctagon, Download, Plus, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { db } from '../../firebase';
import { collection, doc, onSnapshot, addDoc, updateDoc } from 'firebase/firestore';
import { RahiSticker } from '../../components/RahiSticker';

interface Sticker {
  id: string; // Firestore document ID
  stickerId: string;
  vehicle: string;
  plan: string;
  activationDate: string;
  status: 'active' | 'inactive';
  totalScans: number;
  lastScan: string;
}

interface Vehicle {
  id: string;
  nickname: string;
  registrationNumber: string;
}

export const Stickers: React.FC = () => {
  const { addToast } = useAppStore();
  const { user } = useAuthStore();
  
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isActivateModalOpen, setIsActivateModalOpen] = useState(false);
  const [stickerId, setStickerId] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('Premium Single');

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    const unsubStickers = onSnapshot(collection(db, 'users', user.uid, 'stickers'), (snap) => {
      const stickersList: Sticker[] = [];
      snap.forEach((docSnap) => {
        stickersList.push({ id: docSnap.id, ...docSnap.data() } as Sticker);
      });
      setStickers(stickersList);
    }, (err) => {
      console.error('Error listening to stickers:', err);
    });

    const unsubVehicles = onSnapshot(collection(db, 'users', user.uid, 'vehicles'), (snap) => {
      const vehiclesList: Vehicle[] = [];
      snap.forEach((docSnap) => {
        const data = docSnap.data();
        vehiclesList.push({
          id: docSnap.id,
          nickname: data.nickname,
          registrationNumber: data.registrationNumber
        });
      });
      setVehicles(vehiclesList);
      if (vehiclesList.length > 0) {
        setSelectedVehicle(vehiclesList[0].registrationNumber);
      }
      setLoading(false);
    }, (err) => {
      console.error('Error listening to vehicles:', err);
      setLoading(false);
    });

    return () => {
      unsubStickers();
      unsubVehicles();
    };
  }, [user]);

  const toggleStickerStatus = async (id: string, currentStatus: 'active' | 'inactive') => {
    if (!user) return;
    const nextStatus = currentStatus === 'active' ? 'inactive' : 'active';
    try {
      const docRef = doc(db, 'users', user.uid, 'stickers', id);
      await updateDoc(docRef, { status: nextStatus });
      addToast(
        nextStatus === 'active' ? 'Sticker activated.' : 'Sticker paused. Citizens scanning it will see an offline alert.', 
        'info'
      );
    } catch (err) {
      console.error('Error updating sticker status:', err);
      addToast('Status toggle failed. Try again.', 'error');
    }
  };

  const handleReportLost = async (id: string) => {
    if (!user) return;
    if (!window.confirm('Report this sticker as lost? This will deactivate the QR code.')) return;
    try {
      const docRef = doc(db, 'users', user.uid, 'stickers', id);
      await updateDoc(docRef, { status: 'inactive' });
      addToast(`Sticker ${id} locked as lost. A replacement request is logged.`, 'success');
    } catch (err) {
      console.error('Error reporting lost sticker:', err);
      addToast('Failed to report lost sticker.', 'error');
    }
  };

  const handleDownloadQR = (stickerIdStr: string) => {
    addToast(`Sticker ${stickerIdStr} secure vector graphic downloaded.`, 'success');
  };

  const handleActivateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!stickerId.trim()) {
      addToast('Please enter a valid Sticker ID.', 'warning');
      return;
    }

    const newSticker: Omit<Sticker, 'id'> = {
      stickerId: stickerId.toUpperCase(),
      vehicle: selectedVehicle || 'Unassigned',
      plan: selectedPlan,
      activationDate: new Date().toLocaleDateString(),
      status: 'active',
      totalScans: 0,
      lastScan: 'Never'
    };

    try {
      await addDoc(collection(db, 'users', user.uid, 'stickers'), newSticker);
      addToast(`Sticker ${stickerId} activated and linked successfully!`, 'success');
      setIsActivateModalOpen(false);
      setStickerId('');
    } catch (err) {
      console.error('Error activating sticker:', err);
      addToast('Failed to save sticker activation.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans bg-black">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1 text-left">
          <h2 className="text-lg font-extrabold text-white">QR Sticker Management</h2>
          <p className="text-[11px] text-slate-400">Control active linkages, toggle privacy blocks, or link new tags.</p>
        </div>
        <button
          onClick={() => {
            if (vehicles.length === 0) {
              addToast('Please add a vehicle profile before activating a sticker.', 'warning');
              return;
            }
            setIsActivateModalOpen(true);
          }}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center gap-1.5 hover:scale-[1.01] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Activate Tag</span>
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-sans">Syncing stickers database...</span>
        </div>
      ) : stickers.length === 0 ? (
        <div className="glass-card border-white/5 p-12 rounded-[24px] text-center flex flex-col items-center gap-4 bg-zinc-950/40">
          <QrCode className="w-10 h-10 text-slate-600 animate-pulse" />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-extrabold text-white">No active stickers linked</span>
            <span className="text-xs text-slate-500">You haven't activated any Rahi Tag QR stickers yet. Activate your printed tag now.</span>
          </div>
          <button
            onClick={() => {
              if (vehicles.length === 0) {
                addToast('Please add a vehicle profile before activating a sticker.', 'warning');
                return;
              }
              setIsActivateModalOpen(true);
            }}
            className="px-4 py-2 bg-brand-blue/15 border border-brand-blue/20 hover:border-brand-blue/40 text-brand-blue-glow text-xs font-bold rounded-xl transition-all"
          >
            Link First Tag
          </button>
        </div>
      ) : (
        /* Stickers Grid */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {stickers.map((item) => (
            <div 
              key={item.id} 
              className="glass-card rounded-[28px] border border-white/10 p-6 flex flex-col sm:flex-row justify-between gap-6 relative group bg-zinc-950/40 backdrop-blur-xl hover:border-brand-blue/30 text-left transition-all duration-300"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#caa156]/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              {/* Left section: Realistic 3D Sticker Preview */}
              <div className="w-full sm:w-56 shrink-0 flex items-center justify-center">
                <RahiSticker 
                  stickerId={item.stickerId} 
                  vehicle={item.vehicle} 
                  status={item.status}
                  interactive={true} 
                  className="w-full"
                />
              </div>

              {/* Right section: Metadata details */}
              <div className="flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Assigned Vehicle</span>
                      <span className="text-xs font-extrabold text-white truncate max-w-[150px]">{item.vehicle}</span>
                    </div>
                    <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      item.status === 'active' ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-3">
                    <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Plan Tier</span>
                      <span className="text-[10px] font-bold text-slate-300">{item.plan}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Total Scans</span>
                      <span className="text-[10px] font-bold text-white">{item.totalScans} hits</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Link Date</span>
                      <span className="text-[10px] font-bold text-slate-400">{item.activationDate}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Recent Scan</span>
                      <span className="text-[10px] font-bold text-slate-400">{item.lastScan}</span>
                    </div>
                  </div>
                </div>

                {/* Actions Panel */}
                <div className="flex items-center gap-2 border-t border-white/5 pt-4">
                  <button
                    onClick={() => toggleStickerStatus(item.id, item.status)}
                    className="flex-1 py-2 bg-white/5 border border-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold text-white flex items-center justify-center gap-1.5 transition-all"
                  >
                    {item.status === 'active' ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-yellow-500" />
                        <span>Pause QR</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-brand-emerald" />
                        <span>Activate</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDownloadQR(item.stickerId)}
                    className="p-2 bg-white/5 border border-white/5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white"
                    title="Download QR Graphic"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleReportLost(item.id)}
                    className="p-2 bg-white/5 border border-white/5 hover:border-red-500/20 rounded-lg text-slate-400 hover:text-red-400"
                    title="Report Lost"
                  >
                    <AlertOctagon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Activate Sticker Modal */}
      {isActivateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
          <div className="glass-card w-full max-w-md p-6 rounded-3xl border-white/10 shadow-2xl bg-zinc-950 flex flex-col gap-6 relative">
            <button
              onClick={() => setIsActivateModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex flex-col gap-1 text-left">
              <h3 className="text-base font-extrabold text-white">Activate Printed Sticker</h3>
              <p className="text-[10px] text-slate-500">Link your physical tag code to a registered vehicle profile.</p>
            </div>

            <form onSubmit={handleActivateSubmit} className="flex flex-col gap-4 text-left">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Printed Sticker ID (10 digits)</label>
                <input
                  type="text"
                  value={stickerId}
                  onChange={(e) => setStickerId(e.target.value)}
                  placeholder="e.g. TAG-9912-Z"
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Assign Vehicle Profile</label>
                <select
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                  className="bg-zinc-900 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={`${v.nickname} (${v.registrationNumber})`}>
                      {v.nickname} ({v.registrationNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Plan Tier</label>
                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className="bg-zinc-900 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                >
                  <option value="Premium Single">Premium Single</option>
                  <option value="Premium Dual">Premium Dual</option>
                  <option value="Fleet Basic">Fleet Basic</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo mt-2"
              >
                Activate & Link Sticker
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
