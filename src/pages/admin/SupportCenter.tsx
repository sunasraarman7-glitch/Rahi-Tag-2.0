import React, { useState } from 'react';
import { 
  LifeBuoy, Send, Clipboard
} from 'lucide-react';
import { useAdminStore, type SupportTicket } from '../../store/useAdminStore';

export const SupportCenter: React.FC = () => {
  const { simulatedRole, tickets, updateTicketStatus, replyToTicket, addTicketInternalNote, assignTicket, addToast } = useAdminStore() as any;
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  
  const [replyText, setReplyText] = useState('');
  const [noteText, setNoteText] = useState('');
  const assigneeName = 'Ananya Sharma';

  const handleSendReply = () => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot reply to tickets.', 'error');
      return;
    }

    if (!selectedTicket || !replyText) return;
    
    replyToTicket(selectedTicket.id, replyText);
    
    // Update local state copy to render chat thread updates
    const updatedMsgs = [...selectedTicket.messages, { sender: 'support' as const, text: replyText, time: new Date().toISOString() }];
    setSelectedTicket({ ...selectedTicket, messages: updatedMsgs, status: 'pending' });

    setReplyText('');
    addToast?.('Reply sent successfully.', 'success');
  };

  const handleSaveInternalNote = () => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot save internal notes.', 'error');
      return;
    }

    if (!selectedTicket || !noteText) return;

    addTicketInternalNote(selectedTicket.id, noteText);
    setSelectedTicket({ ...selectedTicket, internalNotes: noteText });

    setNoteText('');
    addToast?.('Internal note updated.', 'success');
  };

  const handleUpdateTicketStatus = (id: string, status: SupportTicket['status']) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot update ticket status.', 'error');
      return;
    }

    updateTicketStatus(id, status);
    if (selectedTicket?.id === id) {
      setSelectedTicket({ ...selectedTicket, status });
    }
    addToast?.(`Ticket status changed to ${status}.`, 'success');
  };

  const handleAssignStaff = (id: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot assign tickets.', 'error');
      return;
    }

    assignTicket(id, assigneeName);
    if (selectedTicket?.id === id) {
      setSelectedTicket({ ...selectedTicket, assignedTo: assigneeName });
    }
    addToast?.(`Ticket assigned to ${assigneeName}.`, 'success');
  };

  const categoryLabels = {
    delivery: 'Delivery Issue',
    activation: 'Activation Failure',
    account: 'Account settings',
    border: 'Billing & Payments',
    billing: 'Billing & Payments'
  };

  const priorityColors = {
    low: 'bg-slate-800 text-slate-400 border-slate-700',
    medium: 'bg-brand-blue/15 text-brand-blue-glow border-brand-blue/30',
    high: 'bg-yellow-500/15 text-yellow-500 border-yellow-500/30',
    urgent: 'bg-brand-danger/15 text-brand-danger border-brand-danger/30 animate-pulse'
  };

  const statusColors = {
    open: 'bg-yellow-500/15 text-yellow-500 border-yellow-500/30',
    pending: 'bg-brand-blue/15 text-brand-blue-glow border-brand-blue/30',
    resolved: 'bg-brand-success/15 text-brand-success border-brand-success/30',
    closed: 'bg-slate-800 text-slate-500 border-slate-700'
  };

  return (
    <div className="flex flex-col gap-8 text-left font-sans relative min-h-screen bg-black text-slate-200">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight">Support Desk Center</h1>
          <p className="text-xs text-slate-400">
            Audit customer complaints, coordinate resolution priorities, and update status workflows.
          </p>
        </div>
      </div>

      {/* Split layout: Left is Ticket list, Right is Ticket chat detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Tickets Queue list */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest px-2">Ticket Inflow Queue</h3>
          
          <div className="flex flex-col gap-3.5">
            {tickets.map((tkt: SupportTicket) => (
              <div
                key={tkt.id}
                onClick={() => setSelectedTicket(tkt)}
                className={`p-5 rounded-2xl border text-left flex flex-col gap-3 cursor-pointer transition-all duration-300 ${
                  selectedTicket?.id === tkt.id
                    ? 'border-brand-blue/35 bg-brand-blue/15 shadow-indigo'
                    : 'border-white/10 bg-zinc-950/40 hover:border-white/20 backdrop-blur-xl'
                }`}
              >
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-mono font-bold text-slate-500">{tkt.id}</span>
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 rounded border text-[8px] font-extrabold uppercase ${priorityColors[tkt.priority]}`}>
                      {tkt.priority}
                    </span>
                    <span className={`px-2 py-0.5 rounded border text-[8px] font-extrabold uppercase ${statusColors[tkt.status]}`}>
                      {tkt.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <h4 className="text-xs font-extrabold text-white truncate">{tkt.subject}</h4>
                  <span className="text-[9px] text-slate-500 font-sans">{tkt.customerName} &bull; {categoryLabels[tkt.category]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Conversation viewport */}
        <div className="lg:col-span-7">
          {selectedTicket ? (
            <div className="glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col justify-between h-full min-h-[460px] hover:border-brand-blue/20 transition-all duration-300">
              
              {/* Ticket Top bar metadata */}
              <div className="flex justify-between items-start border-b border-white/5 pb-4 mb-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-slate-500">{selectedTicket.id}</span>
                    <span className="text-[9px] font-extrabold text-slate-400 bg-white/5 px-2 py-0.5 rounded uppercase tracking-wider">
                      {categoryLabels[selectedTicket.category]}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-white leading-snug">{selectedTicket.subject}</h3>
                  <div className="flex items-center gap-2 mt-1 text-[8.5px] text-slate-500 font-medium">
                    <span>Assigned to: {selectedTicket.assignedTo || 'Unassigned'}</span>
                    {!selectedTicket.assignedTo && (
                      <button
                        onClick={() => handleAssignStaff(selectedTicket.id)}
                        className="font-extrabold uppercase text-brand-blue-glow hover:text-white"
                      >
                        [Assign Ananya]
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <select
                    value={selectedTicket.status}
                    onChange={(e) => handleUpdateTicketStatus(selectedTicket.id, e.target.value as any)}
                    className="bg-zinc-900 border border-white/10 rounded-xl px-2.5 py-1.5 text-[9px] font-bold text-slate-400 focus:outline-none uppercase tracking-wider"
                  >
                    <option value="open">Open</option>
                    <option value="pending">Pending</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              {/* Chat Thread */}
              <div className="flex-grow flex flex-col gap-4 overflow-y-auto max-h-[220px] mb-4 pr-1">
                {selectedTicket.messages.map((msg, idx) => {
                  const isSupport = msg.sender === 'support';
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col gap-1.5 max-w-[80%] ${isSupport ? 'ml-auto text-right items-end' : 'text-left items-start'}`}
                    >
                      <span className="text-[7.5px] text-slate-500 font-bold uppercase tracking-wider">
                        {isSupport ? 'Support Agent' : selectedTicket.customerName}
                      </span>
                      <div className={`p-3 rounded-2xl text-xs font-medium font-sans leading-relaxed ${
                        isSupport 
                          ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white rounded-tr-none' 
                          : 'bg-zinc-900 border border-white/10 text-slate-200 rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Internal Notepad Memo */}
              <div className="bg-black/40 p-4 rounded-xl border border-white/10 text-left mb-4 flex flex-col gap-2.5 backdrop-blur-xl">
                <span className="text-[8.5px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Clipboard className="w-3.5 h-3.5" />
                  <span>Internal Staff Memo Note</span>
                </span>
                
                <p className="text-[9.5px] text-slate-400 italic">
                  {selectedTicket.internalNotes || 'No internal memos saved for this ticket.'}
                </p>

                <div className="flex gap-2 mt-1">
                  <input
                    type="text"
                    placeholder="Type note to append..."
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="bg-slate-900 border border-white/10 rounded-lg py-1 px-3 text-[10px] text-white focus:outline-none w-full"
                  />
                  <button
                    onClick={handleSaveInternalNote}
                    className="px-3 py-1 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-[9px] font-bold text-white hover:bg-slate-900 transition-all shrink-0"
                  >
                    Save Note
                  </button>
                </div>
              </div>

              {/* Reply Input Box */}
              <div className="flex gap-3 border-t border-white/10 pt-4">
                <input
                  type="text"
                  placeholder="Type support reply message..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none w-full backdrop-blur-xl"
                />
                <button
                  onClick={handleSendReply}
                  className="p-3.5 bg-gradient-to-r from-brand-blue to-brand-purple text-white rounded-xl shadow-lg hover:scale-105 transition-transform"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : (
            <div className="glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/20 flex flex-col items-center justify-center h-full min-h-[460px] text-slate-500 backdrop-blur-xl">
              <LifeBuoy className="w-10 h-10 mb-3 animate-spin-slow" />
              <span className="text-xs font-bold uppercase tracking-wider">Select a support ticket to begin triage</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
