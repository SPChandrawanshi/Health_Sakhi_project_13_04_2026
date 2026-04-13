import React, { useState } from 'react';
import { Link as LinkIcon, Copy, TrendingUp, Users, ArrowUpRight, Plus, ExternalLink, Activity, X } from 'lucide-react';

const LinkGenerator = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const links = [
    { name: 'Diwali Wellness Campaign', link: 'healthsakhi.com/join?ref=KI-9201', clicks: 840, conv: '4.2%', earned: '₹12,400' },
    { name: 'Instagram Bio Link', link: 'healthsakhi.com/join?ref=KI-9003', clicks: 2150, conv: '2.8%', earned: '₹8,200' },
    { name: 'WhatsApp Group Blast', link: 'healthsakhi.com/join?ref=KI-8120', clicks: 128, conv: '12.5%', earned: '₹4,800' },
  ];

  return (
    <div className="space-y-10 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Referral Engine</h1>
          <p className="text-slate-500 font-medium">Generate unique links to share HealthSakhi and track your impact.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-4 bg-health-green text-white font-black rounded-2xl text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-2xl shadow-health-green/20 hover:brightness-110 hover:scale-105 transition-all"
        >
           <Plus size={16} /> New Tracking Link
        </button>
      </div>

      <div className="bg-slate-900 text-white p-10 md:p-14 rounded-[3.5rem] relative overflow-hidden shadow-2xl shadow-slate-900/20">
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="space-y-6">
               <div className="inline-block px-3 py-1 bg-health-green/20 text-health-green rounded-lg text-[10px] font-black uppercase tracking-widest border border-health-green/20">
                  Global Referral Link
               </div>
               <h2 className="text-4xl font-black tracking-tight leading-none">Your master link is <span className="text-health-green">Ready.</span></h2>
               <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/10 max-w-lg">
                  <code className="text-sm font-black text-health-green">healthsakhi.com/join?ref=KIAAN_PR7</code>
                  <button className="p-2 ml-auto bg-white/10 rounded-xl hover:bg-white/20 transition-all"><Copy size={16} /></button>
               </div>
            </div>
            <div className="hidden lg:block w-48 h-48 bg-white/5 rounded-full flex items-center justify-center relative shadow-inner">
               <TrendingUp size={80} className="text-health-green/50 animate-pulse" />
               <div className="absolute inset-0 border-2 border-dashed border-white/10 rounded-full animate-reverse-spin"></div>
            </div>
         </div>
      </div>

      <div className="space-y-6">
         <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Campaign Performance</h2>
            <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
               <Activity size={14} className="text-health-green" /> Live CTR Tracking
            </div>
         </div>

         <div className="grid grid-cols-1 gap-4">
            {links.map((item, i) => (
               <div key={i} className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-black/5 shadow-sm hover:shadow-xl hover:shadow-black/[0.02] transition-all group overflow-hidden relative">
                  <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                     <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-health-green group-hover:text-white transition-all duration-500">
                        <LinkIcon size={24} />
                     </div>
                     <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="md:col-span-2">
                           <h3 className="text-xl font-black text-slate-800 tracking-tight">{item.name}</h3>
                           <p className="text-xs font-bold text-slate-400 mt-1 flex items-center gap-1">{item.link} <ExternalLink size={10} /></p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Clicks</p>
                              <p className="text-xl font-black text-slate-900 tracking-tight">{(item.clicks/1000).toFixed(1)}k</p>
                           </div>
                           <div>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Conversion</p>
                              <div className="flex items-center gap-1 text-health-green font-black">
                                 <ArrowUpRight size={14} /> {item.conv}
                              </div>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Earned</p>
                           <p className="text-2xl font-black text-slate-900 tracking-tight">{item.earned}</p>
                        </div>
                     </div>
                     <button className="p-3 bg-slate-900 text-white rounded-xl hover:bg-black transition-all active:scale-95 shadow-xl shadow-slate-900/10">
                        <Copy size={20} />
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* New Tracking Link Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl border border-black/5 animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-black/5 flex items-center justify-between">
              <div>
                 <h2 className="text-xl font-black text-slate-800 tracking-tight">New Tracking Link</h2>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Generate custom ref campaign</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Campaign / Link Name</label>
                  <input type="text" className="w-full h-12 px-5 bg-slate-50 border border-black/5 rounded-xl outline-none focus:bg-white focus:border-health-green text-sm font-bold shadow-inner" placeholder="e.g. YouTube Winter Launch" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Traffic Source (UTM Source)</label>
                  <select className="w-full h-12 px-5 bg-slate-50 border border-black/5 rounded-xl outline-none focus:bg-white focus:border-health-green text-sm font-bold appearance-none shadow-inner">
                    <option>Instagram</option>
                    <option>YouTube</option>
                    <option>WhatsApp</option>
                    <option>Facebook Ads</option>
                    <option>Direct Content</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Path (Optional)</label>
                  <div className="flex">
                     <span className="flex items-center px-4 bg-slate-100 border border-r-0 border-black/5 rounded-l-xl text-xs font-bold text-slate-400">healthsakhi.com/</span>
                     <input type="text" className="flex-1 w-full h-12 px-4 bg-slate-50 border border-black/5 rounded-r-xl outline-none focus:bg-white focus:border-health-green text-sm font-bold shadow-inner" placeholder="PCOS-Plan" />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-black/5">
                <button type="submit" className="w-full py-4 bg-health-green text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:scale-[1.02] transition-transform shadow-lg shadow-health-green/20 flex items-center justify-center gap-2">
                  <LinkIcon size={16} /> Generate Unique Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LinkGenerator;
