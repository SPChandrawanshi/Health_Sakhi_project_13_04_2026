import React from 'react';
import { BarChart2, TrendingUp, Users, DollarSign, ArrowUpRight, ArrowDownRight, Activity, PieChart } from 'lucide-react';

const SystemAnalytics = () => {
  return (
    <div className="space-y-10 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Business Intelligence</h1>
          <p className="text-slate-500 font-medium">Real-time meta-analysis of HealthSakhi's growth and revenue metrics.</p>
        </div>
        <div className="flex gap-3">
           <button className="px-6 py-3 bg-white border border-black/5 text-slate-700 font-bold rounded-xl text-xs uppercase tracking-widest flex items-center gap-2">
             Custom Range
           </button>
           <button className="px-6 py-3 bg-slate-900 text-white font-black rounded-xl text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl">
             Export Data
           </button>
        </div>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Annual Revenue', val: '₹4.2M', growth: '+22%', up: true, icon: DollarSign, color: 'text-green-500' },
          { label: 'Active Subscriptions', val: '12,840', growth: '+12%', up: true, icon: Users, color: 'text-blue-500' },
          { label: 'CAC (Avg)', val: '₹420', growth: '-5%', up: true, icon: Activity, color: 'text-purple-500' },
          { label: 'Churn Rate', val: '2.4%', growth: '+0.2%', up: false, icon: ArrowDownRight, color: 'text-red-500' },
        ].map((m, i) => (
          <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-black/5 shadow-sm">
             <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center ${m.color}`}>
                   <m.icon size={20} />
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-black uppercase ${m.up ? 'text-green-500' : 'text-red-500'}`}>
                   {m.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {m.growth}
                </div>
             </div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{m.label}</p>
             <p className="text-2xl font-black text-slate-900 tracking-tight">{m.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Growth Chart Placeholder */}
         <div className="bg-white p-10 rounded-[3rem] border border-black/5 shadow-sm space-y-8">
            <div className="flex items-center justify-between">
               <h2 className="text-xl font-black text-slate-800 tracking-tight">User Acquisition (Last 12 Months)</h2>
               <div className="flex gap-2">
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full bg-health-green"></div>
                     <span className="text-[10px] font-bold text-slate-400">Paid</span>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                     <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                     <span className="text-[10px] font-bold text-slate-400">Trial</span>
                  </div>
               </div>
            </div>
            <div className="h-64 flex items-end justify-between gap-4 px-2">
               {[40, 60, 45, 90, 65, 80, 50, 70, 85, 95, 75, 100].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                     <div className="w-full flex flex-col gap-1 items-end">
                        <div className="w-full bg-health-green rounded-t-lg group-hover:brightness-110 transition-all shadow-lg shadow-health-green/10" style={{ height: `${h}%` }}></div>
                        <div className="w-full bg-slate-100 rounded-b-lg" style={{ height: `${Math.max(20, 100-h)}%` }}></div>
                     </div>
                     <span className="text-[10px] font-bold text-slate-300">M{i+1}</span>
                  </div>
               ))}
            </div>
         </div>

         {/* Module Performance */}
         <div className="bg-white p-10 rounded-[3rem] border border-black/5 shadow-sm">
            <h2 className="text-xl font-black text-slate-800 tracking-tight mb-8">Revenue by Module</h2>
            <div className="space-y-6">
               {[
                 { label: 'Women Health', val: '45%', color: 'bg-pink-500' },
                 { label: 'Diabetes Care', val: '22%', color: 'bg-health-green' },
                 { label: 'Senior Wellness', val: '18%', color: 'bg-blue-500' },
                 { label: 'Other Content', val: '15%', color: 'bg-slate-300' },
               ].map((item, i) => (
                  <div key={i} className="space-y-3">
                     <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                        <span className="text-slate-500">{item.label}</span>
                        <span className="text-slate-900">{item.val} Share</span>
                     </div>
                     <div className="h-4 w-full bg-slate-50 rounded-full overflow-hidden flex shadow-inner">
                        <div className={`h-full ${item.color} shadow-lg`} style={{ width: item.val }}></div>
                     </div>
                  </div>
               ))}
            </div>
            <div className="mt-10 pt-10 border-t border-black/5 flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                     <PieChart size={20} />
                  </div>
                  <p className="text-xs font-bold text-slate-400">Detailed Categorical Breakdown</p>
               </div>
               <button className="text-xs font-black text-health-green uppercase tracking-widest">Full Report <ArrowUpRight size={14} className="inline ml-1" /></button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default SystemAnalytics;
