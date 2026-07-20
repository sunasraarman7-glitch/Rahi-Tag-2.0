import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Printer, Truck, X, FileSpreadsheet
} from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';

interface OrderRecord {
  id: string;
  customerName: string;
  customerEmail: string;
  qty: number;
  amount: number;
  status: 'pending' | 'payment_verified' | 'printing' | 'dispatched' | 'delivered';
  courier: string;
  trackingNo: string;
  address: string;
  date: string;
}

export const OrderManager: React.FC = () => {
  const { simulatedRole, addAuditLog, addToast } = useAdminStore() as any;
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [showShipModal, setShowShipModal] = useState<string | null>(null);
  
  const [courierName, setCourierName] = useState('DTDC Express');
  const [trackingCode, setTrackingCode] = useState('');

  const [orders, setOrders] = useState<OrderRecord[]>([
    { id: 'ORD-8921', customerName: 'Rahul Sen', customerEmail: 'rahul@example.com', qty: 2, amount: 538, status: 'payment_verified', courier: '', trackingNo: '', address: 'Vasant Kunj, New Delhi, DL - 110070', date: '2026-07-11' },
    { id: 'ORD-8930', customerName: 'Vikram Mehta', customerEmail: 'vikram@mehta.com', qty: 1, amount: 299, status: 'delivered', courier: 'BlueDart', trackingNo: 'BD-8812903', address: 'Indiranagar, Bangalore, KA - 560038', date: '2026-07-09' },
    { id: 'ORD-8944', customerName: 'Rohan Sharma', customerEmail: 'rohan@sharma.in', qty: 5, amount: 1195, status: 'pending', courier: '', trackingNo: '', address: 'Andheri West, Mumbai, MH - 400053', date: '2026-07-08' }
  ]);

  const handleUpdateStatus = (id: string, nextStatus: OrderRecord['status']) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot modify orders.', 'error');
      return;
    }

    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        addAuditLog('Update Order Status', `Transitioned order ${id} status to ${nextStatus}`);
        addToast?.(`Order ${id} status updated to ${nextStatus}.`, 'success');
        
        if (selectedOrder?.id === id) {
          setSelectedOrder({ ...o, status: nextStatus });
        }
        
        return { ...o, status: nextStatus };
      }
      return o;
    }));
  };

  const handleAssignShipping = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot assign courier logs.', 'error');
      return;
    }

    if (!trackingCode) return;

    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        addAuditLog('Ship Order', `Shipped order ${id} via ${courierName} (Track: ${trackingCode})`);
        addToast?.(`Order ${id} shipped via ${courierName}.`, 'success');
        
        const updatedOrder: OrderRecord = {
          ...o,
          status: 'dispatched',
          courier: courierName,
          trackingNo: trackingCode
        };

        if (selectedOrder?.id === id) {
          setSelectedOrder(updatedOrder);
        }

        return updatedOrder;
      }
      return o;
    }));

    setShowShipModal(null);
    setTrackingCode('');
  };

  const filtered = orders.filter(o => {
    return o.id.toLowerCase().includes(search.toLowerCase()) ||
           o.customerName.toLowerCase().includes(search.toLowerCase()) ||
           o.status.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="flex flex-col gap-8 text-left font-sans relative min-h-screen bg-black">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight">Orders Operations</h1>
          <p className="text-xs text-slate-400">
            Verify retail payment triggers, assign logistics trackers, and download printable invoices.
          </p>
        </div>
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-950/40 p-4 rounded-2xl border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-2 bg-black px-3 py-2 rounded-xl border border-white/10 w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by order ID or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-xs text-white placeholder-slate-600 focus:outline-none w-full"
          />
        </div>

        <button 
          onClick={() => {
            addAuditLog('Export Orders', 'Exported full orders logs database to CSV format');
            addToast?.('Orders report downloaded.', 'info');
          }}
          className="px-3.5 py-2.5 bg-zinc-900/40 hover:bg-zinc-800/40 border border-white/10 rounded-xl text-xs text-slate-400 hover:text-white font-bold flex items-center gap-2 transition-colors"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Orders Table */}
      <div className="glass-card border border-white/10 rounded-3xl bg-zinc-950/40 overflow-hidden backdrop-blur-xl">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[9px] text-slate-500 font-bold uppercase tracking-wider bg-zinc-900/40">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Stickers Qty</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4">Logistics Tracking</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {filtered.map((ord) => (
                <tr 
                  key={ord.id} 
                  className="hover:bg-white/5 cursor-pointer transition-colors"
                  onClick={() => setSelectedOrder(ord)}
                >
                  <td className="p-4 font-mono font-bold text-white">{ord.id}</td>
                  <td className="p-4 text-slate-300 font-sans">{ord.customerName}</td>
                  <td className="p-4 font-bold text-slate-400">{ord.qty} Tags</td>
                  <td className="p-4 font-bold text-[#60a5fa]">₹{ord.amount}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                      ord.status === 'delivered' 
                        ? 'bg-brand-success/15 text-brand-success' 
                        : ord.status === 'pending'
                        ? 'bg-yellow-500/15 text-yellow-500 animate-pulse'
                        : 'bg-brand-blue/15 text-brand-blue-glow'
                    }`}>
                      {ord.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-[9px] text-slate-500">
                    {ord.trackingNo ? `${ord.courier} (${ord.trackingNo})` : 'Awaiting Dispatch'}
                  </td>
                  <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2 justify-end">
                      {ord.status === 'payment_verified' && (
                        <button
                          onClick={() => handleUpdateStatus(ord.id, 'printing')}
                          className="p-1.5 border border-brand-blue/20 hover:border-brand-blue/50 rounded-lg text-[#60a5fa] bg-brand-blue/5 transition-all text-[9px] font-bold uppercase tracking-wider"
                        >
                          Send to Print
                        </button>
                      )}
                      
                      {ord.status === 'printing' && (
                        <button
                          onClick={() => setShowShipModal(ord.id)}
                          className="p-1.5 border border-brand-purple/20 hover:border-brand-purple/50 rounded-lg text-brand-purple bg-brand-purple/5 transition-all flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider"
                        >
                          <Truck className="w-3.5 h-3.5" />
                          <span>Dispatch</span>
                        </button>
                      )}

                      {ord.status === 'dispatched' && (
                        <button
                          onClick={() => handleUpdateStatus(ord.id, 'delivered')}
                          className="p-1.5 border border-brand-success/20 hover:border-brand-success/50 rounded-lg text-brand-success bg-brand-success/5 transition-all text-[9px] font-bold uppercase tracking-wider"
                        >
                          Mark Delivered
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-out Invoice & Order Details panel */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black z-40 cursor-pointer"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-[460px] bg-zinc-950/60 border-l border-white/10 p-6 z-50 shadow-2xl flex flex-col justify-between backdrop-blur-2xl"
            >
              <div className="flex flex-col gap-6 text-left overflow-y-auto pr-1">
                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-bold text-brand-blue-glow uppercase tracking-wider">Order Operations</span>
                    <h2 className="text-lg font-black text-white">{selectedOrder.id}</h2>
                    <span className="text-[10px] text-slate-500 font-sans mt-0.5">Purchased on {selectedOrder.date}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedOrder(null)}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Workflow Status progression tracker */}
                <div className="flex flex-col gap-2">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Order Progress</span>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <button
                      onClick={() => handleUpdateStatus(selectedOrder.id, 'payment_verified')}
                      className={`py-2 rounded-lg border text-center font-bold ${
                        selectedOrder.status === 'payment_verified' ? 'border-brand-blue bg-brand-blue/10 text-brand-blue-glow' : 'border-white/5 text-slate-400'
                      }`}
                    >
                      Verify Payment
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedOrder.id, 'printing')}
                      className={`py-2 rounded-lg border text-center font-bold ${
                        selectedOrder.status === 'printing' ? 'border-brand-blue bg-brand-blue/10 text-brand-blue-glow' : 'border-white/5 text-slate-400'
                      }`}
                    >
                      Printing Queue
                    </button>
                  </div>
                </div>

                {/* Logistics */}
                <div className="bg-black/40 p-4 rounded-xl border border-white/10 flex flex-col gap-2 backdrop-blur-xl">
                  <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">Logistics Dispatch Parameters</span>
                  <div className="flex justify-between text-xs mt-1">
                    <span className="text-slate-400 font-medium">Carrier Partner</span>
                    <span className="text-white font-bold">{selectedOrder.courier || 'Awaiting assignment'}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400 font-medium">Tracking Code</span>
                    <span className="text-white font-mono">{selectedOrder.trackingNo || 'Not Shipped'}</span>
                  </div>
                </div>

                {/* Mini Printable Invoice Design */}
                <div className="border border-white/10 rounded-2xl bg-white p-5 text-slate-900 flex flex-col gap-4 font-sans text-xs">
                  <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] font-black tracking-tight text-slate-900">RAHI TAG INDIA</span>
                      <span className="text-[8px] text-slate-400 mt-0.5">GSTIN: 07AAACR8812A1ZX</span>
                    </div>
                    <span className="text-[9px] font-black text-slate-800 uppercase tracking-widest">{selectedOrder.id}</span>
                  </div>

                  <div className="flex flex-col gap-1 text-[9px] text-left">
                    <span className="text-slate-400 font-bold uppercase tracking-wider">Bill To:</span>
                    <span className="font-extrabold text-slate-800">{selectedOrder.customerName}</span>
                    <span className="text-slate-500 font-medium leading-relaxed">{selectedOrder.address}</span>
                  </div>

                  <div className="h-[1px] bg-slate-200 w-full" />

                  <div className="flex justify-between text-[10px] font-bold">
                    <span>Smart QR Stickers (x{selectedOrder.qty})</span>
                    <span>₹{selectedOrder.amount - 40}</span>
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-500">
                    <span>Tax (GST 18%)</span>
                    <span>₹40</span>
                  </div>

                  <div className="h-[1px] bg-slate-200 w-full" />

                  <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-200 pt-2">
                    <span>Total Amount Paid</span>
                    <span>₹{selectedOrder.amount}</span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="border-t border-white/10 pt-4 flex gap-3">
                <button
                  onClick={() => {
                    addAuditLog('Print Invoice', `Generated printable GST invoice document for order ${selectedOrder.id}`);
                    addToast?.('GST invoice printing simulated.', 'success');
                    setSelectedOrder(null);
                  }}
                  className="flex-1 py-3 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-xs font-bold text-slate-400 hover:text-white flex items-center justify-center gap-1.5 transition-all text-center"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Retail Invoice</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Assign Shipping Modal */}
      <AnimatePresence>
        {showShipModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950/60 border border-white/10 p-6 rounded-3xl max-w-sm w-full text-left backdrop-blur-2xl"
            >
              <div className="flex justify-between items-start border-b border-white/10 pb-3.5 mb-5">
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Assign Courier Dispatch</h3>
                <button 
                  onClick={() => setShowShipModal(null)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Courier Partner</label>
                  <select
                    value={courierName}
                    onChange={(e) => setCourierName(e.target.value)}
                    className="bg-zinc-900 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none"
                  >
                    <option value="DTDC Express">DTDC Express</option>
                    <option value="BlueDart Logistics">BlueDart Logistics</option>
                    <option value="Delhivery Express">Delhivery Express</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Tracking Number</label>
                  <input
                    type="text"
                    placeholder="e.g. TRK-881290"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    className="bg-slate-950 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => setShowShipModal(null)}
                    className="flex-1 py-2.5 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-bold text-slate-400 hover:text-white text-center"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleAssignShipping(showShipModal)}
                    className="flex-1 py-2.5 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-bold text-white rounded-xl text-center shadow-lg"
                  >
                    Confirm Dispatch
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
