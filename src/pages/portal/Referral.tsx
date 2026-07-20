import React, { useState, useEffect } from 'react';
import { Gift, Copy, Users } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';

interface Invite {
  id: string;
  name: string;
  date: string;
  status: string;
}

export const Referral: React.FC = () => {
  const { addToast } = useAppStore();
  const { user } = useAuthStore();
  
  const [invites, setInvites] = useState<Invite[]>([]);
  const [loading, setLoading] = useState(true);
  
  const referralCode = `RAHI-${user?.displayName?.split(' ')[0]?.toUpperCase() || 'USER'}${Math.floor(10 + Math.random() * 90)}`;
  const referralLink = `https://rahitag.com/ref?code=${referralCode}`;

  useEffect(() => {
    const fetchInvites = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const colRef = collection(db, 'users', user.uid, 'invites');
        const snap = await getDocs(colRef);
        const list: Invite[] = [];
        snap.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as Invite);
        });
        setInvites(list);
      } catch (err) {
        console.error('Error fetching invites:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchInvites();
  }, [user]);

  const stats = [
    { title: 'Total Invites', value: invites.length, desc: 'Contacts joined' },
    { title: 'Stickers Ordered', value: invites.filter(i => i.status === 'ordered').length, desc: 'Completed checks' },
    { title: 'Earned Rewards', value: `₹${invites.filter(i => i.status === 'ordered').length * 100}`, desc: 'Cashbacks received' }
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    addToast('Referral link copied to clipboard!', 'success');
  };

  return (
    <div className="flex flex-col gap-8 font-sans max-w-3xl bg-black min-h-screen text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">Referral Program</h2>
          <p className="text-xs text-slate-400">Invite friends to secure their vehicle parking, and earn ₹100 cashbacks.</p>
        </div>
      </div>

      {/* Rewards Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((item, idx) => (
          <div key={idx} className="glass-card border-white/5 p-5 rounded-2xl flex flex-col justify-between h-28 bg-zinc-950/40 backdrop-blur-xl">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.title}</span>
            <div className="flex flex-col mt-2">
              <span className="text-xl font-extrabold text-white">{item.value}</span>
              <span className="text-[9px] text-slate-500 font-semibold">{item.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Referral Link Copy Card */}
      <div className="glass-card border-white/5 p-6 rounded-[24px] flex flex-col gap-5 bg-zinc-950/40 backdrop-blur-xl">
        <div className="flex gap-3.5 items-center">
          <div className="p-2.5 bg-brand-blue/5 border border-brand-blue/15 text-brand-blue-glow rounded-xl">
            <Gift className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <h4 className="text-sm font-extrabold text-white">Your Unique Referral Invite</h4>
            <p className="text-xs text-slate-400">Share this code with your friends or copy the link to share via social channels.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-300 font-bold select-all flex justify-between items-center font-mono">
            <span className="truncate">{referralLink}</span>
            <span className="text-[9px] text-brand-blue-glow font-bold uppercase tracking-wider bg-brand-blue/10 px-2 py-0.5 rounded ml-2">
              Code: {referralCode}
            </span>
          </div>

          <button
            onClick={handleCopyLink}
            className="px-5 py-3.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center justify-center gap-1.5 hover:scale-[1.01] transition-all"
          >
            <Copy className="w-4 h-4" />
            <span>Copy Link</span>
          </button>
        </div>
      </div>

      {/* Invites list */}
      <div className="glass-card border-white/5 p-6 rounded-[24px] flex flex-col gap-4 bg-zinc-950/40 backdrop-blur-xl">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-3">Invites Board</h4>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-10 gap-3">
            <div className="w-6 h-6 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
            <span className="text-[9px] text-slate-500 font-bold uppercase">Syncing referral history...</span>
          </div>
        ) : invites.length === 0 ? (
          <div className="py-10 text-center flex flex-col items-center gap-3">
            <Users className="w-8 h-8 text-slate-600" />
            <span className="text-xs text-slate-500">Your referral circle is empty. Send your link to invite friends.</span>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {invites.map((item) => (
              <div key={item.id} className="flex justify-between items-center bg-zinc-900 p-3 rounded-xl border border-white/5 text-xs text-left">
                <div className="flex flex-col">
                  <span className="font-bold text-white">{item.name}</span>
                  <span className="text-[9px] text-slate-500 font-sans mt-0.5">Joined on {item.date}</span>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                  item.status === 'ordered' ? 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20' : 'bg-zinc-800 border border-zinc-700 text-zinc-500'
                }`}>
                  {item.status === 'ordered' ? 'Sticker Ordered' : 'Registered Only'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
