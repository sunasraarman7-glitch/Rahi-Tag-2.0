import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Car, QrCode, ClipboardList, Contact, Bell, 
  Gift, LifeBuoy, CreditCard, User, Settings, ShieldCheck, 
  LogOut, Menu, X, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export const PortalLayout: React.FC = () => {
  const { user, isAuthenticated, isOnboarded, loading, logout } = useAuthStore();
  
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();

  // Route Guard Checks
  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        navigate('/login', { replace: true });
      } else if (!isOnboarded && location.pathname !== '/portal/onboarding') {
        navigate('/portal/onboarding', { replace: true });
      } else if (isOnboarded && location.pathname === '/portal/onboarding') {
        navigate('/portal/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, isOnboarded, loading, location.pathname, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Checking Authorization...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  // Onboarding wizard has no layout shell
  if (location.pathname === '/portal/onboarding') {
    return (
      <div className="min-h-screen bg-black">
        <Outlet />
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard', path: '/portal/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'My Vehicles', path: '/portal/vehicles', icon: <Car className="w-4 h-4" /> },
    { name: 'My Stickers', path: '/portal/stickers', icon: <QrCode className="w-4 h-4" /> },
    { name: 'Orders', path: '/portal/orders', icon: <ClipboardList className="w-4 h-4" /> },
    { name: 'Emergency Contacts', path: '/portal/contacts', icon: <Contact className="w-4 h-4" /> },
    { name: 'Notifications', path: '/portal/notifications', icon: <Bell className="w-4 h-4" /> },
    { name: 'Referral Program', path: '/portal/referral', icon: <Gift className="w-4 h-4" /> },
    { name: 'Support Center', path: '/portal/support', icon: <LifeBuoy className="w-4 h-4" /> },
    { name: 'Billing', path: '/portal/billing', icon: <CreditCard className="w-4 h-4" /> },
    { name: 'Profile', path: '/portal/profile', icon: <User className="w-4 h-4" /> },
    { name: 'Settings', path: '/portal/settings', icon: <Settings className="w-4 h-4" /> },
    { name: 'Security', path: '/portal/security', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const getPageTitle = () => {
    const activeItem = menuItems.find(item => location.pathname === item.path);
    return activeItem ? activeItem.name : 'Rahi Portal';
  };

  return (
    <div className="min-h-screen bg-black flex flex-col md:flex-row overflow-hidden font-sans text-slate-200">
      
      {/* Sidebar - Desktop collapsible */}
      <aside 
        className={`hidden md:flex flex-col justify-between bg-zinc-950/40 border-r border-white/5 p-4 transition-all duration-300 relative z-30 h-screen backdrop-blur-xl shrink-0 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex flex-col gap-8">
          {/* Header Branding */}
          <div className="flex items-center justify-between px-2">
            {!isCollapsed && (
              <Link to="/portal/dashboard" className="flex items-center gap-2.5 group">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-gold p-[1px]">
                  <div className="flex items-center justify-center w-full h-full bg-black rounded-lg">
                    <ShieldCheck className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
                <span className="font-bold text-sm tracking-wider text-white">
                  RAHI <span className="text-[#e5c158] font-extrabold">PORTAL</span>
                </span>
              </Link>
            )}
            
            {isCollapsed && (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-gold p-[1px]">
                <div className="flex items-center justify-center w-full h-full bg-black rounded-lg">
                  <ShieldCheck className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            )}
            
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-lg border border-white/5 text-slate-500 hover:text-white bg-white/5 hover:bg-white/10"
              aria-label="Collapse sidebar"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Nav Items */}
          <nav className="flex flex-col gap-1 overflow-y-auto max-h-[70vh] pr-1">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative ${
                    isActive 
                      ? 'text-[#60a5fa] bg-brand-blue/15 border border-brand-blue/20 shadow-indigo' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <span className={`${isActive ? 'text-[#60a5fa]' : 'text-slate-500'}`}>{item.icon}</span>
                  {!isCollapsed && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Logout */}
        <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all border border-transparent"
            title={isCollapsed ? "Logout" : undefined}
          >
            <LogOut className="w-4 h-4" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Top Navbar Header */}
      <header className="md:hidden bg-zinc-950 border-b border-white/5 p-4 flex justify-between items-center z-30">
        <Link to="/portal/dashboard" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-gold p-[1px]">
            <div className="flex items-center justify-center w-full h-full bg-black rounded-lg">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
          <span className="font-bold text-sm tracking-wider text-white">RAHI</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link to="/portal/notifications" className="relative p-2 rounded-full border border-white/5 text-slate-400 bg-white/5">
            <Bell className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-full border border-white/5 text-slate-400 bg-white/5"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 200 }}
            className="fixed inset-y-0 right-0 w-64 bg-zinc-950 border-l border-white/5 z-40 p-6 flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-slate-500">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="flex flex-col gap-1 overflow-y-auto max-h-[70vh]">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-bold text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all mt-6"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Workspace Frame */}
      <div className="flex-grow flex flex-col overflow-hidden h-screen bg-black">
        
        {/* Desktop Top Header */}
        <header className="hidden md:flex justify-between items-center px-8 py-5 border-b border-white/5 bg-zinc-950/40 relative z-20 backdrop-blur-xl">
          <h1 className="text-sm font-black text-white tracking-wide uppercase font-sans">
            {getPageTitle()}
          </h1>

          <div className="flex items-center gap-4">
            {/* Notification bell badge */}
            <Link to="/portal/notifications" className="relative p-2 rounded-full border border-white/5 text-slate-400 hover:text-white bg-white/5 transition-all">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-blue shadow-[0_0_4px_#2563eb]" />
            </Link>

            <div className="h-4 w-[1px] bg-white/10" />

            {/* Profile Avatar */}
            <Link to="/portal/profile" className="flex items-center gap-2 group">
              {user?.photoURL ? (
                <img src={user.photoURL} alt="profile" className="w-7 h-7 rounded-full border border-brand-blue/30" />
              ) : (
                <div className="w-7 h-7 rounded-full bg-white/5 border border-white/5 flex items-center justify-center font-bold text-xs text-brand-blue-glow">
                  {user?.displayName?.substring(0, 2).toUpperCase() || 'US'}
                </div>
              )}
              <span className="text-xs font-bold text-slate-400 group-hover:text-white transition-colors">
                {user?.displayName || 'User'}
              </span>
            </Link>
          </div>
        </header>

        {/* Content Scroll Viewport */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-black relative z-10 pb-20 md:pb-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
