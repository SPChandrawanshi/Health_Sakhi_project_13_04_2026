import React from 'react';
import { Calendar, Clock, Video, User, ShieldCheck, Search, Filter, ArrowRight, Activity } from 'lucide-react';

const GlobalAppointments = () => {
  const appointments = [
    { id: 'APT-901', time: '10:00 AM', user: 'Ananya Iyer', advisor: 'Dr. Sakshi', status: 'Live', type: 'Video' },
    { id: 'APT-902', time: '11:30 AM', user: 'Ritu Verma', advisor: 'Dr. Ramesh', status: 'Scheduled', type: 'Audio' },
    { id: 'APT-903', time: '02:00 PM', user: 'Sneha Patel', advisor: 'Nutritionist Priya', status: 'Scheduled', type: 'Video' },
    { id: 'APT-904', time: '04:30 PM', user: 'Kavita Singh', advisor: 'Dr. Sakshi', status: 'Review', type: 'Video' },
  ];

  return (
    <div className="space-y-10 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Consultation Master-View</h1>
          <p className="text-slate-500 font-medium">Monitoring all active and upcoming 1-on-1 wellness sessions across the platform.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-black/5 shadow-sm">
           <button className="px-6 py-2.5 bg-slate-100 text-slate-800 rounded-xl text-[10px] font-black uppercase tracking-widest">Day View</button>
           <button className="px-6 py-2.5 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-slate-800 transition-colors">Calendar Mode</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-wrap items-center gap-4">
               <div className="relative flex-1 min-w-[300px]">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input type="text" placeholder="Search by patient name, advisor or appointment ID..." className="w-full h-14 pl-12 pr-6 bg-white border border-black/5 rounded-2xl outline-none focus:ring-4 focus:ring-health-green/5 transition-all text-sm font-medium" />
               </div>
               <button className="h-14 px-6 bg-white border border-black/5 rounded-2xl flex items-center gap-2 text-sm font-bold text-slate-500 hover:bg-slate-50 transition-all">
                  <Filter size={18} /> Filters
               </button>
            </div>

            <div className="bg-white rounded-[3rem] border border-black/5 shadow-sm overflow-hidden">
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-black/5">
                        <tr>
                           <th className="px-8 py-6">ID & Schedule</th>
                           <th className="px-8 py-6">Participants</th>
                           <th className="px-8 py-6">Platform Mode</th>
                           <th className="px-8 py-6">Live Status</th>
                           <th className="px-8 py-6 text-right"></th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-black/5 text-sm">
                        {appointments.map((apt) => (
                           <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors group">
                              <td className="px-8 py-6">
                                 <p className="font-black text-slate-800 tracking-tight">{apt.id}</p>
                                 <div className="flex items-center gap-2 text-[10px] text-health-pink font-black uppercase tracking-widest mt-1">
                                    <Clock size={12} /> {apt.time} • Today
                                 </div>
                              </td>
                              <td className="px-8 py-6">
                                 <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">User:</span>
                                       <span className="font-bold text-slate-700">{apt.user}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expert:</span>
                                       <span className="font-bold text-slate-700">{apt.advisor}</span>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-8 py-6">
                                 <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl text-slate-500 w-fit">
                                    {apt.type === 'Video' ? <Video size={14} /> : <Activity size={14} />}
                                    <span className="text-[10px] font-black uppercase tracking-widest">{apt.type} Call</span>
                                 </div>
                              </td>
                              <td className="px-8 py-6">
                                 <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                    apt.status === 'Live' ? 'bg-health-green text-white animate-pulse' : 
                                    apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                                 }`}>
                                    {apt.status}
                                 </span>
                              </td>
                              <td className="px-8 py-6 text-right">
                                 <button className="p-2.5 text-slate-300 group-hover:text-slate-900 transition-colors">
                                    <ArrowRight size={20} />
                                 </button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         </div>

         {/* Sidebar Stats */}
         <div className="space-y-6">
            <h3 className="text-xl font-black text-slate-800 tracking-tight px-2">Operation Stats</h3>
            <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-2xl space-y-8">
               {[
                 { label: 'Live Sessions', val: '12', color: 'bg-green-500' },
                 { label: 'Remaining Today', val: '48', color: 'bg-blue-500' },
                 { label: 'Cancellations', val: '2', color: 'bg-red-500' },
               ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between group cursor-pointer">
                     <div>
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{item.label}</p>
                        <p className="text-3xl font-black tracking-tight">{item.val}</p>
                     </div>
                     <div className={`w-3 h-3 rounded-full ${item.color} group-hover:scale-150 transition-transform`}></div>
                  </div>
               ))}
               <div className="pt-6 border-t border-white/10">
                  <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                     Download Log Report
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default GlobalAppointments;
