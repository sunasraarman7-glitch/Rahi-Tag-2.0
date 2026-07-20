import React, { useState, useEffect } from 'react';
import { 
  Car, Bike, Truck, Plus, Trash2, Edit2, 
  Archive, X, ShieldCheck 
} from 'lucide-react';
import { db } from '../../firebase';
import { collection, doc, onSnapshot, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { useAuthStore } from '../../store/useAuthStore';
import { useAppStore } from '../../store/useAppStore';

interface Vehicle {
  id?: string;
  type: 'car' | 'bike' | 'truck';
  brand: string;
  model: string;
  registrationNumber: string;
  nickname: string;
  color: string;
  fuelType?: string;
  year?: string;
  status: 'active' | 'archived';
  activationDate: string;
  totalScans: number;
  qrStatus: 'active' | 'inactive';
}

export const Vehicles: React.FC = () => {
  const { user } = useAuthStore();
  const { addToast } = useAppStore();
  
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);

  // Form Fields
  const [type, setType] = useState<'car' | 'bike' | 'truck'>('car');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [regNum, setRegNum] = useState('');
  const [nickname, setNickname] = useState('');
  const [color, setColor] = useState('');
  const [fuelType, setFuelType] = useState('Petrol');
  const [year, setYear] = useState('');

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    const unsub = onSnapshot(collection(db, 'users', user.uid, 'vehicles'), (snap) => {
      const list: Vehicle[] = [];
      snap.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() } as Vehicle);
      });
      setVehicles(list);
      setLoading(false);
    }, (err) => {
      console.error('Error listening to vehicles:', err);
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  const resetForm = () => {
    setType('car');
    setBrand('');
    setModel('');
    setRegNum('');
    setNickname('');
    setColor('');
    setFuelType('Petrol');
    setYear('');
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!brand || !model || !regNum || !nickname) {
      addToast('Please complete required fields.', 'warning');
      return;
    }

    const newVehicle: Omit<Vehicle, 'id'> = {
      type,
      brand,
      model,
      registrationNumber: regNum.toUpperCase(),
      nickname,
      color,
      fuelType,
      year,
      status: 'active',
      activationDate: new Date().toLocaleDateString(),
      totalScans: 0,
      qrStatus: 'active'
    };

    try {
      await addDoc(collection(db, 'users', user.uid, 'vehicles'), newVehicle);
      addToast('Vehicle added successfully!', 'success');
      setIsAddModalOpen(false);
      resetForm();
    } catch (err) {
      console.error('Error adding vehicle:', err);
      addToast('Database save failed. Try again.', 'error');
    }
  };

  const openEditModal = (vehicle: Vehicle) => {
    if (!vehicle.id) return;
    setEditingVehicleId(vehicle.id);
    setType(vehicle.type);
    setBrand(vehicle.brand);
    setModel(vehicle.model);
    setRegNum(vehicle.registrationNumber);
    setNickname(vehicle.nickname);
    setColor(vehicle.color);
    setFuelType(vehicle.fuelType || 'Petrol');
    setYear(vehicle.year || '');
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editingVehicleId) return;

    try {
      const docRef = doc(db, 'users', user.uid, 'vehicles', editingVehicleId);
      const updatedFields = {
        type,
        brand,
        model,
        registrationNumber: regNum.toUpperCase(),
        nickname,
        color,
        fuelType,
        year
      };

      await updateDoc(docRef, updatedFields);
      
      addToast('Vehicle updated successfully!', 'success');
      setIsEditModalOpen(false);
      setEditingVehicleId(null);
      resetForm();
    } catch (err) {
      console.error('Error updating vehicle:', err);
      addToast('Update failed. Try again.', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    if (!window.confirm('Are you sure you want to remove this vehicle profile?')) return;

    try {
      await deleteDoc(doc(db, 'users', user.uid, 'vehicles', id));
      addToast('Vehicle deleted successfully.', 'success');
    } catch (err) {
      console.error('Error deleting vehicle:', err);
      addToast('Delete failed. Try again.', 'error');
    }
  };

  const toggleArchive = async (vehicle: Vehicle) => {
    if (!user || !vehicle.id) return;
    const newStatus = vehicle.status === 'active' ? 'archived' : 'active';
    try {
      await updateDoc(doc(db, 'users', user.uid, 'vehicles', vehicle.id), {
        status: newStatus
      });
      addToast(
        newStatus === 'archived' ? 'Vehicle profile archived.' : 'Vehicle profile activated.', 
        'info'
      );
    } catch (err) {
      console.error('Error archiving vehicle:', err);
      addToast('Action failed. Try again.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans bg-black">
      
      {/* Header Controls */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1 text-left">
          <h2 className="text-lg font-extrabold text-white">Vehicle Profiles</h2>
          <p className="text-[11px] text-slate-400">Add, edit, or archive vehicle details mapped to your QR stickers.</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setIsAddModalOpen(true);
          }}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center gap-1.5 hover:scale-[1.01] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Vehicle</span>
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Synchronizing profiles...</span>
        </div>
      ) : vehicles.length === 0 ? (
        <div className="glass-card border-white/5 p-12 rounded-[24px] text-center flex flex-col items-center gap-4 bg-zinc-950/40">
          <Car className="w-10 h-10 text-slate-600 animate-pulse" />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-extrabold text-white">No registered vehicles found</span>
            <span className="text-xs text-slate-500">Add your first vehicle (car, bike, or truck) to assign QR stickers.</span>
          </div>
        </div>
      ) : (
        /* Vehicles Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((item) => (
            <div
              key={item.id}
              className={`glass-card rounded-[24px] border border-white/10 overflow-hidden flex flex-col justify-between h-[230px] relative group hover:-translate-y-0.5 transition-all text-left bg-zinc-950/40 backdrop-blur-xl hover:border-brand-blue/30 ${
                item.status === 'archived' ? 'opacity-50' : ''
              }`}
            >
              {/* Card border indicator */}
              <span className="absolute inset-0 rounded-[24px] border border-transparent group-hover:border-[#caa156]/20 transition-colors pointer-events-none z-15" />

              {/* Card Title Header */}
              <div className="p-5 flex items-start justify-between border-b border-white/10 bg-zinc-950/40">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-zinc-900 border border-white/10 text-[#60a5fa] rounded-xl">
                    {item.type === 'bike' ? <Bike className="w-4 h-4" /> : item.type === 'truck' ? <Truck className="w-4 h-4" /> : <Car className="w-4 h-4" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-extrabold text-white">{item.nickname}</span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{item.brand} {item.model}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    item.status === 'active' ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20' : 'bg-slate-800 text-slate-500 border border-slate-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>

              {/* Card Meta Details */}
              <div className="p-5 flex-grow grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Plate Number</span>
                  <span className="text-xs font-extrabold text-white select-all font-mono">{item.registrationNumber}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Tag Status</span>
                  <span className="text-xs font-extrabold text-[#60a5fa] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                    <span>{item.qrStatus === 'active' ? 'Linked & Active' : 'Deactivated'}</span>
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Total Scan Queries</span>
                  <span className="text-xs font-extrabold text-white">{item.totalScans} hits</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Linked Date</span>
                  <span className="text-xs font-extrabold text-slate-300">{item.activationDate}</span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 py-3.5 bg-zinc-950/40 border-t border-white/5 flex items-center justify-between">
                <button
                  onClick={() => toggleArchive(item)}
                  className="text-[10px] font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <Archive className="w-3.5 h-3.5" />
                  <span>{item.status === 'active' ? 'Archive' : 'Unarchive'}</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => openEditModal(item)}
                    className="text-[10px] font-bold text-brand-blue-glow hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => item.id && handleDelete(item.id)}
                    className="text-[10px] font-bold text-red-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Vehicle Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
          <div className="glass-card w-full max-w-md p-6 rounded-3xl border-white/10 shadow-2xl bg-zinc-950 flex flex-col gap-6 relative">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex flex-col gap-1 text-left">
              <h3 className="text-base font-extrabold text-white">Add New Vehicle</h3>
              <p className="text-[10px] text-slate-500">Configure parameters for your newly registered plate.</p>
            </div>
            
            <form onSubmit={handleAddSubmit} className="flex flex-col gap-4 text-left">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Vehicle Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['car', 'bike', 'truck'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`py-2 text-[10px] font-bold uppercase tracking-wider border rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                        type === t 
                          ? 'border-brand-blue/35 bg-brand-blue/10 text-[#60a5fa]' 
                          : 'border-white/5 bg-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      {t === 'bike' ? <Bike className="w-3.5 h-3.5" /> : t === 'truck' ? <Truck className="w-3.5 h-3.5" /> : <Car className="w-3.5 h-3.5" />}
                      <span>{t}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Brand / Make</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Maruti Suzuki"
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Model Name</label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="e.g. Swift"
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Registration Number</label>
                <input
                  type="text"
                  value={regNum}
                  onChange={(e) => setRegNum(e.target.value)}
                  placeholder="e.g. MH-12-PQ-4567"
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none font-mono"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Nickname (For notifications)</label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="e.g. Red Swift"
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Color</label>
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    placeholder="e.g. Solid Red"
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Year</label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2021"
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo mt-2"
              >
                Add Vehicle Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Vehicle Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
          <div className="glass-card w-full max-w-md p-6 rounded-3xl border-white/10 shadow-2xl bg-zinc-950 flex flex-col gap-6 relative">
            <button
              onClick={() => {
                setIsEditModalOpen(false);
                setEditingVehicleId(null);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex flex-col gap-1 text-left">
              <h3 className="text-base font-extrabold text-white">Edit Vehicle Details</h3>
              <p className="text-[10px] text-slate-500">Update configuration fields for this registration profile.</p>
            </div>

            <form onSubmit={handleEditSubmit} className="flex flex-col gap-4 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Brand / Make</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Model Name</label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Registration Number</label>
                <input
                  type="text"
                  value={regNum}
                  onChange={(e) => setRegNum(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none font-mono"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Nickname</label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Color</label>
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Year</label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo mt-2"
              >
                Save Details Changes
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
