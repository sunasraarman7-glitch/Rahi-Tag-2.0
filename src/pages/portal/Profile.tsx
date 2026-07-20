import React, { useState, useEffect } from 'react';
import { ShieldCheck, Heart } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useAppStore } from '../../store/useAppStore';
import { db } from '../../firebase';
import { doc, updateDoc } from 'firebase/firestore';

export const Profile: React.FC = () => {
  const { user, onboardingData, setOnboardedStatus } = useAuthStore();
  const { addToast } = useAppStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [altPhone, setAltPhone] = useState('');
  const [address, setAddress] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (onboardingData) {
      setFullName(onboardingData.fullName || '');
      setPhone(onboardingData.mobile || '');
      setAltPhone(onboardingData.altMobile || '');
      setAddress(onboardingData.address?.address1 || '');
      setBloodGroup(onboardingData.emergency?.bloodGroup || 'O+');
      setEmergencyName(onboardingData.emergency?.contactName || '');
      setEmergencyPhone(onboardingData.emergency?.contactPhone || '');
    } else if (user) {
      setFullName(user.displayName || '');
    }
  }, [onboardingData, user]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsUpdating(true);

    try {
      const docRef = doc(db, 'users', user.uid);
      const updatedProfile = {
        fullName,
        mobile: phone,
        altMobile: altPhone,
        address: {
          ...onboardingData?.address,
          address1: address
        },
        emergency: {
          ...onboardingData?.emergency,
          bloodGroup,
          contactName: emergencyName,
          contactPhone: emergencyPhone
        }
      };

      await updateDoc(docRef, updatedProfile);
      
      setOnboardedStatus(true, {
        ...onboardingData,
        ...updatedProfile
      });
      
      addToast('Profile credentials updated successfully in Firestore database.', 'success');
    } catch (err) {
      console.error('Error updating profile:', err);
      addToast('Update failed. Try again.', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans max-w-3xl bg-black min-h-screen text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">My Profile Settings</h2>
          <p className="text-xs text-slate-400">Configure your personal, shipping, and emergency details.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Profile Card Summary */}
        <div className="glass-card border-white/5 p-6 rounded-[24px] bg-zinc-950/40 flex flex-col items-center text-center gap-4 h-fit backdrop-blur-xl">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-blue to-brand-blue-hover p-[1.5px]">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              <div className="w-full h-full bg-zinc-900 rounded-full flex items-center justify-center font-bold text-lg text-brand-blue-glow">
                {fullName ? fullName.slice(0, 2).toUpperCase() : 'US'}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-sm font-extrabold text-white flex items-center justify-center gap-1.5 leading-none">
              {fullName || 'Driver Profile'}
              <ShieldCheck className="w-4 h-4 text-brand-emerald" />
            </span>
            <span className="text-[10px] text-slate-500 font-bold uppercase mt-1">{user?.email}</span>
          </div>

          <div className="w-full border-t border-white/5 pt-4 flex flex-col gap-2.5 text-left text-[10px] text-slate-400 font-bold uppercase">
            <div className="flex justify-between">
              <span>Account Status</span>
              <span className="text-brand-emerald">Active</span>
            </div>
            <div className="flex justify-between">
              <span>Verification</span>
              <span className="text-brand-blue-glow">Verified</span>
            </div>
            <div className="flex justify-between">
              <span>Member Since</span>
              <span className="text-slate-300">
                {onboardingData?.memberSince ? new Date(onboardingData.memberSince).toLocaleDateString() : '2026'}
              </span>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="md:col-span-2 glass-card border-white/5 p-6 rounded-[24px] bg-zinc-950/40 backdrop-blur-xl">
          <form onSubmit={handleUpdate} className="flex flex-col gap-4 text-left">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Mobile Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Alternate Number</label>
                <input
                  type="text"
                  value={altPhone}
                  onChange={(e) => setAltPhone(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Shipping Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                required
              />
            </div>

            {/* Emergency Info section */}
            <div className="border-t border-white/5 pt-4 mt-2 flex flex-col gap-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                <span>Emergency Settings</span>
              </span>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Blood Group</label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="bg-zinc-900 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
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
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Emergency Name</label>
                  <input
                    type="text"
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Emergency Phone</label>
                <input
                  type="text"
                  value={emergencyPhone}
                  onChange={(e) => setEmergencyPhone(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isUpdating}
              className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo mt-4 disabled:opacity-50"
            >
              {isUpdating ? 'Updating profile details...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
