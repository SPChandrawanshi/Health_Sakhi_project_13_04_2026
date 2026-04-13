import React, { useState } from 'react';
import { Heart, ArrowRight, User, ShieldCheck, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('user'); // 'user', 'admin', 'affiliate'
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    if (email.includes('@') && email.includes('.')) {
      // Store the intended role in session/state for simulation
      sessionStorage.setItem('temp_role', role);
      navigate('/otp');
    }
  };

  const roles = [
    { id: 'user', name: 'Member', icon: User, color: 'text-health-green' },
    { id: 'advisor', name: 'Advisor', icon: Heart, color: 'text-health-pink' },
    { id: 'admin', name: 'Admin', icon: ShieldCheck, color: 'text-blue-500' },
    { id: 'affiliate', name: 'Partner', icon: Share2, color: 'text-orange-500' },
  ];

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-health-soft/40 relative overflow-hidden font-sans">
      {/* Abstract Background Decorations */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-health-green/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-health-pink/10 blur-[120px] rounded-full"></div>

      <div className="max-w-md w-full mx-4 relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-black/[0.03] border border-black/5">
          {/* Logo & Header */}
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-health-green rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-health-green/20">
              <Heart size={32} fill="currentColor" />
            </div>
            <h1 className="text-3xl font-extrabold text-health-dark mb-2 tracking-tight">HealthSakhi</h1>
            <p className="text-health-gray font-medium">Your trusted wellness companion</p>
          </div>

          {/* Role Selector Tabs */}
          <div className="flex bg-health-soft/50 p-1.5 rounded-2xl mb-10 border border-black/5">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all ${
                  role === r.id 
                    ? 'bg-white shadow-xl shadow-black/5 text-health-dark' 
                    : 'text-health-gray hover:text-health-dark'
                }`}
              >
                <r.icon size={18} className={role === r.id ? r.color : 'text-health-gray'} />
                <span className="text-[10px] font-bold uppercase tracking-widest">{r.name}</span>
              </button>
            ))}
          </div>

          {/* Login Form */}
          <form onSubmit={handleContinue} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-health-dark uppercase tracking-[0.2em] ml-1">
                Enter Email Address
              </label>
              <div className="relative group">
                <input 
                  type="email" 
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com" 
                  className="w-full h-14 px-6 rounded-2xl border-2 border-black/5 bg-health-soft/30 focus:bg-white focus:border-health-green focus:ring-8 focus:ring-health-green/5 outline-none transition-all text-sm font-bold tracking-wide"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={!email.includes('@') || !email.includes('.')}
              className="btn-primary w-full py-5 text-xl font-bold rounded-2xl shadow-2xl shadow-health-green/20 group disabled:grayscale disabled:opacity-50 disabled:shadow-none"
            >
              Continue
              <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="text-center pt-4">
              <p className="text-[10px] text-health-gray/60 leading-relaxed font-bold uppercase tracking-widest">
                By signing in, you agree to our <br /> 
                <span className="text-health-dark underline underline-offset-4 cursor-pointer">Terms of Service</span> & <span className="text-health-dark underline underline-offset-4 cursor-pointer">Privacy Policy</span>
              </p>
            </div>
          </form>
        </div>
      </div>
      
      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-health-gray/40 font-bold uppercase tracking-[0.4em] z-10 text-center w-full">
        Secure Wellness Portal
      </p>
    </div>
  );
};

export default LoginPage;
