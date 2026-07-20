import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, LifeBuoy, FileText, Settings, ShieldQuestion, Send } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export const Support: React.FC = () => {
  const { addToast } = useAppStore();
  const [ticketQuery, setTicketQuery] = useState('');
  const [ticketCategory, setTicketCategory] = useState('activation');

  const handleTicketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketQuery.trim()) return;
    try {
      const ticketRef = await addDoc(collection(db, 'support_tickets'), {
        category: ticketCategory,
        query: ticketQuery,
        status: 'open',
        timestamp: new Date().toISOString()
      });
      addToast(`Support ticket logged successfully! Ticket ID: ${ticketRef.id.substring(0, 7).toUpperCase()}`, 'success');
      setTicketQuery('');
    } catch (err: any) {
      addToast('Failed to submit support ticket. Please try again.', 'error');
      console.error('Firestore Ticket Error:', err);
    }
  };

  const supportTopics = [
    {
      icon: <Settings className="w-5 h-5 text-brand-blue-glow" />,
      title: "Tag Activation Guide",
      desc: "Detailed instructions on registering your tag and linking your vehicle plate details in 30 seconds."
    },
    {
      icon: <ShieldQuestion className="w-5 h-5 text-brand-purple" />,
      title: "Privacy & Anonymization",
      desc: "Learn about how Rahi handles calls, shields caller numbers, and protects databases."
    },
    {
      icon: <FileText className="w-5 h-5 text-brand-cyan" />,
      title: "Billing & Subscriptions",
      desc: "Understand the one-time purchase billing rules. Free lifetime routing services with no subscription."
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden flex flex-col items-center">
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-full px-6 relative z-10">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO MAIN SITE</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Support Topics lists */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="p-3 bg-brand-blue/5 border border-brand-blue/15 rounded-2xl text-brand-blue-glow w-fit mb-2">
                <LifeBuoy className="w-6 h-6 animate-pulse" />
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white">Rahi Citizen Care</h1>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Browse our help articles or log a direct support ticket. Our team is available 24/7.
              </p>
            </div>

            <div className="flex flex-col gap-4 mt-4">
              {supportTopics.map((topic, idx) => (
                <div key={idx} className="glass-card rounded-2xl border-white/5 p-5 flex gap-4 items-start hover:-translate-y-0.5 transition-all">
                  <div className="p-3 bg-slate-900 border border-white/5 rounded-xl">
                    {topic.icon}
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-bold text-white leading-snug">{topic.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{topic.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Submit Support Ticket Form */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl border-white/10 p-6 shadow-2xl bg-slate-950/80 backdrop-blur-xl h-full flex flex-col gap-5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 border-b border-white/5 pb-3">
                Log a Support Ticket
              </h3>

              <form onSubmit={handleTicketSubmit} className="flex-1 flex flex-col gap-4 justify-between">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Category</label>
                    <select
                      value={ticketCategory}
                      onChange={(e) => setTicketCategory(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                    >
                      <option value="activation">Tag Activation Support</option>
                      <option value="replacement">Replacement Sticker Claim</option>
                      <option value="billing">Billing & Payment Query</option>
                      <option value="business">Fleet & Dealer Sales</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Describe the issue</label>
                    <textarea
                      placeholder="e.g. My tag was damaged in shipping. Or I am not receiving notifications..."
                      value={ticketQuery}
                      onChange={(e) => setTicketQuery(e.target.value)}
                      rows={5}
                      className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-brand-blue/50 focus:ring-1 focus:ring-brand-blue/50 transition-all resize-none"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-bold text-white rounded-xl shadow-lg transition-all"
                >
                  <span>Submit Ticket</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
