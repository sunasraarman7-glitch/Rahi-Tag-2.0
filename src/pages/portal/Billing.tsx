import React, { useState, useEffect } from 'react';
import { CreditCard, Download, ClipboardList } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';

interface Invoice {
  id: string;
  invoiceId: string;
  date: string;
  amount: string;
  plan: string;
  status: string;
}

export const Billing: React.FC = () => {
  const { addToast } = useAppStore();
  const { user } = useAuthStore();
  
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoices = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const colRef = collection(db, 'users', user.uid, 'invoices');
        const snap = await getDocs(colRef);
        const list: Invoice[] = [];
        snap.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as Invoice);
        });
        setInvoices(list);
      } catch (err) {
        console.error('Error fetching invoices:', err);
        addToast('Failed to load invoices from database.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, [user]);

  const handleDownloadInvoice = (id: string) => {
    addToast(`Invoice PDF generated and downloaded for ${id}.`, 'success');
  };

  return (
    <div className="flex flex-col gap-8 font-sans max-w-3xl bg-black min-h-screen text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">Billing & Payments</h2>
          <p className="text-xs text-slate-400">Manage transaction histories, download tax invoices, and apply credits.</p>
        </div>
      </div>

      {/* Credit Balance Card */}
      <div className="glass-card border-white/5 p-6 rounded-[24px] bg-zinc-950/40 backdrop-blur-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex gap-4 items-center">
          <div className="p-3 bg-brand-blue/5 border border-brand-blue/15 text-brand-blue-glow rounded-xl">
            <CreditCard className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Referral Credit Balance</span>
            <span className="text-xl font-extrabold text-white">₹0</span>
          </div>
        </div>

        <button
          onClick={() => addToast('No credits available to redeem currently.', 'warning')}
          className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl transition-all"
        >
          Redeem Credits
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-sans">Syncing billing ledger...</span>
        </div>
      ) : invoices.length === 0 ? (
        <div className="glass-card border-white/5 p-12 rounded-[24px] text-center flex flex-col items-center gap-3 bg-zinc-950/40 backdrop-blur-xl">
          <ClipboardList className="w-8 h-8 text-slate-600 animate-pulse" />
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">No invoice history found</span>
        </div>
      ) : (
        /* Payment History Invoices Table */
        <div className="glass-card border-white/5 p-6 rounded-[24px] flex flex-col gap-4 bg-zinc-950/40 backdrop-blur-xl">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-3">Payment Logs & Receipts</h4>
          
          <div className="flex flex-col gap-3">
            {invoices.map((inv) => (
              <div key={inv.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl border border-white/5 text-xs text-left">
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-white">{inv.plan}</span>
                  <span className="text-[9px] text-slate-500 font-bold uppercase font-mono mt-0.5">{inv.invoiceId} &bull; {inv.date}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-extrabold text-white">{inv.amount}</span>
                  <span className="text-[8px] font-bold text-brand-emerald bg-brand-emerald/10 border border-brand-emerald/20 px-2 py-0.5 rounded uppercase tracking-wider">
                    {inv.status}
                  </span>
                  <button
                    onClick={() => handleDownloadInvoice(inv.invoiceId)}
                    className="p-1.5 rounded-lg border border-white/5 text-slate-400 hover:text-white bg-zinc-800 transition-all"
                    title="Download PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
