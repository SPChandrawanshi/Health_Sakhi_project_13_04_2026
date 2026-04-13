import React from 'react';
import { LayoutDashboard, Users, CheckCircle, TrendingUp, Link as LinkIcon, DollarSign, ArrowRight } from 'lucide-react';

const AffiliateDashboard = () => {
  return (
    <div className="space-y-10 font-sans">
      <div className="bg-slate-900 text-white p-10 md:p-14 rounded-[3.5rem] relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex py-1.5 px-3 bg-health-green/20 text-health-green rounded-lg text-[10px] font-black uppercase tracking-widest border border-health-green/20">
               Direct Partner Performance
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none">
              Your impact is <span className="text-health-green">Growing.</span>
            </h1>
            <p className="text-white/50 text-lg leading-relaxed max-w-md">
              Shared HealthSakhi with our sisters and track your commission growth in real-time.
            </p>
            <div className="flex gap-4">
               <button className="px-8 py-4 bg-health-green text-white font-black rounded-2xl text-xs uppercase tracking-widest hover:brightness-110 shadow-xl shadow-health-green/20 transition-all">
                  Get Referral Link
               </button>
               <button className="px-8 py-4 bg-white/5 text-white border border-white/10 font-black rounded-2xl text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                  View Rules
               </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             {[
               { label: 'Total Earnings', val: '₹42,800', change: '+₹4k' },
               { label: 'Active Referrals', val: '128', change: '+12' },
               { label: 'Clicks', val: '1.2k', change: '+150' },
               { label: 'Conversion', val: '10.5%', change: '+1.2%' }
             ].map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-[2rem] backdrop-blur-md">
                   <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
                   <p className="text-2xl font-black text-white">{stat.val}</p>
                   <p className="text-health-green text-[10px] font-bold mt-2">{stat.change} today</p>
                </div>
             ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-health-green/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
               <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Recent Conversions</h2>
               <button className="text-xs font-black text-health-green uppercase tracking-widest">See Detailed History</button>
            </div>
            <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-sm overflow-hidden">
               <div className="divide-y divide-black/5">
                  {[1,2,3,4].map(i => (
                     <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400 text-xs">SA</div>
                           <div>
                              <p className="font-bold text-slate-800 text-sm">Sakhi_User_{i}482</p>
                              <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Premium Pro Plan</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="font-extrabold text-slate-900 text-xs">₹1,799.00</p>
                           <p className="text-[10px] text-green-500 font-black uppercase tracking-widest">Earned</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Top Performing Assets</h2>
            <div className="bg-white rounded-[3rem] p-8 border border-black/5 shadow-sm space-y-6">
               {[
                 { title: 'Banner - Women Health', usage: '48%' },
                 { title: 'Video - PCOD Intro', usage: '32%' },
                 { title: 'Coupon - SAKHI20', usage: '20%' }
               ].map((asset, i) => (
                  <div key={i} className="space-y-3">
                     <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-700">{asset.title}</span>
                        <span className="text-[10px] font-black text-health-green">{asset.usage}</span>
                     </div>
                     <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-health-green" style={{ width: asset.usage }}></div>
                     </div>
                  </div>
               ))}
               <div className="pt-4 border-t border-black/5 mt-auto">
                  <button className="flex items-center justify-center gap-2 w-full py-4 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-health-green hover:bg-health-green/5 rounded-2xl transition-all">
                     Go to Marketing Assets <ArrowRight size={14} />
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AffiliateDashboard;
