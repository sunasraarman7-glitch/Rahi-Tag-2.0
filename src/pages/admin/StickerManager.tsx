import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  QrCode, Search, FileDown, Printer, Plus, X, 
  CheckCircle, ShieldAlert, Barcode
} from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';
import { RahiSticker } from '../../components/RahiSticker';

interface StickerRecord {
  id: string;
  material: string;
  plan: string;
  printStatus: 'printed' | 'queued';
  activationStatus: 'activated' | 'inactive' | 'blocked';
  scansCount: number;
  lastScan: string;
}

export const StickerManager: React.FC = () => {
  const { simulatedRole, addAuditLog, addToast } = useAdminStore() as any;
  const [search, setSearch] = useState('');
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [generateQty, setGenerateQty] = useState(5);
  const [previewSticker, setPreviewSticker] = useState<StickerRecord | null>(null);

  const [stickers, setStickers] = useState<StickerRecord[]>([
    { id: 'TAG-99-Z', material: 'Reflective Vinyl Waterproof', plan: 'Double Pack', printStatus: 'printed', activationStatus: 'activated', scansCount: 14, lastScan: '10 mins ago' },
    { id: 'TAG-44-X', material: 'Reflective Vinyl Waterproof', plan: 'Double Pack', printStatus: 'printed', activationStatus: 'activated', scansCount: 12, lastScan: '2 hours ago' },
    { id: 'TAG-12-P', material: 'Reflective Vinyl Waterproof', plan: 'Single Pack', printStatus: 'printed', activationStatus: 'inactive', scansCount: 0, lastScan: 'Never' },
    { id: 'TAG-88-M', material: 'Reflective Vinyl Waterproof', plan: 'Fleet Pack', printStatus: 'queued', activationStatus: 'inactive', scansCount: 0, lastScan: 'Never' }
  ]);

  const handleGenerateStickers = () => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot generate stickers.', 'error');
      return;
    }

    const newTags: StickerRecord[] = [];
    for (let i = 0; i < generateQty; i++) {
      const serial = `TAG-${Math.floor(10 + Math.random() * 89)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;
      newTags.push({
        id: serial,
        material: 'Reflective Vinyl Waterproof',
        plan: 'Custom Fleet Set',
        printStatus: 'queued',
        activationStatus: 'inactive',
        scansCount: 0,
        lastScan: 'Never'
      });
    }

    setStickers(prev => [...newTags, ...prev]);
    addAuditLog('Generate Stickers', `Bulk generated ${generateQty} inactive QR sticker codes`);
    addToast?.(`Successfully generated ${generateQty} sticker codes.`, 'success');
    setShowGenerateModal(false);
  };

  const handlePrintSticker = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot print stickers.', 'error');
      return;
    }

    setStickers(prev => prev.map(s => {
      if (s.id === id) {
        addAuditLog('Print Sticker', `Simulated thermal print dispatch command for QR sticker ${id}`);
        addToast?.(`Sticker ${id} sent to printing queue.`, 'success');
        return { ...s, printStatus: 'printed' };
      }
      return s;
    }));
  };

  const handleToggleActivation = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot toggle activations.', 'error');
      return;
    }

    setStickers(prev => prev.map(s => {
      if (s.id === id) {
        const nextStatus = s.activationStatus === 'activated' ? 'blocked' : 'activated';
        addAuditLog('Toggle Sticker Activation', `Changed sticker ${id} state to ${nextStatus}`);
        addToast?.(`Sticker ${id} status is now ${nextStatus}.`, 'success');
        return { ...s, activationStatus: nextStatus as any };
      }
      return s;
    }));
  };

  const filtered = stickers.filter(s => {
    return s.id.toLowerCase().includes(search.toLowerCase()) ||
           s.plan.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="flex flex-col gap-8 text-left font-sans relative min-h-screen bg-black">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight">QR Sticker Inventory</h1>
          <p className="text-xs text-slate-400">
            Generate active QR stickers batches, track printing queues, and block tags.
          </p>
        </div>
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-950/40 p-4 rounded-2xl border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-2 bg-black px-3 py-2 rounded-xl border border-white/10 w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by sticker ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-xs text-white placeholder-slate-600 focus:outline-none w-full"
          />
        </div>

        <button
          onClick={() => setShowGenerateModal(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Bulk Generate QR</span>
        </button>
      </div>

      {/* Stickers Table */}
      <div className="glass-card border border-white/10 rounded-3xl bg-zinc-950/40 overflow-hidden backdrop-blur-xl">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[9px] text-slate-500 font-bold uppercase tracking-wider bg-zinc-900/40">
                <th className="p-4">Sticker ID</th>
                <th className="p-4">Material Specification</th>
                <th className="p-4">Plan Package</th>
                <th className="p-4">Print Status</th>
                <th className="p-4">Active State</th>
                <th className="p-4">Hit Count</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {filtered.map((st) => (
                <tr key={st.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 font-mono font-bold text-white flex items-center gap-2">
                    <Barcode className="w-4 h-4 text-slate-400" />
                    <span>{st.id}</span>
                  </td>
                  <td className="p-4 text-slate-300 font-sans">{st.material}</td>
                  <td className="p-4 text-slate-400">{st.plan}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                      st.printStatus === 'printed' ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                    }`}>
                      {st.printStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                      st.activationStatus === 'activated' 
                        ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20' 
                        : st.activationStatus === 'blocked'
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                        : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                    }`}>
                      {st.activationStatus}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-white">{st.scansCount} scans</td>
                  <td className="p-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => setPreviewSticker(st)}
                        className="p-1.5 border border-white/10 hover:border-brand-blue/50 rounded-lg text-slate-400 hover:text-white bg-zinc-900 transition-all"
                        title="Preview Sticker"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handlePrintSticker(st.id)}
                        className="p-1.5 border border-white/10 hover:border-brand-emerald/50 rounded-lg text-slate-400 hover:text-white bg-zinc-900 transition-all disabled:opacity-30"
                        title="Send Print Command"
                        disabled={st.printStatus === 'printed'}
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleToggleActivation(st.id)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          st.activationStatus === 'activated'
                            ? 'border-red-500/20 hover:border-red-500/50 text-red-400 bg-red-500/5'
                            : 'border-brand-emerald/20 hover:border-brand-emerald/50 text-brand-emerald bg-brand-emerald/5'
                        }`}
                        title={st.activationStatus === 'activated' ? 'Block Sticker' : 'Activate Sticker'}
                      >
                        {st.activationStatus === 'activated' ? <ShieldAlert className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generate Stickers Modal */}
      <AnimatePresence>
        {showGenerateModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950/60 border border-white/10 p-6 rounded-3xl max-w-sm w-full text-left relative backdrop-blur-2xl"
            >
              <div className="flex justify-between items-start border-b border-white/10 pb-3.5 mb-5">
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Generate QR Codes</h3>
                <button 
                  onClick={() => setShowGenerateModal(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Generate a new batch of unique QR sticker IDs. Newly generated stickers will enter the printing queue in an inactive state.
                </p>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Quantity</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={generateQty}
                    onChange={(e) => setGenerateQty(parseInt(e.target.value))}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => setShowGenerateModal(false)}
                    className="flex-1 py-2.5 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-bold text-slate-400 hover:text-white text-center"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleGenerateStickers}
                    className="flex-1 py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl text-center shadow-indigo"
                  >
                    Generate Batch
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Preview Sticker QR Modal */}
      <AnimatePresence>
        {previewSticker && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950/60 border border-white/10 p-6 rounded-3xl max-w-sm w-full text-center flex flex-col items-center gap-4 relative backdrop-blur-2xl"
            >
              <div className="flex justify-between items-center w-full border-b border-white/10 pb-3">
                <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Sticker QR Preview</h3>
                <button 
                  onClick={() => setPreviewSticker(null)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Holographic Sticker Representation */}
              <div className="w-full my-4">
                <RahiSticker 
                  stickerId={previewSticker.id} 
                  vehicle="Assigned Vehicle" 
                  status={previewSticker.activationStatus === 'activated' ? 'active' : 'inactive'}
                  interactive={true} 
                  className="w-full"
                />
              </div>

              <div className="flex gap-2.5 w-full mt-2">
                <button
                  onClick={() => {
                    addAuditLog('Download Sticker QR', `Downloaded QR asset file for sticker ${previewSticker.id}`);
                    addToast?.('Sticker QR SVG downloaded.', 'success');
                    setPreviewSticker(null);
                  }}
                  className="flex-1 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-400 hover:text-white flex items-center justify-center gap-1.5 transition-all"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download SVG</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
