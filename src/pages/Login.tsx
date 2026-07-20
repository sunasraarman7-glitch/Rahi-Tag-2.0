import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, QrCode, ArrowLeft, ShieldCheck, Lock, Eye } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAuthStore } from '../store/useAuthStore';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

export const Login: React.FC = () => {
  const { addToast } = useAppStore();
  const { isAuthenticated, isOnboarded, loading, setSimulatedAdminUser } = useAuthStore();
  const [isVerifying, setIsVerifying] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  const navigate = useNavigate();

  // Handle redirect if already signed in
  useEffect(() => {
    if (!loading && isAuthenticated) {
      // If simulated admin was set, navigate to admin
      if (adminEmail === 'sunasraarman7@gmail.com') {
        navigate('/admin', { replace: true });
        return;
      }
      if (isOnboarded) {
        navigate('/portal/dashboard', { replace: true });
      } else {
        navigate('/portal/onboarding', { replace: true });
      }
    }
  }, [isAuthenticated, isOnboarded, loading, navigate, adminEmail]);

  const handleGoogleLogin = async () => {
    setIsVerifying(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
      addToast('Authenticated successfully with Google.', 'success');
    } catch (err: any) {
      console.error('Google Sign-In Error:', err);
      addToast('Google authentication failed. Please try again.', 'error');
      setIsVerifying(false);
    }
  };

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmail === 'sunasraarman7@gmail.com' && adminPassword === 'Arman31012010') {
      setSimulatedAdminUser(adminEmail);
      addToast('Authenticated as Administrator. Welcome back!', 'success');
      navigate('/admin');
    } else {
      addToast('Invalid administrator credentials.', 'error');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden flex flex-col items-center justify-center bg-black">
      {/* Background Grids & Aurora */}
      <div className="absolute inset-0 grid-mesh opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-brand-blue/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#caa156]/4 blur-[100px] pointer-events-none" />

      <div className="max-w-md w-full px-6 relative z-10">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO MAIN SITE</span>
        </Link>

        {/* Login Box */}
        <div className="glass-card rounded-[32px] border-white/5 p-8 shadow-2xl bg-zinc-950/80 backdrop-blur-xl flex flex-col gap-8 relative overflow-hidden">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center gap-2">
            {/* Logo */}
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-gold p-[1px] shadow-lg mb-2">
              <div className="flex items-center justify-center w-full h-full bg-zinc-950 rounded-2xl">
                <Shield className="w-6 h-6 text-white" />
                <QrCode className="absolute w-3 h-3 text-[#e5c158]" strokeWidth={3} />
              </div>
            </div>
            
            <h1 className="text-xl md:text-2xl font-extrabold text-white">
              {isAdminLogin ? 'Rahi tag Admin BOS' : 'Rahi Guard Portal'}
            </h1>
            <p className="text-xs text-slate-400 max-w-[260px] leading-relaxed font-sans mt-1">
              {isAdminLogin 
                ? 'Authorized access only. Enter administrative keys to connect.'
                : 'Securely manage your active vehicle QR stickers and emergency profiles.'
              }
            </p>
          </div>

          {isAdminLogin ? (
            /* Admin Password inputs form */
            <form onSubmit={handleAdminLoginSubmit} className="flex flex-col gap-4 text-left">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Admin Email</label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#caa156]/50"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Master Key Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#caa156]/50"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white text-xs font-bold rounded-xl transition-all hover:scale-[1.01] shadow-indigo mt-2"
              >
                Sign In as Administrator
              </button>

              <button
                type="button"
                onClick={() => setIsAdminLogin(false)}
                className="w-full text-center text-[10px] text-slate-500 hover:text-slate-400 uppercase tracking-wider font-bold mt-1"
              >
                Go back to Customer Login
              </button>
            </form>
          ) : (
            <>
              {/* Security Features Bullet List */}
              <div className="flex flex-col gap-3.5 bg-white/2 p-5 rounded-2xl border border-white/5">
                <div className="flex gap-3 items-start">
                  <ShieldCheck className="w-4 h-4 text-brand-emerald mt-0.5" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-white uppercase">Google OAuth Security</span>
                    <span className="text-[9px] text-slate-500">Quick sign-in with your Google credentials.</span>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <Lock className="w-4 h-4 text-brand-blue-glow mt-0.5" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-white uppercase">Encrypted Profiles</span>
                    <span className="text-[9px] text-slate-500">Vehicles and emergency contact details are AES-256 encrypted.</span>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <Eye className="w-4 h-4 text-[#e5c158] mt-0.5" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-white uppercase">Privacy Anonymizer</span>
                    <span className="text-[9px] text-slate-500">Caller digits are completely masked during scans.</span>
                  </div>
                </div>
              </div>

              {/* Action Login Buttons */}
              <div className="flex flex-col gap-4">
                <button
                  onClick={handleGoogleLogin}
                  disabled={isVerifying || loading}
                  className="w-full py-4 bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold rounded-xl flex items-center justify-center gap-3 transition-all hover:scale-[1.01] shadow-xl disabled:opacity-50"
                >
                  {/* Google logo SVG */}
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-1.14 2.77-2.4 3.63v3.02h3.86c2.26-2.09 3.59-5.17 3.59-8.5z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-3.86-3.02c-1.08.72-2.45 1.16-4.1 1.16-3.15 0-5.81-2.13-6.76-4.99H1.304v3.12A11.97 11.97 0 0012 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.24 14.24a7.15 7.15 0 010-4.48V6.64H1.304a11.94 11.94 0 000 10.72l3.936-3.12z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.96 1.19 15.24 0 12 0 7.31 0 3.28 2.69 1.304 6.64l3.936 3.12c.95-2.86 3.61-4.99 6.76-4.99z"
                    />
                  </svg>
                  <span>{isVerifying ? 'Authenticating Profile...' : 'Continue with Google'}</span>
                </button>

                <button
                  onClick={() => setIsAdminLogin(true)}
                  className="w-full text-center text-[10px] text-slate-500 hover:text-slate-400 uppercase tracking-widest font-bold mt-1"
                >
                  — Administrator Login —
                </button>
              </div>
            </>
          )}

          {/* Footer Terms */}
          <div className="flex flex-col gap-2 border-t border-white/5 pt-5 text-center">
            <div className="flex justify-center gap-4 text-[9px] text-slate-500 font-bold uppercase tracking-wider">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span>&bull;</span>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <span>&bull;</span>
              <Link to="/support" className="hover:text-white transition-colors">Support Desk</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
