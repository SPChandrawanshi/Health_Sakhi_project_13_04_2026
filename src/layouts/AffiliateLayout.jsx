import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Link as LinkIcon, DollarSign, Image as ImageIcon, LogOut, Heart, Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';

const AffiliateLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/affiliate' },
    { name: 'Referral Links', icon: LinkIcon, path: '/affiliate/links' },
    { name: 'Earnings', icon: DollarSign, path: '/affiliate/earnings' },
    { name: 'Marketing Assets', icon: ImageIcon, path: '/affiliate/assets' },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem('temp_role');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="h-screen bg-slate-50 flex w-full font-sans overflow-hidden">
      <aside className="hidden lg:flex flex-col w-56 bg-slate-900 text-white flex-shrink-0 shadow-2xl">
        <div className="p-8 pb-4">
          <Link to="/" className="flex items-center gap-3">
             <div className="w-9 h-9 bg-health-green rounded-xl flex items-center justify-center">
                <Heart size={20} fill="currentColor" className="text-white" />
             </div>
             <div className="flex flex-col leading-none">
                <span className="font-bold text-lg leading-none tracking-tight">HealthSakhi</span>
                <span className="text-[10px] text-white/40 uppercase tracking-widest mt-1.5 font-bold">Partner Portal</span>
             </div>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-1.5 mt-8 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all ${
                isActive(item.path)
                  ? 'bg-health-green text-white shadow-xl shadow-health-green/20 scale-[1.02]'
                  : 'text-white/40 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={18} />
              <span className="text-sm">{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5 mt-auto">
          <button onClick={handleLogout} className="flex items-center gap-3 px-6 py-4 w-full rounded-2xl text-white/40 hover:text-white font-bold transition-all text-sm">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto custom-scrollbar relative">
        <header className="h-20 bg-white border-b border-black/5 sticky top-0 z-40 px-10 flex items-center justify-between shrink-0 shadow-sm">
           <div className="flex items-center gap-4">
              <button className="lg:hidden p-2 text-slate-800" onClick={() => setIsSidebarOpen(true)}><Menu size={24} /></button>
              <h2 className="font-bold text-slate-800 truncate tracking-tight">{navItems.find(i => isActive(i.path))?.name || 'Partner Workspace'}</h2>
           </div>
           <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                 <p className="text-xs font-bold text-slate-800 leading-none">Marketing Partner</p>
                 <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">Gold Tier</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center border border-black/5 overflow-hidden">
                 <img src="https://ui-avatars.com/api/?name=Partner&background=0f172a&color=fff" alt="" />
              </div>
           </div>
        </header>
        <main className="flex-1 p-8 lg:p-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AffiliateLayout;
