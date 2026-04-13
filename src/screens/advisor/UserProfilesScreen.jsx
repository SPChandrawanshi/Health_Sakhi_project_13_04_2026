import React from 'react';
import { Search, Filter, MessageSquare, Calendar, ChevronRight, UserCheck, Activity } from 'lucide-react';

const UserProfilesScreen = () => {
  const sisters = [
    { id: 'HS-4821', name: 'Ananya Iyer', age: 28, condition: 'PCOD Management', lastSync: '2h ago', status: 'Active', adherence: 85 },
    { id: 'HS-4822', name: 'Ritu Verma', age: 42, condition: 'Menopause Journey', lastSync: '1d ago', status: 'Follow-up', adherence: 60 },
    { id: 'HS-4823', name: 'Sneha Patel', age: 31, condition: 'Pregnancy Care', lastSync: '5m ago', status: 'Active', adherence: 92 },
    { id: 'HS-4824', name: 'Kavita Singh', age: 25, condition: 'Stress & Anxiety', lastSync: '3d ago', status: 'Idle', adherence: 40 },
  ];

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Sisters under your care</h1>
          <p className="text-slate-500 font-medium">Review health history and engagement metrics for your assigned users.</p>
        </div>
        <div className="flex bg-slate-900 text-white p-1 rounded-2xl shadow-xl">
           <button className="px-6 py-2.5 bg-health-green text-white rounded-xl text-xs font-black uppercase tracking-widest">Active List</button>
           <button className="px-6 py-2.5 text-white/50 hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-colors">Archive</button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[300px]">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
           <input type="text" placeholder="Search by name, ID or health condition..." className="w-full h-14 pl-12 pr-6 bg-white border border-black/5 rounded-2xl outline-none focus:border-health-green focus:ring-4 focus:ring-health-green/5 transition-all text-sm font-medium shadow-sm" />
        </div>
        <button className="h-14 px-6 bg-white border border-black/5 rounded-2xl flex items-center gap-2 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
           <Filter size={18} /> Filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {sisters.map((sister) => (
          <div key={sister.id} className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-black/5 shadow-sm hover:shadow-xl hover:shadow-black/[0.02] transition-all group relative overflow-hidden">
             <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 border border-black/5 group-hover:bg-health-green group-hover:text-white transition-all group-hover:scale-105 duration-500">
                   <UserCheck size={28} />
                </div>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{sister.id}</p>
                      <h3 className="text-lg font-black text-slate-800 tracking-tight hover:text-health-green transition-colors cursor-pointer">{sister.name}</h3>
                      <p className="text-xs font-bold text-slate-500 mt-1">{sister.age} Years • {sister.condition}</p>
                   </div>
                   
                   <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                        <span>Adherence</span>
                        <span className="text-slate-800">{sister.adherence}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-1000 ${sister.adherence > 80 ? 'bg-health-green' : sister.adherence > 50 ? 'bg-orange-400' : 'bg-red-400'}`} style={{ width: `${sister.adherence}%` }}></div>
                      </div>
                   </div>

                   <div className="text-center md:text-left">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                      <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                         sister.status === 'Active' ? 'bg-green-100 text-green-600' : 
                         sister.status === 'Follow-up' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                         {sister.status}
                      </span>
                   </div>

                   <div className="flex items-center justify-center md:justify-end gap-3">
                      <button className="p-3 bg-health-soft text-health-dark rounded-xl hover:bg-health-green hover:text-white transition-all shadow-sm">
                         <MessageSquare size={18} />
                      </button>
                      <button className="p-3 bg-health-soft text-health-dark rounded-xl hover:bg-health-green hover:text-white transition-all shadow-sm">
                         <Calendar size={18} />
                      </button>
                      <button className="p-3 bg-slate-900 text-white rounded-xl hover:bg-black transition-all shadow-xl shadow-slate-900/10 active:scale-95 ml-2">
                         <ChevronRight size={18} />
                      </button>
                   </div>
                </div>
             </div>
             
             {/* Decorative Background Icon */}
             <Activity size={100} className="absolute -bottom-6 -right-6 text-slate-500/5 rotate-12 group-hover:scale-110 transition-transform duration-700" />
          </div>
        ))}
      </div>
      
      <div className="bg-slate-50 p-6 rounded-[2rem] border border-dashed border-slate-200 text-center">
         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">End of assigned rotation • Check global list for new requests</p>
      </div>
    </div>
  );
};

export default UserProfilesScreen;
