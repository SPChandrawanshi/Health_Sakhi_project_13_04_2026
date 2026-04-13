import React from 'react';
import { UserPlus, Search, Filter, ShieldCheck, Mail, Phone, MoreVertical, CheckCircle2, XCircle } from 'lucide-react';

const AdvisorCMS = () => {
  const advisors = [
    { id: 'ADV-101', name: 'Dr. Sakshi Sharma', specialty: 'Hormonal Health', status: 'Approved', sessions: 240, joined: '12 Jan 2023' },
    { id: 'ADV-102', name: 'Dr. Ramesh Kumar', specialty: 'Diabetes Care', status: 'Pending', sessions: 0, joined: '05 Oct 2023' },
    { id: 'ADV-103', name: 'Nutritionist Priya', specialty: 'PCOD Diet', status: 'Approved', sessions: 185, joined: '22 Feb 2023' },
    { id: 'ADV-104', name: 'Yoga Expert Anjali', specialty: 'Stress Relief', status: 'Review', sessions: 12, joined: '01 Sep 2023' },
  ];

  return (
    <div className="space-y-10 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Expert Management</h1>
          <p className="text-slate-500 font-medium">Verify credentials and manage schedules for HealthSakhi advisors.</p>
        </div>
        <button className="px-8 py-4 bg-slate-900 text-white font-black rounded-2xl text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 shadow-2xl shadow-slate-900/20 hover:bg-black transition-all">
           <UserPlus size={16} /> Recruit Advisor
        </button>
      </div>

      <div className="bg-white rounded-[3rem] border border-black/5 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-black/5 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-slate-50/20">
           <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer">All Experts</div>
              <div className="px-4 py-2 bg-white text-slate-400 border border-black/5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-slate-800 transition-colors">Pending Approval (2)</div>
              <div className="px-4 py-2 bg-white text-slate-400 border border-black/5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-slate-800 transition-colors">On Vacation</div>
           </div>
           <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Find advisor by name or specialty..." className="w-full h-12 pl-12 pr-6 bg-white border border-black/5 rounded-xl text-xs font-bold outline-none focus:border-health-green" />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
               <tr>
                 <th className="px-8 py-5">Expert Profile</th>
                 <th className="px-8 py-5">Specialty Area</th>
                 <th className="px-8 py-5">Impact (Sessions)</th>
                 <th className="px-8 py-5">Status</th>
                 <th className="px-8 py-5 text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-black/5 text-sm">
               {advisors.map((adv, i) => (
                 <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all font-black text-xs">
                             {adv.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                             <p className="font-black text-slate-800 tracking-tight leading-none mb-1.5">{adv.name}</p>
                             <div className="flex items-center gap-3 text-slate-400">
                                <Mail size={12} /> <Phone size={12} />
                             </div>
                          </div>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-2">
                          <ShieldCheck size={14} className="text-health-green" />
                          <span className="font-bold text-slate-600">{adv.specialty}</span>
                       </div>
                    </td>
                    <td className="px-8 py-6 font-bold text-slate-700">
                       {adv.sessions} <span className="text-[10px] font-medium text-slate-400">Sessions</span>
                    </td>
                    <td className="px-8 py-6">
                       <span className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          adv.status === 'Approved' ? 'bg-green-100 text-green-600' : 
                          adv.status === 'Review' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                       }`}>
                          {adv.status}
                       </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <div className="flex items-center justify-end gap-2">
                          {adv.status === 'Pending' && (
                             <>
                                <button className="p-2.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all"><CheckCircle2 size={16} /></button>
                                <button className="p-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all"><XCircle size={16} /></button>
                             </>
                          )}
                          <button className="p-2.5 bg-slate-100 text-slate-400 rounded-lg hover:bg-slate-900 hover:text-white transition-all"><MoreVertical size={16} /></button>
                       </div>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="bg-health-soft/30 p-10 rounded-[3rem] border border-black/5 flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-800">New Advisor Applications</h3>
            <p className="text-sm text-slate-500 max-w-md">There are 12 unreviewed professional profiles waiting in the recruitment queue.</p>
         </div>
         <button className="px-10 py-4 bg-white border-2 border-slate-900 text-slate-900 font-black rounded-2xl text-[10px] uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all">
            Open Applicant Portal
         </button>
      </div>
    </div>
  );
};

export default AdvisorCMS;
