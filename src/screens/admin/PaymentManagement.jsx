import React from 'react';
import { CreditCard, DollarSign, Download, ExternalLink, Calendar, Search, Shield, Clock, Filter } from 'lucide-react';

const PaymentManagement = () => {
  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Financial Console</h1>
           <p className="text-slate-500 font-medium">Tracking subscriptions, payouts, and GST compliance.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-6 py-3 bg-white border border-black/5 text-slate-700 font-black rounded-xl text-xs uppercase tracking-widest flex items-center gap-2">
             <Calendar size={16} /> Reports
           </button>
           <button className="px-6 py-3 bg-health-dark text-white font-black rounded-xl text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-slate-900/20">
             Payout All
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Monthly Revenue', val: '₹4,82,400', icon: DollarSign, color: 'text-green-500' },
          { label: 'GST Collected', val: '₹86,832', icon: Shield, color: 'text-blue-500' },
          { label: 'Pending Payouts', val: '₹12,400', icon: Clock, color: 'text-orange-500' },
        ].map((stat, i) => ( stat && (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-sm relative overflow-hidden group">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900 tracking-tight">{stat.val}</p>
            <stat.icon className={`absolute -bottom-4 -right-4 size-24 ${stat.color} opacity-5 -rotate-12`} />
          </div>
        )))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-black/5 flex items-center justify-between bg-slate-50/30">
           <h2 className="font-bold text-slate-800 tracking-tight">Recent Transactions</h2>
           <div className="flex items-center gap-4">
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                 <input type="text" placeholder="Txn ID..." className="pl-9 pr-4 py-2 bg-white border border-black/10 rounded-lg text-xs outline-none focus:border-health-green" />
              </div>
              <button className="p-2.5 text-slate-400 hover:text-slate-800 transition-colors"><Filter size={18} /></button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-widest">
               <tr>
                 <th className="px-8 py-5">Transaction ID</th>
                 <th className="px-8 py-5">Customer</th>
                 <th className="px-8 py-5">Plan</th>
                 <th className="px-8 py-5">Amount</th>
                 <th className="px-8 py-5">Status</th>
                 <th className="px-8 py-5 text-right">Invoice</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-black/5 text-sm">
               {[1, 2, 3, 4, 5].map(i => (
                 <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                       <p className="font-bold text-slate-600 font-mono text-xs">TXN_8293740{i}</p>
                       <p className="text-[10px] text-slate-400">Razorpay • 5 mins ago</p>
                    </td>
                    <td className="px-8 py-5 font-bold text-slate-800 tracking-tight">Ananya Iyer</td>
                    <td className="px-8 py-5 text-slate-500 font-medium">HealthSakhi Pro (Annual)</td>
                    <td className="px-8 py-5 font-black text-slate-900 tracking-tight">₹8,999.00</td>
                    <td className="px-8 py-5">
                       <span className="px-3 py-1.5 bg-green-100 text-green-600 rounded-full text-[10px] font-black tracking-widest uppercase">Success</span>
                    </td>
                    <td className="px-8 py-5 text-right">
                       <button className="p-2 text-slate-400 hover:text-health-dark hover:bg-slate-100 rounded-lg transition-all"><Download size={18} /></button>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentManagement;
