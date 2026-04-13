import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Search, BookOpen, MessageSquare, Calendar, User, LogOut, Heart, Bell, ChevronRight, PlayCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

const UserLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', icon: Home, path: '/app' },
    { name: 'Explore', icon: Search, path: '/app/explore' },
    { name: 'My Learning', icon: PlayCircle, path: '/app/learning' },
    { name: 'Books', icon: BookOpen, path: '/app/books' },
    { name: 'AI Sakhi', icon: MessageSquare, path: '/app/ai-sakhi' },
    { name: 'Advisor Sessions', icon: Calendar, path: '/app/sessions' },
    { name: 'Profile & Settings', icon: User, path: '/app/profile' },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem('temp_role');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="h-screen bg-health-soft/30 flex w-full font-sans overflow-hidden">
      {/* Sidebar - w-56 as requested */}
      <aside className="hidden lg:flex flex-col w-56 bg-white border-r border-black/5 flex-shrink-0 shadow-2xl shadow-black/[0.02]">
        <div className="p-8 pb-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-health-green rounded-2xl flex items-center justify-center text-white shadow-lg shadow-health-green/20">
              <Heart size={24} fill="currentColor" />
            </div>
            <span className="text-xl font-bold text-health-dark">HealthSakhi</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-8 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all ${
                isActive(item.path)
                  ? 'bg-health-green text-white shadow-xl shadow-health-green/20 scale-[1.02]'
                  : 'text-health-gray hover:bg-health-green/5 hover:text-health-green'
              }`}
            >
              <item.icon size={18} strokeWidth={isActive(item.path) ? 2.5 : 2} />
              <span className="text-sm">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 pt-0 border-t border-black/5 mt-auto">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-6 py-4 w-full rounded-2xl text-red-500 font-bold hover:bg-red-50 transition-all active:scale-95 text-sm"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto custom-scrollbar relative">
        <header className="h-20 bg-white/70 backdrop-blur-xl border-b border-black/5 sticky top-0 z-40 px-6 md:px-10 flex items-center justify-between shrink-0">
           <div className="flex items-center gap-4">
             <button className="lg:hidden p-2 text-health-dark" onClick={() => setIsSidebarOpen(true)}>
               <Menu size={24} />
             </button>
             <div className="flex items-center gap-2 text-xs font-bold text-health-gray">
                <span>HealthSakhi</span>
                <ChevronRight size={14} />
                <span className="text-health-dark">{navItems.find(i => isActive(i.path))?.name || 'Dashboard'}</span>
             </div>
           </div>

           <div className="flex items-center gap-4">
              <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-health-soft rounded-xl text-xs font-bold text-health-gray hover:bg-white border border-transparent hover:border-black/5 transition-all">
                <Search size={14} />
                Search anything...
              </button>
              <button className="p-2.5 text-health-gray relative">
                <Bell size={20} />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-health-pink rounded-full border-2 border-white"></span>
              </button>
              <Link to="/app/profile" className="w-10 h-10 rounded-xl overflow-hidden border border-black/5 shadow-sm">
                 <img src="https://ui-avatars.com/api/?name=User&background=6BCB77&color=fff" alt="" />
              </Link>
           </div>
        </header>

        <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar (Drawer) */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
           <div className="absolute top-0 left-0 bottom-0 w-72 bg-white flex flex-col p-8 animate-in slide-in-from-left duration-500 rounded-r-[2.5rem]">
              <div className="flex items-center justify-between mb-10">
                 <Link to="/" className="flex items-center gap-3">
                    <Heart size={24} className="text-health-green" fill="currentColor" />
                    <span className="text-xl font-bold">HealthSakhi</span>
                 </Link>
                 <button onClick={() => setIsSidebarOpen(false)}><X size={20} /></button>
              </div>
              <nav className="flex-1 space-y-2">
                 {navItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold ${
                        isActive(item.path) ? 'bg-health-green text-white shadow-xl' : 'text-health-gray'
                      }`}
                    >
                      <item.icon size={18} />
                      {item.name}
                    </Link>
                 ))}
              </nav>
              <button onClick={handleLogout} className="mt-auto flex items-center gap-3 px-6 py-4 text-red-500 font-bold">
                 <LogOut size={18} />
                 Sign Out
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default UserLayout;
