import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Globe, Sun, Moon, Menu, X, ArrowRight, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAuthStore } from '../store/useAuthStore';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, language, setLanguage } = useAppStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { user, isAuthenticated } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (location.pathname === '/') {
        const sections = ['home', 'features', 'how-it-works', 'pricing', 'reviews', 'faq', 'contact'];
        const scrollPosition = window.scrollY + 120;
        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const top = el.offsetTop;
            if (scrollPosition >= top && scrollPosition < top + el.offsetHeight) {
              setActiveSection(section);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Features', id: 'features' },
    { name: 'How It Works', id: 'how-it-works' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full max-w-6xl rounded-2xl flex items-center justify-between pointer-events-auto transition-all duration-300 ${
          isScrolled
            ? 'py-3 px-5 bg-black/80 border border-white/5 backdrop-blur-xl shadow-2xl shadow-black/80'
            : 'py-4.5 px-6 bg-white/2 border border-white/5 backdrop-blur-md'
        }`}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-blue to-brand-gold flex items-center justify-center shadow-indigo transition-transform duration-300 group-hover:scale-105">
            <Shield className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-base tracking-tight text-white">
            RAHI <span className="text-[#e5c158] font-black">TAG</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === '/' && activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-200 rounded-lg ${
                  isActive
                    ? 'text-[#e5c158]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-[#caa156]/10 border border-[#caa156]/20 rounded-lg -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.name}
              </button>
            );
          })}
        </div>

        {/* Desktop Controls */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-800/80 text-zinc-400 hover:text-white hover:border-zinc-700 text-[11px] font-bold tracking-wider uppercase transition-all"
          >
            <Globe className="w-3.5 h-3.5" />
            {language === 'en' ? 'EN' : 'HI'}
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-zinc-800/80 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {isAuthenticated && user ? (
            <>
              <Link
                to={user.uid === 'admin_root' || user.email?.includes('admin') ? "/admin" : "/portal"}
                className="px-4 py-2 text-[13px] font-bold text-zinc-300 hover:text-white transition-all bg-white/5 border border-white/10 rounded-xl hover:bg-white/10"
              >
                {user.uid === 'admin_root' || user.email?.includes('admin') ? "Admin Panel" : "Client Portal"}
              </Link>
              <Link
                to="/portal/profile"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity border-l border-white/10 pl-3.5 ml-1.5 animate-fade-in"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-brand-blue to-brand-blue-hover p-[1px] shrink-0">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="avatar" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-zinc-900 rounded-full flex items-center justify-center font-bold text-[10px] text-brand-blue-glow">
                      {user.displayName ? user.displayName.substring(0, 2).toUpperCase() : 'US'}
                    </div>
                  )}
                </div>
                <span className="text-xs font-bold text-white max-w-[90px] truncate">
                  {user.displayName || 'My Account'}
                </span>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-[13px] font-semibold text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                Login
              </Link>

              <Link
                to="/order"
                className="btn-primary py-2.5 px-5 text-[13px] flex items-center gap-1.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white shadow-indigo hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]"
              >
                <Zap className="w-3.5 h-3.5" />
                Order Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          {isAuthenticated && user ? (
            <Link 
              to={user.uid === 'admin_root' || user.email?.includes('admin') ? "/admin" : "/portal"} 
              className="px-3 py-1.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white text-xs font-bold rounded-xl shadow-indigo shrink-0"
            >
              Portal
            </Link>
          ) : (
            <Link to="/order" className="btn-primary py-2 px-4 text-xs bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white">
              Order
            </Link>
          )}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg border border-zinc-800/80 text-zinc-400 hover:text-white transition-all bg-black/40"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[76px] left-4 right-4 bg-black/90 border border-white/5 rounded-2xl overflow-hidden shadow-2xl shadow-black/80 pointer-events-auto backdrop-blur-xl"
          >
            <div className="p-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="w-full text-left py-3 px-4 rounded-xl text-sm font-semibold text-zinc-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  {link.name}
                </button>
              ))}
            </div>
            <div className="h-px bg-white/5" />
            {isAuthenticated && user ? (
              <div className="p-4 flex flex-col gap-3">
                <Link
                  to={user.uid === 'admin_root' || user.email?.includes('admin') ? "/admin" : "/portal"}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-center text-sm font-bold text-white rounded-xl shadow-indigo"
                >
                  Client Portal
                </Link>
                <Link
                  to="/portal/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 border border-white/10 text-center text-sm font-bold text-zinc-300 rounded-xl hover:bg-white/5 flex items-center justify-center gap-2"
                >
                  <div className="w-5 h-5 rounded-full bg-zinc-800 p-[1px] shrink-0">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="avatar" className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-zinc-900 rounded-full flex items-center justify-center font-bold text-[8px] text-brand-blue-glow">
                        {user.displayName ? user.displayName.substring(0, 2).toUpperCase() : 'US'}
                      </div>
                    )}
                  </div>
                  <span>{user.displayName || 'My Account'}</span>
                </Link>
              </div>
            ) : (
              <div className="p-4 grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 rounded-xl text-sm font-semibold text-center text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 transition-all bg-black/40"
                >
                  Login
                </Link>
                <Link
                  to="/order"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-primary py-3 text-sm rounded-xl flex items-center justify-center gap-1.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white"
                >
                  <ArrowRight className="w-4 h-4" />
                  Get Protected
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
