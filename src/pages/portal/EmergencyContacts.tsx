import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Heart, ArrowUp, ArrowDown, X, Contact } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { db } from '../../firebase';
import { collection, doc, onSnapshot, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';

interface EmergencyContact {
  id?: string;
  name: string;
  relationship: string;
  phone: string;
  priority: number;
  isPrimary: boolean;
}

export const EmergencyContacts: React.FC = () => {
  const { addToast } = useAppStore();
  const { user } = useAuthStore();
  
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('Father');

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    const unsub = onSnapshot(collection(db, 'users', user.uid, 'contacts'), (snap) => {
      const list: EmergencyContact[] = [];
      snap.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() } as EmergencyContact);
      });
      // Sort by priority ascending
      list.sort((a, b) => a.priority - b.priority);
      setContacts(list);
      setLoading(false);
    }, (err) => {
      console.error('Error listening to contacts:', err);
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone)) {
      addToast('Please enter a valid name and 10-digit mobile number.', 'warning');
      return;
    }

    const newContact: Omit<EmergencyContact, 'id'> = {
      name,
      relationship,
      phone,
      priority: contacts.length + 1,
      isPrimary: contacts.length === 0 ? true : false
    };

    try {
      await addDoc(collection(db, 'users', user.uid, 'contacts'), newContact);
      addToast('Emergency contact added successfully!', 'success');
      setIsAddModalOpen(false);
      setName('');
      setPhone('');
      setRelationship('Father');
    } catch (err) {
      console.error('Error adding contact:', err);
      addToast('Database save failed. Try again.', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    if (contacts.length <= 1) {
      addToast('You must maintain at least one emergency contact.', 'warning');
      return;
    }

    const target = contacts.find(c => c.id === id);
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'contacts', id));
      
      const filtered = contacts.filter((c) => c.id !== id);
      // If deleted was primary, assign first remaining as primary
      if (target?.isPrimary && filtered.length > 0) {
        filtered[0].isPrimary = true;
        await updateDoc(doc(db, 'users', user.uid, 'contacts', filtered[0].id!), { isPrimary: true });
      }

      // Re-assign priorities sequentially in Firestore
      const updatePromises = filtered.map((c, idx) => {
        const nextPriority = idx + 1;
        return updateDoc(doc(db, 'users', user.uid, 'contacts', c.id!), { priority: nextPriority });
      });
      await Promise.all(updatePromises);

      addToast('Contact removed successfully.', 'success');
    } catch (err) {
      console.error('Error deleting contact:', err);
      addToast('Delete failed. Try again.', 'error');
    }
  };

  const handleMarkPrimary = async (id: string) => {
    if (!user) return;
    try {
      const updatePromises = contacts.map((c) => {
        const isTarget = c.id === id;
        return updateDoc(doc(db, 'users', user.uid, 'contacts', c.id!), { isPrimary: isTarget });
      });
      await Promise.all(updatePromises);

      addToast('Primary emergency contact updated.', 'success');
    } catch (err) {
      console.error('Error marking primary:', err);
      addToast('Failed to update primary contact.', 'error');
    }
  };

  const moveUp = async (index: number) => {
    if (index === 0 || !user) return;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'contacts', contacts[index].id!), { priority: index });
      await updateDoc(doc(db, 'users', user.uid, 'contacts', contacts[index - 1].id!), { priority: index + 1 });
    } catch (err) {
      console.error('Error swapping priority:', err);
    }
  };

  const moveDown = async (index: number) => {
    if (index === contacts.length - 1 || !user) return;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'contacts', contacts[index].id!), { priority: index + 2 });
      await updateDoc(doc(db, 'users', user.uid, 'contacts', contacts[index + 1].id!), { priority: index + 1 });
    } catch (err) {
      console.error('Error swapping priority:', err);
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans bg-black min-h-screen text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">Emergency Contacts</h2>
          <p className="text-xs text-slate-400">Order relative contacts that responders will call in vehicle emergencies.</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center gap-1.5 hover:scale-[1.01] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Contact</span>
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-sans">Loading emergency contacts...</span>
        </div>
      ) : contacts.length === 0 ? (
        <div className="glass-card border-white/5 p-12 rounded-[24px] text-center flex flex-col items-center gap-4 bg-zinc-950/40 backdrop-blur-xl">
          <Contact className="w-10 h-10 text-slate-600 animate-pulse" />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-extrabold text-white">No emergency contacts registered</span>
            <span className="text-xs text-slate-500">Provide emergency notification details for first responders.</span>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-brand-blue/10 border border-brand-blue/20 hover:border-brand-blue/40 text-brand-blue-glow text-xs font-bold rounded-xl transition-all"
          >
            Add Primary Contact
          </button>
        </div>
      ) : (
        /* Contacts List Stack */
        <div className="flex flex-col gap-4 max-w-2xl">
          {contacts.map((item, idx) => (
            <div 
              key={item.id}
              className={`glass-card border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 relative group backdrop-blur-xl transition-all ${
                item.isPrimary ? 'border-brand-blue/30 bg-brand-blue/5 shadow-[0_0_20px_rgba(37,99,235,0.05)]' : 'bg-zinc-950/40'
              }`}
            >
              {/* Left section: Details */}
              <div className="flex items-center gap-4">
                <span className="text-xs font-extrabold text-slate-600 w-4">
                  #{item.priority}
                </span>
                
                <div className="p-2.5 bg-zinc-900 border border-white/5 rounded-xl text-slate-400">
                  <Heart className={`w-4 h-4 ${item.isPrimary ? 'text-red-500 fill-red-500' : 'text-slate-500'}`} />
                </div>

                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-extrabold text-white flex items-center gap-2">
                    {item.name}
                    {item.isPrimary && (
                      <span className="text-[8px] font-bold uppercase tracking-wider text-brand-blue-glow bg-brand-blue/15 px-2 py-0.5 rounded-full">
                        Primary Contact
                      </span>
                    )}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                    {item.relationship} &bull; {item.phone}
                  </span>
                </div>
              </div>

              {/* Right section: Actions */}
              <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0">
                <div className="flex items-center gap-1.5 border-r border-white/5 pr-3 mr-1">
                  <button
                    onClick={() => moveUp(idx)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-md border border-white/5 text-slate-500 hover:text-white bg-zinc-900 disabled:opacity-30 transition-all"
                    title="Move Up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => moveDown(idx)}
                    disabled={idx === contacts.length - 1}
                    className="p-1.5 rounded-md border border-white/5 text-slate-500 hover:text-white bg-zinc-900 disabled:opacity-30 transition-all"
                    title="Move Down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                {!item.isPrimary && (
                  <button
                    onClick={() => item.id && handleMarkPrimary(item.id)}
                    className="text-[10px] font-bold text-brand-blue-glow hover:underline"
                  >
                    Set Primary
                  </button>
                )}

                <button
                  onClick={() => item.id && handleDelete(item.id)}
                  className="p-2 rounded-lg text-slate-500 hover:text-red-400 bg-zinc-900/50 hover:bg-red-500/10 transition-all"
                  title="Remove Contact"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Contact Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
          <div className="bg-zinc-950 border border-white/5 p-6 rounded-3xl max-w-sm w-full text-left relative">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex flex-col gap-1 border-b border-white/5 pb-3.5 mb-5">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Add Emergency Contact</h3>
              <p className="text-[10px] text-slate-500">Provide medical notification details.</p>
            </div>

            <form onSubmit={handleAddSubmit} className="flex flex-col gap-4 text-left">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Sen"
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Relationship</label>
                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    className="bg-zinc-900 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  >
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Brother">Brother</option>
                    <option value="Sister">Sister</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Friend">Friend</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Mobile Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10 digits"
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-white hover:bg-slate-200 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors mt-2"
              >
                Add Contact
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
