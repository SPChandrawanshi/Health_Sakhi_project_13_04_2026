import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, BookOpen, User, Bell, Menu, X, Heart, LogOut, Search, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', icon: Home, path: '/app' },
    { name: 'Content', icon: Heart, path: '/app/content' },
    { name: 'Books', icon: BookOpen, path: '/app/books' },
    { name: 'Profile', icon: User, path: '/app/profile' },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem('temp_role');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  // Get current page title for breadcrumb
  const getCurrentTitle = () => {
    const item = navItems.find(i => i.path === location.pathname);
    return item ? item.name : 'Wellness Explorer';
  };

  return (
    <div className="min-h-screen bg-health-soft/30 flex w-full font-sans overflow-x-hidden">
      {/* Sidebar for Desktop - Reduced Width from w-72 to w-64 */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-black/5 sticky top-0 h-screen shadow-2xl shadow-black/[0.02]">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-health-green rounded-xl flex items-center justify-center text-white shadow-lg shadow-health-green/20">
              <Heart size={18} fill="currentColor" />
            </div>
            <span className="text-xl font-bold text-health-dark">HealthSakhi</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1.5 mt-4">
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

        <div className="p-4 space-y-3">
          <div className="bg-health-dark text-white p-4 rounded-3xl relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-[10px] font-bold text-health-green uppercase tracking-widest mb-1">Status</p>
              <p className="text-xs font-bold">Wellness Pro</p>
            </div>
            <Heart size={48} className="absolute -bottom-2 -right-2 text-white/5 rotate-12 group-hover:scale-110 transition-transform" />
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-5 py-3.5 w-full rounded-2xl text-red-500 font-bold hover:bg-red-50 transition-all active:scale-95 text-sm"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Simplified Header */}
        <header className="h-16 bg-white/70 backdrop-blur-xl border-b border-black/5 sticky top-0 z-40 px-6 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 text-health-dark"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            
            <div className="hidden sm:flex items-center gap-2 text-xs">
               <span className="text-health-gray font-medium">App</span>
               <ChevronRight size={14} className="text-health-gray/30" />
               <span className="text-health-dark font-bold">{getCurrentTitle()}</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-sm mx-6">
             <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-health-gray" size={16} />
                <input 
                  type="text" 
                  placeholder="Ask Sakhi..." 
                  className="w-full h-10 pl-10 pr-4 bg-health-soft/50 rounded-xl border border-transparent focus:bg-white focus:border-health-green focus:ring-4 focus:ring-health-green/5 outline-none transition-all text-sm font-medium"
                />
             </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="p-2 text-health-gray hover:text-health-green relative transition-all group">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-health-pink rounded-full border-2 border-white"></span>
            </button>
            <Link 
              to="/app/profile" 
              className="flex items-center gap-2 p-1 pr-3 bg-health-soft/50 rounded-2xl hover:bg-white border border-black/5 transition-all"
            >
              <div className="w-8 h-8 rounded-xl bg-health-green text-white flex items-center justify-center font-bold text-sm shadow-md shadow-health-green/10">
                <img src="https://ui-avatars.com/api/?name=Kiaan+Priya&background=6BCB77&color=fff" alt="User" />
              </div>
              <span className="hidden md:block text-[10px] font-bold text-health-dark uppercase tracking-widest">Kiaan Priya</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>

        {/* Mobile Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-black/5 h-16 px-4 flex items-center justify-between z-50">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex-1 flex flex-col items-center gap-1 transition-all py-1 ${
                isActive(item.path) ? 'text-health-green' : 'text-health-gray'
              }`}
            >
              <item.icon size={20} strokeWidth={isActive(item.path) ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Drawer */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[100] md:hidden animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="absolute top-0 left-0 bottom-0 w-[80%] max-w-xs bg-white flex flex-col p-6 animate-in slide-in-from-left duration-500 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-health-green rounded-xl flex items-center justify-center text-white shadow-lg shadow-health-green/20">
                  <Heart size={18} fill="currentColor" />
                </div>
                <span className="text-xl font-bold text-health-dark">HealthSakhi</span>
              </Link>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="p-2 bg-health-soft rounded-lg text-health-gray"
              >
                <X size={20} />
              </button>
            </div>
            
            <nav className="flex-1 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all ${
                    isActive(item.path)
                      ? 'bg-health-green text-white shadow-xl shadow-health-green/20'
                      : 'text-health-gray hover:bg-health-soft'
                  }`}
                >
                  <item.icon size={18} />
                  {item.name}
                </Link>
              ))}
            </nav>

            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-6 py-4 w-full rounded-2xl text-red-500 font-bold hover:bg-red-50 transition-all active:scale-95 text-sm mt-auto"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppLayout;
