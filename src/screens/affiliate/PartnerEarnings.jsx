import React from 'react';
import { DollarSign, Wallet, ArrowUpRight, Calendar, Download, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

const PartnerEarnings = () => {
  const earnings = [
    { id: 'PAY-821', date: 'Oct 01, 2023', amount: '₹14,800', type: 'Monthly Commission', status: 'Paid' },
    { id: 'PAY-742', date: 'Sep 01, 2023', amount: '₹12,400', type: 'Monthly Commission', status: 'Paid' },
    { id: 'PAY-290', date: 'Aug 15, 2023', amount: '₹4,200', type: 'Bonus Incentive', status: 'Paid' },
  ];

  return (
    <div className="space-y-10 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Earnings Console</h1>
          <p className="text-slate-500 font-medium">Detailed breakdown of your commission and referral rewards.</p>
        </div>
        <button className="px-8 py-4 bg-slate-900 text-white font-black rounded-2xl text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 shadow-2xl shadow-slate-900/20 hover:bg-black transition-all">
           <Download size={16} /> Export Statement
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {[
           { label: 'Pending Payout', val: '₹8,420', icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50' },
           { label: 'Total Commission', val: '₹1,42,800', icon: DollarSign, color: 'text-health-green', bg: 'bg-green-50' },
           { label: 'Bonus Rewards', val: '₹12,000', icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-50' },
         ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[3rem] border border-black/5 shadow-sm relative overflow-hidden group">
               <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <stat.icon size={28} />
               </div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
               <p className="text-3xl font-black text-slate-900 tracking-tight">{stat.val}</p>
               <div className="mt-4 flex items-center gap-2 text-green-500 text-[10px] font-black uppercase tracking-widest">
                  <ArrowUpRight size={14} /> +8.2% vs last month
               </div>
            </div>
         ))}
      </div>

      <div className="bg-white rounded-[3.5rem] border border-black/5 shadow-sm overflow-hidden min-h-[400px]">
         <div className="p-10 border-b border-black/5 flex items-center justify-between bg-slate-50/20">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Commission History</h2>
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
               <Calendar size={14} /> 2023 Performance Cycle
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-black/5">
                  <tr>
                     <th className="px-10 py-6">Reference ID</th>
                     <th className="px-10 py-6">Date</th>
                     <th className="px-10 py-6">Amount</th>
                     <th className="px-10 py-6">Description</th>
                     <th className="px-10 py-6">Status</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-black/5 text-sm">
                  {earnings.map(pay => (
                     <tr key={pay.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-10 py-6 font-black text-slate-800 tracking-tight font-mono">{pay.id}</td>
                        <td className="px-10 py-6 font-bold text-slate-500">{pay.date}</td>
                        <td className="px-10 py-6 font-black text-slate-900 text-lg">{pay.amount}</td>
                        <td className="px-10 py-6 font-bold text-slate-600">{pay.type}</td>
                        <td className="px-10 py-6">
                           <div className="flex items-center gap-2 text-green-500 font-black text-[10px] uppercase tracking-widest">
                              <CheckCircle2 size={14} /> {pay.status}
                           </div>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      <div className="bg-health-dark text-white p-12 rounded-[4rem] relative overflow-hidden shadow-2xl shadow-black/20">
         <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
               <h2 className="text-3xl font-black tracking-tight leading-tight">Need your funds faster?</h2>
               <p className="text-white/60 font-medium leading-relaxed max-w-sm">
                  Set up "Instant Payouts" to receive your commission directly to your bank account within 24 hours of every successful referral.
               </p>
               <button className="px-8 py-4 bg-health-green text-white font-black rounded-2xl text-[10px] uppercase tracking-widest shadow-xl shadow-health-green/20 hover:scale-105 transition-transform">
                  Configure Instant Payout
               </button>
            </div>
            <div className="flex justify-center md:justify-end">
               <div className="w-56 h-36 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md relative group">
                  <Wallet size={64} className="text-health-green opacity-40 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-health-green animate-pulse"></div>
               </div>
            </div>
         </div>
         {/* Background pattern */}
         <div className="absolute top-0 right-0 w-80 h-80 bg-health-green/5 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
      </div>
    </div>
  );
};

export default PartnerEarnings;
