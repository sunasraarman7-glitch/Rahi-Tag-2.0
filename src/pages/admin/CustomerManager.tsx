import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, ShieldAlert, 
  Trash2, X, FileText, Phone, Mail, UserCheck, Calendar
} from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';

interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  bloodGroup: string;
  relativePhone: string;
  registeredOn: string;
  status: 'active' | 'suspended';
  vehiclesCount: number;
  stickersCount: number;
}

export const CustomerManager: React.FC = () => {
  const { simulatedRole, addAuditLog, addToast } = useAdminStore() as any;
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'suspended'>('all');
  const [selectedUser, setSelectedUser] = useState<CustomerRecord | null>(null);
  
  // Local list of customers (mock db)
  const [customers, setCustomers] = useState<CustomerRecord[]>([
    { id: 'usr_8921', name: 'Rahul Sen', email: 'rahul@example.com', phone: '9876543210', address: 'Flat 402, Block B, Vasant Kunj, New Delhi, DL - 110070', bloodGroup: 'O+', relativePhone: '9876500001', registeredOn: '2026-07-10', status: 'active', vehiclesCount: 2, stickersCount: 2 },
    { id: 'usr_8930', name: 'Vikram Mehta', email: 'vikram@mehta.com', phone: '9988776655', address: 'Block D-12, Indiranagar, Bangalore, KA - 560038', bloodGroup: 'A-', relativePhone: '9988700002', registeredOn: '2026-07-08', status: 'active', vehiclesCount: 1, stickersCount: 1 },
    { id: 'usr_8944', name: 'Rohan Sharma', email: 'rohan@sharma.in', phone: '8877665544', address: 'Apartment 92, Linking Road, Andheri West, Mumbai, MH - 400053', bloodGroup: 'B+', relativePhone: '8877600003', registeredOn: '2026-07-05', status: 'suspended', vehiclesCount: 1, stickersCount: 1 }
  ]);

  const handleToggleStatus = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot modify users.', 'error');
      return;
    }

    setCustomers(prev => prev.map(c => {
      if (c.id === id) {
        const nextStatus = c.status === 'active' ? 'suspended' : 'active';
        addAuditLog('Toggle User Status', `Toggled status of user ${c.name} (${id}) to ${nextStatus}`);
        addToast?.(`User status changed to ${nextStatus}.`, 'success');
        
        // Update selected user view if open
        if (selectedUser?.id === id) {
          setSelectedUser({ ...c, status: nextStatus as any });
        }
        
        return { ...c, status: nextStatus as any };
      }
      return c;
    }));
  };

  const handleSoftDelete = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot delete users.', 'error');
      return;
    }

    setCustomers(prev => prev.filter(c => {
      if (c.id === id) {
        addAuditLog('Archive User', `Soft deleted/archived customer record ${c.name} (${id})`);
        addToast?.(`Archived customer ${c.name}.`, 'success');
        if (selectedUser?.id === id) setSelectedUser(null);
        return false;
      }
      return true;
    }));
  };

  const filtered = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.email.toLowerCase().includes(search.toLowerCase()) ||
                          c.phone.includes(search);
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-8 text-left font-sans relative min-h-screen bg-black">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight">Customer Management</h1>
          <p className="text-xs text-slate-400">
            View profiles, suspend accounts, and manage registered safety coordinates across India.
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-950/40 p-4 rounded-2xl border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-2 bg-black px-3 py-2 rounded-xl border border-white/10 w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-xs text-white placeholder-slate-600 focus:outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-400 font-bold focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active Only</option>
            <option value="suspended">Suspended Only</option>
          </select>
        </div>
      </div>

      {/* Grid of Users Table */}
      <div className="glass-card border border-white/10 rounded-3xl bg-zinc-950/40 overflow-hidden backdrop-blur-xl">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[9px] text-slate-500 font-bold uppercase tracking-wider bg-zinc-900/40">
                <th className="p-4">Customer</th>
                <th className="p-4">Mobile & Address</th>
                <th className="p-4">Vehicles</th>
                <th className="p-4">Stickers</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {filtered.map((user) => (
                <tr 
                  key={user.id} 
                  className="hover:bg-white/5 cursor-pointer transition-all"
                  onClick={() => setSelectedUser(user)}
                >
                  <td className="p-4">
                    <div className="flex flex-col text-left">
                      <span className="font-extrabold text-white">{user.name}</span>
                      <span className="text-[10px] text-slate-500 font-mono mt-0.5">{user.email}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col text-left max-w-[200px]">
                      <span className="font-bold text-slate-300">{user.phone}</span>
                      <span className="text-[9px] text-slate-500 truncate mt-0.5" title={user.address}>{user.address}</span>
                    </div>
                  </td>
                  <td className="p-4 font-bold text-white">{user.vehiclesCount} Cars</td>
                  <td className="p-4 font-bold text-[#60a5fa]">{user.stickersCount} Tags</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                      user.status === 'active' ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => handleToggleStatus(user.id)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          user.status === 'active' 
                            ? 'border-red-500/20 hover:border-red-500/50 text-red-400 bg-red-500/5'
                            : 'border-brand-emerald/20 hover:border-brand-emerald/50 text-brand-emerald bg-brand-emerald/5'
                        }`}
                        title={user.status === 'active' ? 'Suspend Customer' : 'Activate Customer'}
                      >
                        {user.status === 'active' ? <ShieldAlert className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => handleSoftDelete(user.id)}
                        className="p-1.5 border border-white/10 hover:border-red-500/50 rounded-lg text-slate-500 hover:text-red-400 bg-zinc-900 transition-all"
                        title="Archive Customer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side Profile Slide-out Drawer */}
      <AnimatePresence>
        {selectedUser && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedUser(null)}
              className="fixed inset-0 bg-black z-40 cursor-pointer"
            />

            {/* Slide drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-[460px] bg-zinc-950/60 border-l border-white/10 p-6 z-50 shadow-2xl flex flex-col justify-between backdrop-blur-2xl"
            >
              <div className="flex flex-col gap-6 text-left overflow-y-auto pr-1">
                {/* Drawer Header */}
                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-bold text-brand-blue-glow uppercase tracking-wider">Customer Profile</span>
                    <h2 className="text-lg font-black text-white">{selectedUser.name}</h2>
                    <span className="text-[10px] text-slate-500 font-mono mt-0.5">{selectedUser.id}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedUser(null)}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Status details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/40 p-3 rounded-xl border border-white/10 backdrop-blur-xl">
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">Status</span>
                    <span className={`block text-xs font-bold mt-1 uppercase ${
                      selectedUser.status === 'active' ? 'text-brand-emerald' : 'text-red-400'
                    }`}>
                      {selectedUser.status}
                    </span>
                  </div>
                  <div className="bg-black/40 p-3 rounded-xl border border-white/10 backdrop-blur-xl">
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">Stickers Active</span>
                    <span className="block text-xs font-bold text-white mt-1 font-sans">
                      {selectedUser.stickersCount} Stickers
                    </span>
                  </div>
                </div>

                {/* Profile detail cards */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 pb-2">Coordinates Profile</h3>
                  
                  <div className="flex flex-col gap-3.5 text-xs">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                      <div className="flex flex-col">
                        <span className="text-[8px] text-slate-500 font-bold uppercase">Email Address</span>
                        <span className="text-white font-mono">{selectedUser.email}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                      <div className="flex flex-col">
                        <span className="text-[8px] text-slate-500 font-bold uppercase">Mobile Number</span>
                        <span className="text-white">{selectedUser.phone}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FileText className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                      <div className="flex flex-col">
                        <span className="text-[8px] text-slate-500 font-bold uppercase">Shipping Address</span>
                        <span className="text-slate-300 font-sans leading-normal">{selectedUser.address}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SOS Medical Card */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 pb-2">Emergency SOS Details</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/40 p-3 rounded-xl border border-white/10 text-left backdrop-blur-xl">
                      <span className="text-[8px] text-slate-500 font-bold uppercase">Blood Group</span>
                      <span className="block text-xs font-bold text-red-500 mt-1 uppercase">
                        {selectedUser.bloodGroup}
                      </span>
                    </div>
                    <div className="bg-black/40 p-3 rounded-xl border border-white/10 text-left backdrop-blur-xl">
                      <span className="text-[8px] text-slate-500 font-bold uppercase">Relative Contact</span>
                      <span className="block text-xs font-bold text-white mt-1">
                        {selectedUser.relativePhone}
                      </span>
                    </div>
                  </div>
                </div>

                {/* History Timeline */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 pb-2">Activity Timeline</h3>
                  <div className="flex flex-col gap-3 text-xs pl-2">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-3.5 h-3.5 text-brand-blue-glow shrink-0 mt-0.5" />
                      <div className="flex flex-col">
                        <span className="font-bold text-white">Registered Account</span>
                        <span className="text-[8px] text-slate-500">On {selectedUser.registeredOn}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="border-t border-white/10 pt-4 flex gap-3">
                <button
                  onClick={() => handleToggleStatus(selectedUser.id)}
                  className={`flex-1 py-3 text-center rounded-xl text-xs font-bold border transition-all ${
                    selectedUser.status === 'active'
                      ? 'border-red-500/30 hover:border-red-500/50 text-red-400'
                      : 'border-brand-emerald/30 hover:border-brand-emerald/50 text-brand-emerald'
                  }`}
                >
                  {selectedUser.status === 'active' ? 'Suspend Customer' : 'Reactivate Customer'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
