import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Car, Search, Trash2, SwitchCamera, ShieldAlert, CheckCircle, 
  FileSpreadsheet, X
} from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';

interface VehicleRecord {
  id: string;
  brand: string;
  model: string;
  plate: string;
  color: string;
  ownerEmail: string;
  stickerId: string;
  scansCount: number;
  status: 'active' | 'paused';
}

export const VehicleManager: React.FC = () => {
  const { simulatedRole, addAuditLog, addToast } = useAdminStore() as any;
  const [search, setSearch] = useState('');
  const [showTransferModal, setShowTransferModal] = useState<string | null>(null);
  const [transferEmail, setTransferEmail] = useState('');

  const [vehicles, setVehicles] = useState<VehicleRecord[]>([
    { id: 'veh_01', brand: 'Toyota', model: 'Fortuner', plate: 'DL-3C-XX-9821', color: 'Midnight Black', ownerEmail: 'rahul@example.com', stickerId: 'TAG-99-Z', scansCount: 14, status: 'active' },
    { id: 'veh_02', brand: 'Royal Enfield', model: 'Classic 350', plate: 'HR-26-YY-8812', color: 'Gunmetal Grey', ownerEmail: 'rahul@example.com', stickerId: 'TAG-44-X', scansCount: 12, status: 'active' },
    { id: 'veh_03', brand: 'Honda', model: 'City', plate: 'KA-03-MM-4491', color: 'Platinum Silver', ownerEmail: 'vikram@mehta.com', stickerId: 'TAG-12-P', scansCount: 2, status: 'paused' }
  ]);

  const handleToggleStatus = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot modify vehicles.', 'error');
      return;
    }

    setVehicles(prev => prev.map(v => {
      if (v.id === id) {
        const nextStatus = v.status === 'active' ? 'paused' : 'active';
        addAuditLog('Toggle Vehicle Status', `Toggled activation of tag ${v.stickerId} on ${v.brand} ${v.model} (${v.plate}) to ${nextStatus}`);
        addToast?.(`Sticker ${v.stickerId} is now ${nextStatus}.`, 'success');
        return { ...v, status: nextStatus };
      }
      return v;
    }));
  };

  const handleArchiveVehicle = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot archive vehicles.', 'error');
      return;
    }

    setVehicles(prev => prev.filter(v => {
      if (v.id === id) {
        addAuditLog('Archive Vehicle', `Archived vehicle ${v.brand} (${v.plate}) and unlinked sticker ${v.stickerId}`);
        addToast?.(`Vehicle ${v.plate} archived and tag unlinked.`, 'success');
        return false;
      }
      return true;
    }));
  };

  const handleTransferOwnership = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot transfer vehicle ownership.', 'error');
      return;
    }

    if (!transferEmail) return;

    setVehicles(prev => prev.map(v => {
      if (v.id === id) {
        addAuditLog('Transfer Vehicle', `Transferred vehicle ${v.brand} (${v.plate}) from ${v.ownerEmail} to ${transferEmail}`);
        addToast?.(`Transferred vehicle ${v.plate} ownership successfully.`, 'success');
        return { ...v, ownerEmail: transferEmail };
      }
      return v;
    }));

    setShowTransferModal(null);
    setTransferEmail('');
  };

  const filtered = vehicles.filter(v => {
    return v.brand.toLowerCase().includes(search.toLowerCase()) ||
           v.model.toLowerCase().includes(search.toLowerCase()) ||
           v.plate.toLowerCase().includes(search.toLowerCase()) ||
           v.ownerEmail.toLowerCase().includes(search.toLowerCase()) ||
           v.stickerId.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="flex flex-col gap-8 text-left font-sans relative min-h-screen bg-black">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight">Vehicle Registry</h1>
          <p className="text-xs text-slate-400">
            Audit registered license plates, track scan hits count, and execute sticker transfers.
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-950/40 p-4 rounded-2xl border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-2 bg-black px-3 py-2 rounded-xl border border-white/10 w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by brand, plate, owner..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-xs text-white placeholder-slate-600 focus:outline-none w-full"
          />
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => {
              addAuditLog('Export Vehicles', 'Exported vehicles registry records to XLS format');
              addToast?.('Vehicles log exported to CSV.', 'info');
            }}
            className="px-3.5 py-2.5 bg-zinc-900/40 hover:bg-zinc-800/40 border border-white/10 rounded-xl text-xs text-slate-400 hover:text-white font-bold flex items-center gap-2 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table grid */}
      <div className="glass-card border border-white/10 rounded-3xl bg-zinc-950/40 overflow-hidden backdrop-blur-xl">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[9px] text-slate-500 font-bold uppercase tracking-wider bg-zinc-900/40">
                <th className="p-4">Vehicle Details</th>
                <th className="p-4">License Plate</th>
                <th className="p-4">Owner Account</th>
                <th className="p-4">Sticker ID</th>
                <th className="p-4">Scans Hit</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {filtered.map((veh) => (
                <tr key={veh.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3 text-left">
                      <div className="p-2 bg-slate-900 border border-white/10 rounded-xl text-slate-400">
                        <Car className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-extrabold text-white">{veh.brand} {veh.model}</span>
                        <span className="text-[9px] text-slate-500 font-sans mt-0.5">{veh.color}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-mono font-bold text-slate-300">{veh.plate}</td>
                  <td className="p-4 font-mono text-slate-400 text-[10px]">{veh.ownerEmail}</td>
                  <td className="p-4 font-mono font-bold text-[#60a5fa]">{veh.stickerId}</td>
                  <td className="p-4 font-bold text-white">{veh.scansCount} scans</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                      veh.status === 'active' ? 'bg-brand-success/15 text-brand-success border border-brand-success/20' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {veh.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => setShowTransferModal(veh.id)}
                        className="p-1.5 border border-white/10 hover:border-brand-purple/50 rounded-lg text-slate-400 hover:text-brand-purple bg-zinc-900 transition-all"
                        title="Transfer Ownership"
                      >
                        <SwitchCamera className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleToggleStatus(veh.id)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          veh.status === 'active'
                            ? 'border-red-500/20 hover:border-red-500/50 text-red-400 bg-red-500/5'
                            : 'border-brand-success/20 hover:border-brand-success/50 text-brand-success bg-brand-success/5'
                        }`}
                        title={veh.status === 'active' ? 'Pause QR Tag' : 'Activate QR Tag'}
                      >
                        {veh.status === 'active' ? <ShieldAlert className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => handleArchiveVehicle(veh.id)}
                        className="p-1.5 border border-white/10 hover:border-red-500/50 rounded-lg text-slate-500 hover:text-red-400 bg-zinc-900 transition-all"
                        title="Archive / Remove Vehicle"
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

      {/* Transfer Ownership Modal Dialog */}
      <AnimatePresence>
        {showTransferModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950/60 border border-white/10 p-6 rounded-3xl max-w-sm w-full text-left backdrop-blur-2xl"
            >
              <div className="flex justify-between items-start border-b border-white/10 pb-3.5 mb-5">
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Transfer Ownership</h3>
                <button 
                  onClick={() => setShowTransferModal(null)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Enter the new owner's registered email address. This will unlink the vehicle from the current owner profile and assign it to the new account.
                </p>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">New Owner Email</label>
                  <input
                    type="email"
                    placeholder="e.g. rahul@newowner.com"
                    value={transferEmail}
                    onChange={(e) => setTransferEmail(e.target.value)}
                    className="bg-slate-950 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => setShowTransferModal(null)}
                    className="flex-1 py-2.5 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-bold text-slate-400 hover:text-white text-center"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleTransferOwnership(showTransferModal)}
                    className="flex-1 py-2.5 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-bold text-white rounded-xl text-center shadow-lg"
                  >
                    Confirm Transfer
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
