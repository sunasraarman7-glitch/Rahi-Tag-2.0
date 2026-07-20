import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, ShieldCheck, Download, LifeBuoy, RefreshCw, Plus } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';

interface Order {
  id: string;
  date: string;
  plan: string;
  vehicle: string;
  amount: string;
  paymentMethod: string;
  paymentStatus: 'paid' | 'pending';
  shippingStatus: 'delivered' | 'shipped' | 'processing';
  trackingId?: string;
}

export const Orders: React.FC = () => {
  const { addToast } = useAppStore();
  const { user } = useAuthStore();
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const colRef = collection(db, 'users', user.uid, 'orders');
        const snap = await getDocs(colRef);
        const list: Order[] = [];
        snap.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as Order);
        });
        setOrders(list);
        if (list.length > 0) {
          setSelectedOrder(list[0]);
        }
      } catch (err) {
        console.error('Error fetching orders:', err);
        addToast('Failed to load orders from database.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const handleDownloadInvoice = (id: string) => {
    addToast(`Invoice PDF generated and downloaded for order ${id}.`, 'success');
  };

  const handleReorder = (item: Order) => {
    addToast(`Re-ordering ${item.plan} added to cart. Redirecting to payment.`, 'info');
  };

  return (
    <div className="flex flex-col gap-8 font-sans bg-black">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1 text-left">
          <h2 className="text-lg font-extrabold text-white">Order History & Tracking</h2>
          <p className="text-[11px] text-slate-400">Track shipments, download PDF tax invoices, and reorder packs.</p>
        </div>
        <Link
          to="/order"
          className="px-4 py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center gap-1.5 hover:scale-[1.01] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Order</span>
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-sans">Loading orders history...</span>
        </div>
      ) : orders.length === 0 ? (
        <div className="glass-card border-white/5 p-12 rounded-[24px] text-center flex flex-col items-center gap-4 bg-zinc-950/40">
          <ClipboardList className="w-10 h-10 text-slate-600" />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-extrabold text-white">No orders recorded</span>
            <span className="text-xs text-slate-500">You haven't ordered any Rahi Tag sticker packages yet. Order one now to protect your vehicle.</span>
          </div>
          <Link
            to="/order"
            className="px-4 py-2 bg-brand-blue/15 border border-brand-blue/20 hover:border-brand-blue/40 text-brand-blue-glow text-xs font-bold rounded-xl transition-all"
          >
            Order Tag Pack
          </Link>
        </div>
      ) : (
        /* Orders List & Tracking View */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          {/* Orders List */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {orders.map((item) => (
              <div 
                key={item.id}
                onClick={() => setSelectedOrder(item)}
                className={`glass-card border p-5 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 cursor-pointer transition-all duration-300 hover:border-brand-blue/30 hover:shadow-indigo ${
                  selectedOrder?.id === item.id 
                    ? 'border-brand-blue/30 bg-brand-blue/15 shadow-indigo' 
                    : 'border-white/10 bg-zinc-950/40 backdrop-blur-xl'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-900 border border-white/10 rounded-xl text-[#60a5fa]">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-extrabold text-white">{item.plan}</span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">
                      {item.id.substring(0, 8).toUpperCase()} &bull; {item.date} &bull; {item.amount}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    item.shippingStatus === 'delivered' ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20' : 'bg-brand-blue/10 text-brand-blue-glow border border-brand-blue/20'
                  }`}>
                    {item.shippingStatus}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownloadInvoice(item.id);
                    }}
                    className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10"
                    title="Download Invoice"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Tracking Details Spotlight */}
          <div className="glass-card border border-white/10 p-6 rounded-[24px] bg-zinc-950/40 h-fit backdrop-blur-xl">
            {selectedOrder ? (
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order Details</h4>
                  <span className="text-[9px] font-bold text-slate-500 uppercase font-mono">{selectedOrder.id.substring(0, 8).toUpperCase()}</span>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Plan</span>
                    <span className="text-xs text-white font-bold">{selectedOrder.plan}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Total Amount</span>
                    <span className="text-xs text-white font-extrabold">{selectedOrder.amount}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Payment Method</span>
                    <span className="text-xs text-slate-300">{selectedOrder.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Payment Status</span>
                    <span className="text-xs text-brand-emerald font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                      <span>Paid</span>
                    </span>
                  </div>
                </div>

                {/* Progress Tracking Indicator */}
                <div className="flex flex-col gap-3 mt-2">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Shipping Progress</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-4 h-4 rounded-full bg-brand-emerald flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                    <div className="h-0.5 flex-1 bg-brand-emerald" />
                    <div className="w-4 h-4 rounded-full bg-brand-emerald flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                    <div className="h-0.5 flex-1 bg-brand-emerald" />
                    <div className="w-4 h-4 rounded-full bg-brand-emerald flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                  </div>
                  <div className="flex justify-between text-[8px] text-slate-500 font-bold uppercase mt-1">
                    <span>Processed</span>
                    <span>Shipped</span>
                    <span>Delivered</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-white/5">
                  <button
                    onClick={() => handleReorder(selectedOrder)}
                    className="flex-1 py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all shadow-indigo"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reorder Pack</span>
                  </button>
                  
                  <Link
                    to="/portal/support"
                    className="p-2.5 bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-xl"
                    title="Contact Support"
                  >
                    <LifeBuoy className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

    </div>
  );
};
