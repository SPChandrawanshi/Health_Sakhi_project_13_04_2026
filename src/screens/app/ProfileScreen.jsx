import React from 'react';
import { Settings, CreditCard, History, Bookmark, LogOut, ChevronRight, Shield, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileScreen = () => {
  const navigate = useNavigate();

  const menuItems = [
    { title: 'Watch History', icon: History, color: 'text-blue-500 bg-blue-50' },
    { title: 'Saved Content', icon: Bookmark, color: 'text-purple-500 bg-purple-50' },
    { title: 'Subscription & Billing', icon: CreditCard, color: 'text-orange-500 bg-orange-50' },
    { title: 'Account Settings', icon: Settings, color: 'text-health-gray bg-health-soft' },
    { title: 'Privacy & Security', icon: Shield, color: 'text-green-500 bg-green-50' },
  ];

  return (
    <div className="space-y-8 pb-20">
      {/* Profile Header */}
      <div className="relative">
        <div className="h-32 bg-gradient-to-r from-health-green/20 to-health-pink/20 rounded-[2.5rem] mb-12"></div>
        <div className="absolute -bottom-6 left-8 flex items-end gap-6">
          <div className="w-24 h-24 rounded-[2rem] bg-white p-1 shadow-xl">
             <img 
               src="https://ui-avatars.com/api/?name=Kiaan+Priya&background=6BCB77&color=fff" 
               alt="User Avatar" 
               className="w-full h-full rounded-[1.8rem] object-cover"
             />
          </div>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-health-dark leading-tight">Kiaan Priya</h1>
            <p className="text-health-gray text-sm font-medium">Joined April 2026 • Wellness Pro Member</p>
          </div>
        </div>
      </div>

      {/* Membership Card */}
      <div className="bg-health-dark p-8 rounded-[2.5rem] relative overflow-hidden group">
         <div className="relative z-10">
            <div className="flex items-center gap-2 text-health-green font-bold text-xs uppercase tracking-[0.2em] mb-4">
               <Award size={16} />
               <span>PREMIUM MEMBERSHIP</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Annual Wellness Pass</h2>
            <p className="text-white/60 text-sm mb-6">Valid until April 20, 2027</p>
            <div className="flex items-center gap-4">
               <button className="bg-health-green text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-health-green/20">Manage Plan</button>
               <span className="text-white/40 text-xs">₹8,999/year</span>
            </div>
         </div>
         {/* Decorative S shape */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-health-green/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-health-green/20 transition-all duration-700"></div>
      </div>

      {/* Menu List */}
      <div className="space-y-3">
        {menuItems.map((item) => (
          <button 
            key={item.title}
            className="w-full card p-5 flex items-center justify-between group hover:border-health-green/20"
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                <item.icon size={20} />
              </div>
              <span className="font-bold text-health-dark group-hover:text-health-green transition-colors">{item.title}</span>
            </div>
            <ChevronRight size={20} className="text-health-gray group-hover:translate-x-1 transition-transform" />
          </button>
        ))}
      </div>

      {/* Log Out */}
      <div className="pt-4">
        <button 
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center gap-2 p-5 rounded-[2rem] border-2 border-red-50 text-red-500 font-bold hover:bg-red-50 transition-all active:scale-95"
        >
          <LogOut size={20} />
          Sign Out of HealthSakhi
        </button>
      </div>

      {/* Version Info */}
      <p className="text-center text-[10px] text-health-gray font-medium tracking-widest uppercase py-8 opacity-50">
        HealthSakhi Version 1.0.4 • Proudly Indian 🇮🇳
      </p>
    </div>
  );
};

export default ProfileScreen;
