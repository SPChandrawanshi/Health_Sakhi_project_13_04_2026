import React from 'react';
import { Image as ImageIcon, Video, Download, Search, Filter, Share2, Play, FileText, ChevronRight } from 'lucide-react';

const MarketingAssets = () => {
  const assets = [
    { title: 'Women Health Banner', type: 'Image', size: '2.4 MB', dim: '1200x628', color: 'bg-pink-100 text-pink-500' },
    { title: 'AI Sakhi Explainer', type: 'Video', size: '14.8 MB', dim: '1080p', color: 'bg-health-soft text-health-dark' },
    { title: 'Diabetes Care Poster', type: 'Image', size: '1.8 MB', dim: '1080x1080', color: 'bg-green-100 text-green-500' },
    { title: 'HealthSakhi Logo Pack', type: 'Zip', size: '5.2 MB', dim: 'Vector/PNG', color: 'bg-slate-100 text-slate-500' },
    { title: 'Advisor Intro Clip', type: 'Video', size: '22.1 MB', dim: '1080p', color: 'bg-health-soft text-health-dark' },
    { title: 'Annual Pass Mockup', type: 'Image', size: '3.1 MB', dim: '1920x1080', color: 'bg-pink-100 text-pink-500' },
  ];

  return (
    <div className="space-y-10 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Marketing Resources</h1>
          <p className="text-slate-500 font-medium">Download doctor-curated creative assets to share with your audience.</p>
        </div>
        <div className="flex gap-3">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Search assets..." className="h-12 pl-10 pr-4 bg-white border border-black/5 rounded-xl text-xs font-bold outline-none focus:border-health-green" />
           </div>
           <button className="p-3 bg-white border border-black/5 rounded-xl text-slate-400 hover:text-slate-800 transition-all"><Filter size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {assets.map((asset, i) => (
            <div key={i} className="bg-white rounded-[3rem] border border-black/5 shadow-sm overflow-hidden group hover:shadow-2xl hover:shadow-black/[0.05] transition-all duration-500">
               <div className={`aspect-video ${asset.color} p-8 flex items-center justify-center relative`}>
                  {asset.type === 'Image' && <ImageIcon size={48} className="opacity-40 group-hover:scale-110 transition-transform duration-700" />}
                  {asset.type === 'Video' && <Video size={48} className="opacity-40 group-hover:scale-110 transition-transform duration-700" />}
                  {asset.type === 'Zip' && <FileText size={48} className="opacity-40 group-hover:scale-110 transition-transform duration-700" />}
                  
                  {asset.type === 'Video' && (
                     <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500 shadow-xl">
                           <Play size={20} fill="currentColor" className="text-slate-900 ml-1" />
                        </div>
                     </div>
                  )}
               </div>
               
               <div className="p-8 space-y-4">
                  <div className="flex items-center justify-between">
                     <span className="px-3 py-1 bg-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500 rounded-lg">{asset.type}</span>
                     <span className="text-[10px] font-bold text-slate-400">{asset.size}</span>
                  </div>
                  <div>
                     <h3 className="text-lg font-black text-slate-900 tracking-tight leading-tight">{asset.title}</h3>
                     <p className="text-xs text-slate-400 mt-1">{asset.dim}</p>
                  </div>
                  <div className="pt-4 flex items-center gap-2">
                     <button className="flex-1 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2">
                        <Download size={14} /> Download
                     </button>
                     <button className="p-4 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-all">
                        <Share2 size={16} />
                     </button>
                  </div>
               </div>
            </div>
         ))}
      </div>

      <div className="bg-slate-50 border border-black/5 rounded-[4rem] p-12 flex flex-col items-center text-center space-y-6">
         <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center text-health-dark shadow-sm">
            <Share2 size={36} />
         </div>
         <div className="max-w-md space-y-4">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Need Custom Creatives?</h2>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">Our design team can help you build custom co-branded banners for your specific audience or website layout.</p>
         </div>
         <button className="px-10 py-4 bg-white border border-black/10 text-slate-900 font-black rounded-2xl text-[10px] uppercase tracking-[0.2em] shadow-sm hover:bg-slate-900 hover:text-white transition-all flex items-center gap-4">
            Request Custom Assets <ChevronRight size={16} />
         </button>
      </div>
    </div>
  );
};

export default MarketingAssets;
