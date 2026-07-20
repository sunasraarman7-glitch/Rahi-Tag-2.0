import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Activity, Users, Car, QrCode, ShoppingBag, DollarSign, BarChart2, 
  LifeBuoy, Settings, ShieldAlert, LogOut, ChevronDown
} from 'lucide-react';
import { useAdminStore, type AdminRole } from '../../store/useAdminStore';
import { useAuthStore } from '../../store/useAuthStore';

export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { simulatedRole, setRole } = useAdminStore();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Overview', path: '/admin', icon: <Activity className="w-4 h-4" /> },
    { label: 'Analytics', path: '/admin/analytics', icon: <BarChart2 className="w-4 h-4" /> },
    { label: 'Customers', path: '/admin/customers', icon: <Users className="w-4 h-4" /> },
    { label: 'Vehicles', path: '/admin/vehicles', icon: <Car className="w-4 h-4" /> },
    { label: 'QR Stickers', path: '/admin/stickers', icon: <QrCode className="w-4 h-4" /> },
    { label: 'Orders', path: '/admin/orders', icon: <ShoppingBag className="w-4 h-4" /> },
    { label: 'Pricing & CMS', path: '/admin/pricing', icon: <DollarSign className="w-4 h-4" /> },
    { label: 'Support Tickets', path: '/admin/support', icon: <LifeBuoy className="w-4 h-4" /> },
    { label: 'Audit & Settings', path: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const roleLabels: Record<AdminRole, string> = {
    owner: 'Owner (Root)',
    super_admin: 'Super Admin',
    admin: 'Admin Operations',
    support: 'Support Desk',
    printing: 'Printing Unit',
    dispatch: 'Dispatch Queue',
    readonly: 'Read Only'
  };

  const roleColors: Record<AdminRole, string> = {
    owner: 'bg-red-500/10 text-red-400 border-red-500/20',
    super_admin: 'bg-brand-blue/10 text-[#60a5fa] border-brand-blue/20',
    admin: 'bg-brand-blue/10 text-white border-brand-blue/20',
    support: 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/20',
    printing: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    dispatch: 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20',
    readonly: 'bg-zinc-800 text-zinc-400 border-zinc-700'
  };

  return (
    <div className="min-h-screen bg-black text-slate-200 flex font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-zinc-950/40 border-r border-white/5 flex flex-col justify-between hidden md:flex shrink-0 backdrop-blur-xl">
        <div className="flex flex-col gap-6 p-5">
          {/* Logo */}
          <div className="flex items-center gap-2.5 border-b border-white/5 pb-5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-gold flex items-center justify-center text-white font-extrabold shadow-lg">
              RT
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-black tracking-tight text-white leading-none">RAHI TAG</span>
              <span className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest mt-1">Enterprise BOS</span>
            </div>
          </div>

          {/* Tester Role Switcher Dashboard Widget */}
          <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-white/5 flex flex-col gap-2 text-left relative overflow-hidden backdrop-blur-xl">
            <div className="flex justify-between items-center text-[7.5px] font-bold text-slate-500 uppercase tracking-wider">
              <span>Simulated Role</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-ping" />
            </div>

            <div className="relative">
              <select
                value={simulatedRole}
                onChange={(e) => setRole(e.target.value as AdminRole)}
                className={`w-full py-1.5 px-3 rounded-lg border text-[10px] font-bold uppercase tracking-wider bg-zinc-950 focus:outline-none cursor-pointer text-center appearance-none ${roleColors[simulatedRole]}`}
              >
                {Object.entries(roleLabels).map(([role, label]) => (
                  <option key={role} value={role} className="bg-zinc-950 text-slate-300 text-left">
                    {label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-slate-500">
                <ChevronDown className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1 text-left">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-3 transition-all ${
                    isActive 
                      ? 'bg-brand-blue/15 border border-brand-blue/20 text-[#60a5fa] shadow-indigo' 
                      : 'text-slate-400 border border-transparent hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Account profile */}
        <div className="p-5 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="w-8 h-8 rounded-full bg-brand-blue/20 flex items-center justify-center border border-brand-blue/30 text-brand-blue-glow font-bold text-xs">
              {user?.displayName ? user.displayName.substring(0, 2).toUpperCase() : 'AD'}
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-white truncate max-w-[120px]">
                {user?.displayName || 'Simulated Admin'}
              </span>
              <span className="text-[8px] text-slate-500 uppercase tracking-widest font-extrabold">
                {simulatedRole}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden relative bg-black">
        
        {/* Top Header Bar for Mobile viewports */}
        <header className="md:hidden px-6 py-4 bg-zinc-950/40 border-b border-white/5 flex items-center justify-between backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-r from-brand-blue to-brand-gold flex items-center justify-center text-white font-extrabold">
              RT
            </div>
            <span className="text-xs font-black tracking-tight text-white leading-none">RAHI BOS</span>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={simulatedRole}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className={`py-1 px-2.5 rounded-lg border text-[9px] font-bold uppercase bg-zinc-950 focus:outline-none ${roleColors[simulatedRole]}`}
            >
              {Object.entries(roleLabels).map(([role, label]) => (
                <option key={role} value={role}>{label}</option>
              ))}
            </select>
          </div>
        </header>

        {/* Access Warning Banner if not owner/admin */}
        {simulatedRole === 'readonly' && (
          <div className="bg-yellow-500/10 border-b border-yellow-500/20 px-6 py-2 flex items-center justify-center gap-2 text-yellow-500 text-[10px] font-bold uppercase tracking-wider relative z-20">
            <ShieldAlert className="w-4 h-4 animate-bounce" />
            <span>Read-Only mode: Switch role in the sidebar to modify settings, activate stickers, or process checkouts.</span>
          </div>
        )}

        {/* Render Active Sub-Page Dashboard viewports */}
        <main className="flex-grow p-6 md:p-8 overflow-y-auto bg-black">
          <Outlet />
        </main>
      </div>

    </div>
  );
};
