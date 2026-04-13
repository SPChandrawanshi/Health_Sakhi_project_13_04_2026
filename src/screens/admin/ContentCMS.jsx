import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Video, BookOpen, Share2, Eye, Edit3, Trash2, X, UploadCloud } from 'lucide-react';

const ContentCMS = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-8 font-sans pb-20">
      {/* CMS Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Content Management</h1>
          <p className="text-slate-400 font-medium">Upload, edit and manage your wellness library.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3.5 bg-slate-900 text-white font-black rounded-xl text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-slate-900/20 hover:scale-105 transition-transform flex items-center justify-center gap-2"
        >
          <Plus size={16} /> Create New Content
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by title, category or author..." 
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-black/5 bg-white shadow-sm focus:border-health-green outline-none font-bold text-sm"
          />
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-white border border-black/5 rounded-xl text-slate-600 font-bold flex items-center gap-2 hover:bg-slate-50 text-xs uppercase tracking-widest">
             <Filter size={16} /> Filters
           </button>
           <select className="px-4 py-2 bg-white border border-black/5 rounded-xl text-slate-600 font-bold outline-none text-xs uppercase tracking-widest appearance-none">
             <option>Sort by: Recent</option>
             <option>Sort by: Popular</option>
           </select>
        </div>
      </div>

      {/* Content Table */}
      <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-bold tracking-widest border-b border-black/5">
              <tr>
                <th className="px-8 py-5">Content Asset</th>
                <th className="px-8 py-5">Type</th>
                <th className="px-8 py-5">Category</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-black/5">
              {[
                { title: 'The Puberty Roadmap', type: 'Video', cat: 'Women Health', status: 'Published', date: '2 days ago' },
                { title: 'PCOD Masterclass', type: 'Video', cat: 'Women Health', status: 'Draft', date: '5 hours ago' },
                { title: 'Inner Healing Guide', type: 'Book', cat: 'Mental Health', status: 'Published', date: '1 week ago' },
                { title: 'Decoding Hunger', type: 'Book', cat: 'Food & Lifestyle', status: 'Published', date: '10 days ago' },
                { title: 'Heart Wellness Intro', type: 'Video', cat: 'Heart Care', status: 'Archived', date: '1 month ago' },
              ].map((item, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex-shrink-0 flex items-center justify-center text-slate-300 pointer-events-none">
                         {item.type === 'Video' ? <Video size={20} /> : <BookOpen size={20} />}
                      </div>
                      <div>
                        <p className="font-extrabold text-slate-800 tracking-tight">{item.title}</p>
                        <p className="text-[10px] text-slate-400 font-bold tracking-widest">Updated {item.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-2 text-slate-600 font-bold text-xs uppercase tracking-widest">
                      {item.type === 'Video' ? <Video size={14} /> : <BookOpen size={14} />}
                      <span>{item.type}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest">{item.cat}</span>
                  </td>
                  <td className="px-8 py-4">
                     <span className={`flex items-center gap-1.5 font-black text-[10px] uppercase tracking-widest ${
                        item.status === 'Published' ? 'text-green-500' : 
                        item.status === 'Draft' ? 'text-amber-500' : 'text-slate-400'
                     }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${
                           item.status === 'Published' ? 'bg-green-500' : 
                           item.status === 'Draft' ? 'bg-amber-500' : 'bg-slate-400'
                        }`}></div>
                        {item.status}
                     </span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={16} /></button>
                       <button className="p-2 text-slate-400 hover:text-health-green hover:bg-health-green/10 rounded-lg transition-colors"><Edit3 size={16} /></button>
                       <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Content Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl border border-black/5 animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="p-8 border-b border-black/5 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
              <h2 className="text-xl font-black text-slate-800 tracking-tight">Upload New Content</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Content Title</label>
                  <input type="text" className="w-full h-12 px-4 bg-slate-50 border border-black/5 rounded-xl outline-none focus:border-health-green text-sm font-bold" placeholder="e.g. Understanding PCOS" />
                </div>
                
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Content Type</label>
                  <select className="w-full h-12 px-4 bg-slate-50 border border-black/5 rounded-xl outline-none focus:border-health-green text-sm font-bold appearance-none">
                    <option>Video Module</option>
                    <option>Interactive Book</option>
                  </select>
                </div>
                
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
                  <select className="w-full h-12 px-4 bg-slate-50 border border-black/5 rounded-xl outline-none focus:border-health-green text-sm font-bold appearance-none">
                    <option>Women Health</option>
                    <option>Mental Wellness</option>
                    <option>Heart Care</option>
                    <option>Nutrition</option>
                  </select>
                </div>

                <div className="col-span-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Media Upload</label>
                   <div className="w-full border-2 border-dashed border-slate-200 rounded-[2rem] p-10 flex flex-col items-center justify-center gap-4 hover:border-health-green hover:bg-health-green/5 transition-colors cursor-pointer group">
                      <div className="w-16 h-16 bg-slate-100 group-hover:bg-white rounded-full flex items-center justify-center text-slate-400 group-hover:text-health-green shadow-sm transition-colors">
                         <UploadCloud size={24} />
                      </div>
                      <div className="text-center">
                         <p className="text-sm font-bold text-slate-700">Click to upload or drag & drop</p>
                         <p className="text-xs font-medium text-slate-400 mt-1">MP4, PDF or ePub (max. 500MB)</p>
                      </div>
                   </div>
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label>
                  <textarea className="w-full h-32 p-4 bg-slate-50 border border-black/5 rounded-xl outline-none focus:border-health-green text-sm font-bold resize-none" placeholder="Provide a brief summary..."></textarea>
                </div>
              </div>

              <div className="pt-6 border-t border-black/5 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-slate-500 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" className="px-8 py-3 bg-health-green text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:scale-105 transition-transform shadow-lg shadow-health-green/20">
                  Save Content
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentCMS;
