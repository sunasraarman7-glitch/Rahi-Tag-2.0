import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Car, QrCode, ClipboardList, ShieldCheck, Play, 
  MapPin, Bell, UserPlus, FileDown, Heart, AlertOctagon, LifeBuoy 
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useAppStore } from '../../store/useAppStore';
import { db } from '../../firebase';
import { collection, onSnapshot } from 'firebase/firestore';

interface ScanActivity {
  id: string;
  time: string;
  location: string;
  vehicle: string;
  status: string;
}

export const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { addToast } = useAppStore();
  const navigate = useNavigate();
  
  const [greeting, setGreeting] = useState('Good Morning');
  
  const [vehiclesCount, setVehiclesCount] = useState(0);
  const [stickersCount, setStickersCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [scansCount, setScansCount] = useState(0);
  const [contactsCount, setContactsCount] = useState(0);
  const [scansList, setScansList] = useState<ScanActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hrs = new Date().getHours();
    if (hrs < 12) setGreeting('Good Morning');
    else if (hrs < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    const unsubVehicles = onSnapshot(collection(db, 'users', user.uid, 'vehicles'), (snap) => {
      setVehiclesCount(snap.size);
    });

    const unsubStickers = onSnapshot(collection(db, 'users', user.uid, 'stickers'), (snap) => {
      let activeCount = 0;
      snap.forEach((doc) => {
        if (doc.data().status === 'active') activeCount++;
      });
      setStickersCount(activeCount);
    });

    const unsubOrders = onSnapshot(collection(db, 'users', user.uid, 'orders'), (snap) => {
      setOrdersCount(snap.size);
    });

    const unsubContacts = onSnapshot(collection(db, 'users', user.uid, 'contacts'), (snap) => {
      setContactsCount(snap.size);
    });

    const unsubScans = onSnapshot(collection(db, 'users', user.uid, 'scans'), (snap) => {
      setScansCount(snap.size);
      const list: ScanActivity[] = [];
      snap.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() } as ScanActivity);
      });
      setScansList(list);
      setLoading(false);
    }, (err) => {
      console.error('Error listening to scans:', err);
      setLoading(false);
    });

    return () => {
      unsubVehicles();
      unsubStickers();
      unsubOrders();
      unsubContacts();
      unsubScans();
    };
  }, [user]);

  const stats = [
    { title: 'Total Vehicles', value: vehiclesCount, icon: <Car className="w-4 h-4 text-brand-blue-glow" /> },
    { title: 'Active Stickers', value: stickersCount, icon: <QrCode className="w-4 h-4 text-brand-cyan" /> },
    { title: 'Pending Orders', value: ordersCount, icon: <ClipboardList className="w-4 h-4 text-[#e5c158]" /> },
    { title: 'Total QR Scans', value: scansCount, icon: <Play className="w-4 h-4 text-brand-emerald rotate-90" /> },
    { title: 'Emergency Contacts', value: contactsCount, icon: <Heart className="w-4 h-4 text-red-400" /> },
    { title: 'Lighthouse Alerts', value: 0, icon: <AlertOctagon className="w-4 h-4 text-yellow-500 animate-pulse" /> }
  ];

  return (
    <div className="flex flex-col gap-8 font-sans bg-black text-left">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-brand-blue/10 via-brand-gold/5 to-transparent border border-white/10 p-6 rounded-3xl relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 blur-3xl pointer-events-none animate-pulse" />
        <div className="flex flex-col gap-1.5 text-left relative z-10">
          <h2 className="text-xl md:text-2xl font-black text-white leading-none">
            {greeting}, {user?.displayName?.split(' ')[0] || 'Driver'} 👋
          </h2>
          <p className="text-xs text-slate-400">Your vehicle protection layers are fully active and monitoring scan requests.</p>
        </div>
        
        <div className="flex gap-2 relative z-10">
          <Link
            to="/portal/vehicles"
            className="px-4 py-2.5 bg-brand-blue/15 border border-brand-blue/30 hover:border-brand-blue-glow text-xs font-bold text-white rounded-xl flex items-center gap-1.5 transition-all shadow-indigo"
          >
            <Car className="w-3.5 h-3.5" />
            <span>My Vehicles</span>
          </Link>
          <button
            onClick={() => {
              if (stickersCount === 0) {
                addToast('No active stickers available to download.', 'warning');
                return;
              }
              addToast('Initiating QR sticker download...', 'info');
            }}
            className="px-4 py-2.5 bg-white/5 border border-white/10 hover:border-white/20 text-xs font-bold text-white rounded-xl flex items-center gap-1.5 transition-all"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Download Tags</span>
          </button>
        </div>
      </div>

      {/* Grid Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 md:gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card border-white/10 p-5 rounded-2xl flex flex-col justify-between h-28 relative group hover:border-[#caa156]/30 transition-all duration-300 bg-zinc-950/40 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none">
                {stat.title}
              </span>
              <div className="p-1.5 bg-white/5 border border-white/5 rounded-lg text-slate-400 group-hover:scale-105 transition-transform">
                {stat.icon}
              </div>
            </div>
            <span className="text-2xl font-extrabold text-white leading-none mt-2 select-none">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      {/* Quick Actions Panel */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest text-left">Quick Actions Operations</h3>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <Link
            to="/portal/vehicles"
            className="glass-card border-white/10 hover:border-[#caa156]/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 h-24 hover:-translate-y-0.5 transition-all bg-zinc-950/40 backdrop-blur-xl"
          >
            <div className="p-2 bg-brand-blue/5 border border-brand-blue/15 text-brand-blue-glow rounded-xl">
              <Car className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Add Vehicle</span>
          </Link>

          <Link
            to="/portal/orders"
            className="glass-card border-white/10 hover:border-[#caa156]/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 h-24 hover:-translate-y-0.5 transition-all bg-zinc-950/40 backdrop-blur-xl"
          >
            <div className="p-2 bg-[#caa156]/5 border border-[#caa156]/15 text-[#e5c158] rounded-xl">
              <ClipboardList className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">New Sticker</span>
          </Link>

          <button
            onClick={() => {
              addToast('Opening QR Sticker Download Center.', 'info');
              navigate('/portal/stickers');
            }}
            className="glass-card border-white/10 hover:border-[#caa156]/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 h-24 hover:-translate-y-0.5 transition-all bg-zinc-950/40 backdrop-blur-xl"
          >
            <div className="p-2 bg-brand-blue/5 border border-brand-blue/15 text-brand-blue-glow rounded-xl">
              <QrCode className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Download QR</span>
          </button>

          <Link
            to="/portal/profile"
            className="glass-card border-white/10 hover:border-[#caa156]/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 h-24 hover:-translate-y-0.5 transition-all bg-zinc-950/40 backdrop-blur-xl"
          >
            <div className="p-2 bg-brand-blue/5 border border-brand-blue/15 text-brand-blue-glow rounded-xl">
              <UserPlus className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Edit Profile</span>
          </Link>

          <Link
            to="/portal/support"
            className="glass-card border-white/10 hover:border-[#caa156]/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 h-24 hover:-translate-y-0.5 transition-all bg-zinc-950/40 backdrop-blur-xl"
          >
            <div className="p-2 bg-brand-blue/5 border border-brand-blue/15 text-brand-blue-glow rounded-xl">
              <LifeBuoy className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Get Support</span>
          </Link>

          <button
            onClick={() => {
              addToast('Emergency replacement form logged. Verification SMS sent.', 'success');
            }}
            className="glass-card border-white/10 hover:border-red-500/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 h-24 hover:-translate-y-0.5 transition-all bg-zinc-950/40 backdrop-blur-xl"
          >
            <div className="p-2 bg-red-500/5 border border-red-500/15 text-red-400 rounded-xl">
              <AlertOctagon className="w-4 h-4 animate-pulse" />
            </div>
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Lost Sticker</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Recent Scans & Vehicle list summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Scans */}
        <div className="lg:col-span-2 glass-card border-white/10 p-6 rounded-[24px] flex flex-col justify-between gap-5 bg-zinc-950/40 backdrop-blur-xl">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#e5c158]" />
              <h4 className="text-sm font-extrabold text-white">Recent QR Activity Logs</h4>
            </div>
            <span className="text-[9px] font-bold text-brand-emerald uppercase tracking-wider bg-brand-emerald/10 border border-brand-emerald/20 px-2.5 py-0.5 rounded-full">
              Live Monitor
            </span>
          </div>

          <div className="flex flex-col gap-4 flex-grow justify-start">
            {loading ? (
              <div className="flex justify-center items-center py-10">
                <div className="w-6 h-6 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
              </div>
            ) : scansList.length === 0 ? (
              <div className="py-12 text-center text-slate-500 flex flex-col items-center gap-3">
                <Bell className="w-8 h-8 text-slate-600" />
                <span className="text-xs">No sticker scanning activity logged yet. Scan reports appear here in real-time.</span>
              </div>
            ) : (
              scansList.map((scan) => (
                <div key={scan.id} className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 bg-zinc-900/40 border border-white/5 p-4 rounded-xl relative group backdrop-blur-md hover:border-brand-blue/20 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-brand-blue/5 border border-brand-blue/15 text-[#60a5fa] rounded-xl">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col gap-0.5 text-left">
                      <span className="text-xs font-bold text-white">{scan.location}</span>
                      <span className="text-[10px] text-slate-500">{scan.vehicle} &bull; {scan.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 bg-white/5 px-2 py-0.5 rounded">
                      {scan.id}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-brand-emerald flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{scan.status}</span>
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Vehicle list quick summary */}
        <div className="glass-card border-white/10 p-6 rounded-[24px] flex flex-col justify-between gap-5 bg-zinc-950/40 backdrop-blur-xl">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h4 className="text-sm font-extrabold text-white">Registered Vehicles</h4>
            <Link to="/portal/vehicles" className="text-[10px] font-bold text-[#e5c158] hover:underline uppercase tracking-wider">
              Manage
            </Link>
          </div>

          <div className="flex flex-col gap-4 flex-grow justify-start">
            {loading ? (
              <div className="flex justify-center items-center py-10">
                <div className="w-6 h-6 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
              </div>
            ) : vehiclesCount === 0 ? (
              <div className="py-12 text-center text-slate-500 flex flex-col items-center gap-3">
                <Car className="w-8 h-8 text-slate-600" />
                <span className="text-xs">No registered vehicles. Click "Add Vehicle" in Quick Actions.</span>
              </div>
            ) : (
              <div className="flex flex-col gap-3 text-left">
                <div className="p-3.5 bg-zinc-900/40 border border-white/5 rounded-xl flex items-center justify-between backdrop-blur-md">
                  <span className="text-xs font-bold text-white">Total Active Vehicles</span>
                  <span className="text-xs font-extrabold text-[#60a5fa]">{vehiclesCount} registered</span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
