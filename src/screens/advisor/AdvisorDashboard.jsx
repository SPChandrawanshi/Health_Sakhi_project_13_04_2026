import React from 'react';
import { Calendar, Users, DollarSign, Clock, TrendingUp, CheckCircle } from 'lucide-react';

const AdvisorDashboard = () => {
  const stats = [
    { name: 'Total Sessions', value: '142', icon: CheckCircle, color: 'text-green-500' },
    { name: 'Upcoming Calls', value: '8', icon: Calendar, color: 'text-blue-500' },
    { name: 'Total Earnings', value: '₹54,200', icon: DollarSign, color: 'text-orange-500' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back, Dr. Sakshi.</h1>
          <p className="text-slate-500 font-medium">Here's what's happening with your appointments today.</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-black/5 shadow-sm">
           <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold">Today</button>
           <button className="px-4 py-2 text-slate-400 rounded-lg text-xs font-bold hover:text-slate-600 transition-colors">This Week</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-sm relative overflow-hidden group hover:shadow-xl hover:shadow-black/[0.02] transition-all">
            <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center ${stat.color} mb-6`}>
               <stat.icon size={24} />
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.name}</p>
            <p className="text-4xl font-black text-slate-900 tracking-tight">{stat.value}</p>
            <div className="mt-4 flex items-center gap-2 text-green-500 text-xs font-bold">
               <TrendingUp size={14} />
               <span>+12% from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Appointments */}
        <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-sm overflow-hidden">
           <div className="p-8 border-b border-black/5 flex items-center justify-between">
              <h2 className="font-bold text-slate-800 tracking-tight">Upcoming Calls</h2>
              <button className="text-xs font-bold text-health-green hover:underline">View All</button>
           </div>
           <div className="divide-y divide-black/5">
              {[
                { name: 'Priya Sharma', time: '10:30 AM', topic: 'PCOD Consultation', type: 'Video' },
                { name: 'Kiaan Patel', time: '02:00 PM', topic: 'Diet Planning', type: 'Audio' },
                { name: 'Ananya Iyer', time: '04:30 PM', topic: 'Follow-up', type: 'Video' },
              ].map((apt, i) => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                         {apt.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                         <p className="font-bold text-slate-800 text-sm">{apt.name}</p>
                         <p className="text-[11px] text-slate-400 font-medium">{apt.topic}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="font-black text-slate-900 text-xs uppercase tracking-widest">{apt.time}</p>
                      <button className="mt-2 px-4 py-1.5 bg-health-green text-white text-[10px] font-black rounded-lg uppercase tracking-widest">Join Call</button>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Recent Performance */}
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-xl font-bold mb-8">Performance Snapshot</h2>
              <div className="space-y-6">
                 {[
                   { label: 'Patient Satisfaction', val: '98%', color: 'bg-green-400' },
                   { label: 'Completion Rate', val: '92%', color: 'bg-blue-400' },
                   { label: 'Avg. Rating', val: '4.9/5', color: 'bg-yellow-400' }
                 ].map((bar, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-white/50">
                         <span>{bar.label}</span>
                         <span className="text-white">{bar.val}</span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                         <div className={`h-full ${bar.color}`} style={{ width: bar.val.includes('%') ? bar.val : '95%' }}></div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           <Clock size={120} className="absolute -bottom-8 -right-8 text-white/5 -rotate-12" />
        </div>
      </div>
    </div>
  );
};

export default AdvisorDashboard;
