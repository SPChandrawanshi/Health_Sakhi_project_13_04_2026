import React, { useState } from 'react';
import { Send, Bell, Mail, Smartphone, Plus, Search, Calendar, CheckCircle2, MoreVertical, Edit2, ShieldCheck, X } from 'lucide-react';

const CampaignCenter = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const campaigns = [
    { id: 'CMP-001', name: 'Annual Pass Discount', type: 'Email + Push', status: 'Active', sent: '12,400', clickRate: '18%'},
    { id: 'CMP-002', name: 'New PCOD Series Launch', type: 'Push', status: 'Scheduled', sent: '0', clickRate: '0%'},
    { id: 'CMP-003', name: 'October Health Pulse', type: 'Email', status: 'Completed', sent: '8,200', clickRate: '24%'},
  ];

  return (
    <div className="space-y-10 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Campaign Center</h1>
          <p className="text-slate-500 font-medium">Broadcast health reminders, offer codes, and content updates.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-4 bg-health-dark text-white font-black rounded-2xl text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-2xl shadow-slate-900/20 hover:bg-black hover:scale-105 transition-all"
        >
           <Plus size={16} /> Create Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Campaigns Table */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white rounded-[3rem] border border-black/5 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-black/5 flex items-center justify-between bg-slate-50/20">
                 <h2 className="font-bold text-slate-800 tracking-tight">Recent Broadcasts</h2>
                 <div className="flex items-center gap-3">
                    <button className="p-2.5 text-slate-400 hover:text-slate-800"><Search size={18} /></button>
                    <button className="p-2.5 text-slate-400 hover:text-slate-800"><Calendar size={18} /></button>
                 </div>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-black/5">
                       <tr>
                          <th className="px-8 py-6">Campaign Info</th>
                          <th className="px-8 py-6">Channels</th>
                          <th className="px-8 py-6">Performance</th>
                          <th className="px-8 py-6">Status</th>
                          <th className="px-8 py-6 text-right"></th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 text-sm">
                       {campaigns.map((cmp) => (
                          <tr key={cmp.id} className="hover:bg-slate-50/50 transition-colors group">
                             <td className="px-8 py-6">
                                <p className="font-black text-slate-800 tracking-tight">{cmp.name}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{cmp.id}</p>
                             </td>
                             <td className="px-8 py-6">
                                <div className="flex items-center gap-2 text-slate-400">
                                   {cmp.type.includes('Email') && <Mail size={14} />}
                                   {cmp.type.includes('Push') && <Smartphone size={14} />}
                                   <span className="text-[10px] font-black uppercase tracking-widest">{cmp.type}</span>
                                </div>
                             </td>
                             <td className="px-8 py-6">
                                <div className="space-y-1">
                                   <p className="text-xs font-bold text-slate-700">{cmp.sent} recipients</p>
                                   <p className="text-[10px] text-health-green font-black uppercase tracking-widest">{cmp.clickRate} Click-through</p>
                                </div>
                             </td>
                             <td className="px-8 py-6">
                                <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                   cmp.status === 'Active' ? 'bg-green-100 text-green-600' : 
                                   cmp.status === 'Scheduled' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                                }`}>
                                   {cmp.status}
                                </span>
                             </td>
                             <td className="px-8 py-6 text-right">
                                <button className="p-2.5 text-slate-300 group-hover:text-slate-900 transition-colors">
                                   <MoreVertical size={20} />
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>

        {/* Quick Compose Tooling */}
        <div className="space-y-6">
           <h2 className="text-xl font-black text-slate-800 tracking-tight px-2">Quick Broadcast</h2>
           <div className="bg-white rounded-[3rem] p-8 border border-black/5 shadow-2xl space-y-6">
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Channel</label>
                 <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl border border-black/5">
                    <button className="flex-1 flex flex-col items-center gap-2 py-4 bg-white shadow-xl shadow-black/5 rounded-xl text-health-dark">
                       <Smartphone size={18} />
                       <span className="text-[9px] font-black uppercase tracking-widest">Push</span>
                    </button>
                    <button className="flex-1 flex flex-col items-center gap-2 py-4 text-slate-400 hover:bg-white/50 rounded-xl transition-all">
                       <Mail size={18} />
                       <span className="text-[9px] font-black uppercase tracking-widest">Email</span>
                    </button>
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Message Content</label>
                 <textarea placeholder="Write short, engaging wellness tip..." className="w-full h-32 p-4 bg-slate-50 border border-black/5 rounded-2xl outline-none focus:border-health-green focus:bg-white transition-all text-xs font-medium leading-relaxed"></textarea>
              </div>
              <button className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-slate-900/10 hover:bg-black transition-all flex items-center justify-center gap-3">
                 Send Now <Send size={16} />
              </button>
              <div className="flex items-center justify-center gap-2 opacity-50">
                 <ShieldCheck size={14} />
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Verified Multi-factor Send</span>
              </div>
           </div>
        </div>
      </div>

      {/* Create Campaign Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl border border-black/5 animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="p-8 border-b border-black/5 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
              <div>
                 <h2 className="text-xl font-black text-slate-800 tracking-tight">Create Campaign</h2>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Setup multi-channel broadcast</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Campaign Name</label>
                  <input type="text" className="w-full h-12 px-5 bg-slate-50 border border-black/5 rounded-xl outline-none focus:bg-white focus:border-slate-900 text-sm font-bold shadow-inner" placeholder="e.g. Diwali Wellness Sale" />
                </div>
                
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Audience Segment</label>
                  <select className="w-full h-12 px-5 bg-slate-50 border border-black/5 rounded-xl outline-none focus:bg-white focus:border-slate-900 text-sm font-bold appearance-none shadow-inner">
                    <option>All Active Users</option>
                    <option>Free Trial Members</option>
                    <option>Inactive Users (&gt;30 Days)</option>
                  </select>
                </div>
                
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Delivery Channels</label>
                  <select className="w-full h-12 px-5 bg-slate-50 border border-black/5 rounded-xl outline-none focus:bg-white focus:border-slate-900 text-sm font-bold appearance-none shadow-inner">
                    <option>Email & Push Notification</option>
                    <option>Email Only</option>
                    <option>Push Notification Only</option>
                  </select>
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Message Body</label>
                  <textarea className="w-full h-32 p-5 bg-slate-50 border border-black/5 rounded-xl outline-none focus:bg-white focus:border-slate-900 text-sm font-bold resize-none shadow-inner" placeholder="Craft your message to the community..."></textarea>
                </div>
                
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schedule Send Date</label>
                  <input type="date" className="w-full h-12 px-5 bg-slate-50 border border-black/5 rounded-xl outline-none focus:bg-white focus:border-slate-900 text-sm font-bold shadow-inner" />
                </div>
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schedule Send Time</label>
                  <input type="time" className="w-full h-12 px-5 bg-slate-50 border border-black/5 rounded-xl outline-none focus:bg-white focus:border-slate-900 text-sm font-bold shadow-inner" />
                </div>

              </div>

              <div className="pt-6 border-t border-black/5 flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-slate-500 font-bold text-[10px] uppercase tracking-widest hover:bg-slate-50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" className="px-8 py-3 bg-health-dark text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:scale-105 transition-transform shadow-lg shadow-slate-900/20">
                  Schedule Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignCenter;
