import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowRight, Mail, Phone, MapPin, ExternalLink, Share2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const Footer: React.FC = () => {
  const { addToast } = useAppStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    addToast('Subscribed! Welcome to the Rahi community.', 'success');
    setEmail('');
  };

  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-black overflow-hidden">
      {/* Subtle BG glows */}
      <div className="absolute -top-32 left-1/4 w-80 h-80 rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

      {/* ── Pre-footer CTA Band ── */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3 text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-black text-white leading-tight">
              Ready to Protect Your{' '}
              <span className="text-[#e5c158] glow-amber">Vehicle?</span>
            </h3>
            <p className="text-zinc-400 text-base max-w-lg">
              Join 1,200+ smart vehicle owners across India. One-time fee, lifetime protection.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <Link to="/order" className="btn-primary px-8 py-3.5 text-sm whitespace-nowrap bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white shadow-indigo hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
              Order Now <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="btn-ghost px-7 py-3.5 text-sm whitespace-nowrap bg-white/5 border-white/5 hover:border-[#caa156]/40 hover:text-[#e5c158]"
            >
              Customer Portal
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-14">

          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2.5 self-start group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-gold flex items-center justify-center shadow-indigo transition-transform group-hover:scale-105">
                <Shield className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                RAHI <span className="text-[#e5c158] font-black">TAG</span>
              </span>
            </Link>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              India's first smart QR vehicle protection system. Protecting thousands of vehicles across the country with anonymous, secure technology.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-3">
              <a href="mailto:support@rahi.security" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group">
                <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-zinc-500 group-hover:border-[#caa156]/30 group-hover:text-[#e5c158] transition-all">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">support@rahi.security</span>
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group">
                <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-zinc-500 group-hover:border-[#caa156]/30 group-hover:text-[#e5c158] transition-all">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">+91 98765 43210</span>
              </a>
              <div className="flex items-center gap-3 text-zinc-500">
                <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">Vasant Kunj, New Delhi</span>
              </div>
            </div>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/5 border border-white/5 rounded-xl py-2.5 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#caa156]/40 transition-all min-w-0"
                required
              />
              <button
                type="submit"
                className="btn-primary py-2.5 px-4 rounded-xl text-xs flex-shrink-0 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white shadow-indigo"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Product Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-200">Product</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Features', href: '/#features' },
                { label: 'How It Works', href: '/#how-it-works' },
                { label: 'Pricing', href: '/#pricing' },
                { label: 'Order a Tag', href: '/order' },
                { label: 'Track Order', href: '/portal/orders' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-zinc-400 hover:text-[#e5c158] transition-colors hover:translate-x-1 inline-block transition-transform">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-200">Resources</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'FAQs', href: '/#faq' },
                { label: 'Contact Us', href: '/#contact' },
                { label: 'Support Center', href: '/portal/support' },
                { label: 'System Status', href: '/maintenance' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-zinc-400 hover:text-[#e5c158] transition-colors hover:translate-x-1 inline-block transition-transform">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-200">Legal</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Refund Policy', href: '/refund' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-zinc-400 hover:text-[#e5c158] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-xs text-zinc-600">
            <span>© {year} Rahi Technologies Pvt. Ltd. All rights reserved.</span>
            <span className="hidden sm:inline">·</span>
            <Link to="/login" className="hover:text-zinc-400 transition-colors">Admin Login</Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:border-[#caa156]/30 transition-all"
              aria-label="Instagram"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:border-[#caa156]/30 transition-all"
              aria-label="Twitter"
            >
              <Share2 className="w-3.5 h-3.5" />
            </a>
            <div className="flex items-center gap-2 ml-2 pl-3 border-l border-white/5">
              <div className="w-2 h-2 rounded-full bg-brand-emerald shadow-[0_0_6px_#10b981]" />
              <span className="text-[10px] text-zinc-500 font-semibold">All Systems Operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
