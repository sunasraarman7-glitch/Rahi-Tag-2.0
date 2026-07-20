import React, { useState, useEffect } from 'react';
import { Plus, X, Paperclip, LifeBuoy } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { db } from '../../firebase';
import { collection, onSnapshot, addDoc } from 'firebase/firestore';

interface Ticket {
  id: string;
  ticketId: string;
  category: string;
  query: string;
  priority: 'high' | 'medium' | 'low';
  status: 'open' | 'closed';
  date: string;
}

export const Support: React.FC = () => {
  const { addToast } = useAppStore();
  const { user } = useAuthStore();
  
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [category, setCategory] = useState('QR Activation');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    const unsub = onSnapshot(collection(db, 'users', user.uid, 'support_tickets'), (snap) => {
      const list: Ticket[] = [];
      snap.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() } as Ticket);
      });
      // Sort by date or id descending
      list.sort((a, b) => b.date.localeCompare(a.date) || b.ticketId.localeCompare(a.ticketId));
      setTickets(list);
      setLoading(false);
    }, (err) => {
      console.error('Error listening to tickets:', err);
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!query.trim()) {
      addToast('Please describe your query.', 'warning');
      return;
    }

    const ticketIdStr = `TCK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket: Omit<Ticket, 'id'> = {
      ticketId: ticketIdStr,
      category,
      query,
      priority,
      status: 'open',
      date: new Date().toLocaleDateString()
    };

    try {
      await addDoc(collection(db, 'users', user.uid, 'support_tickets'), newTicket);
      addToast(`Support ticket ${ticketIdStr} logged successfully!`, 'success');
      setIsAddModalOpen(false);
      setQuery('');
    } catch (err) {
      console.error('Error adding support ticket:', err);
      addToast('Failed to submit ticket. Try again.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans max-w-3xl bg-black min-h-screen text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">Support Center</h2>
          <p className="text-xs text-slate-400">Open troubleshooting tickets, review queries, and read FAQs.</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center gap-1.5 hover:scale-[1.01] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Ticket</span>
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-sans">Syncing support tickets...</span>
        </div>
      ) : tickets.length === 0 ? (
        <div className="glass-card border-white/5 p-12 rounded-[24px] text-center flex flex-col items-center gap-4 bg-zinc-950/40 backdrop-blur-xl">
          <LifeBuoy className="w-10 h-10 text-slate-600 animate-pulse" />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-extrabold text-white">No support tickets found</span>
            <span className="text-xs text-slate-500">Need help activating a tag or checking orders? Log a ticket to get assistance.</span>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-brand-blue/10 border border-brand-blue/20 hover:border-brand-blue/40 text-brand-blue-glow text-xs font-bold rounded-xl transition-all"
          >
            Create First Ticket
          </button>
        </div>
      ) : (
        /* Tickets List */
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-3">My Support Tickets</h4>
          
          <div className="flex flex-col gap-4">
            {tickets.map((item) => (
              <div key={item.id} className="glass-card border-white/5 p-5 rounded-2xl bg-zinc-950/40 flex flex-col gap-4 backdrop-blur-xl">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-white">{item.category}</span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase">{item.ticketId}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                      item.priority === 'high' ? 'bg-red-500/10 text-red-400 border-red-500/20' : item.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : 'bg-zinc-800 text-zinc-400 border-zinc-750'
                    }`}>
                      {item.priority}
                    </span>

                    <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                      item.status === 'open' ? 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20' : 'bg-zinc-800 text-zinc-500 border-zinc-750'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans">{item.query}</p>

                <div className="border-t border-white/5 pt-3.5 flex justify-between items-center text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                  <span>Opened on: {item.date}</span>
                  {item.status === 'open' ? (
                    <span className="text-brand-blue-glow">Agent Assigned</span>
                  ) : (
                    <span>Closed</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Log Ticket Modal */}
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
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Log Support Ticket</h3>
              <p className="text-[10px] text-slate-500">Provide details for the support engineers.</p>
            </div>

            <form onSubmit={handleAddSubmit} className="flex flex-col gap-4 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-zinc-900 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  >
                    <option value="QR Activation">QR Activation</option>
                    <option value="Billing Check">Billing Check</option>
                    <option value="Sticker Delivery">Sticker Delivery</option>
                    <option value="Other Query">Other Query</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="bg-zinc-900 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Describe your issue</label>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Detail your request..."
                  rows={4}
                  className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  required
                />
              </div>

              <div className="flex justify-between items-center py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl">
                <span className="text-[10px] text-slate-400">Attach Photos/Log files</span>
                <button
                  type="button"
                  onClick={() => addToast('Attachment logic requires storage module configuration.', 'warning')}
                  className="text-slate-400 hover:text-white"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-white hover:bg-slate-200 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors mt-2"
              >
                Log Ticket
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
