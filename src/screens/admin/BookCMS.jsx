import React, { useState } from 'react';
import { BookOpen, Plus, Search, Filter, Edit2, Trash2, Download, Eye, UploadCloud, X } from 'lucide-react';

const BookCMS = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('details'); // details, media

  const books = [
    { title: 'The Hormonal Roadmap', author: 'Dr. Sakshi', category: 'Women Health', reads: '1.2k', status: 'Published' },
    { title: 'Metabolism Guide', author: 'Nutrition Team', category: 'General Health', reads: '840', status: 'Published' },
    { title: 'PCOD Recovery Diet', author: 'Priya N.', category: 'Food & Nutrition', reads: '2.1k', status: 'Draft' },
    { title: 'Inner Healing Book', author: 'Kiaan Priya', category: 'Mental Wellness', reads: '450', status: 'Published' },
  ];

  return (
    <div className="space-y-10 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Book Library CMS</h1>
          <p className="text-slate-500 font-medium">Manage doctor-curated digital books and educational PDFs.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-4 bg-health-dark text-white font-black rounded-2xl text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-2xl shadow-slate-900/20 hover:bg-black hover:-translate-y-1 transition-all"
        >
           <UploadCloud size={16} /> Upload New Book
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { label: 'Total Books', val: '48' },
           { label: 'Total Reads', val: '12.4k' },
           { label: 'Library Size', val: '1.2 GB' },
           { label: 'Pending Drafts', val: '5' },
         ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-sm hover:shadow-md transition-shadow">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
               <p className="text-2xl font-black text-slate-800">{stat.val}</p>
            </div>
         ))}
      </div>

      <div className="bg-white rounded-[3rem] border border-black/5 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-black/5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/30">
           <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Search by book title, author or tag..." className="w-full h-12 pl-12 pr-6 bg-white border border-black/5 rounded-xl text-xs font-bold outline-none focus:border-health-green transition-all" />
           </div>
           <div className="flex items-center gap-3">
              <button className="p-3 bg-white border border-black/5 rounded-xl text-slate-400 hover:text-slate-800 transition-all"><Filter size={18} /></button>
              <div className="hidden md:block h-8 w-[1px] bg-black/5 mx-2"></div>
              <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest">Bulk Edit</button>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
               <tr>
                 <th className="px-8 py-5">Book Identification</th>
                 <th className="px-8 py-5">Category</th>
                 <th className="px-8 py-5">Engagement</th>
                 <th className="px-8 py-5">Status</th>
                 <th className="px-8 py-5 text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-black/5 text-sm">
               {books.map((book, i) => (
                 <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-14 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-health-pink/10 group-hover:text-health-pink transition-all border border-black/5">
                             <BookOpen size={20} />
                          </div>
                          <div>
                             <p className="font-black text-slate-800 tracking-tight leading-none mb-1.5">{book.title}</p>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Author: {book.author}</p>
                          </div>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[9px] font-black uppercase tracking-widest">{book.category}</span>
                    </td>
                    <td className="px-8 py-6 font-bold text-slate-700">
                       {book.reads} <span className="text-[10px] font-medium text-slate-400">Reads</span>
                    </td>
                    <td className="px-8 py-6">
                       <span className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          book.status === 'Published' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                       }`}>
                          {book.status}
                       </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2.5 bg-slate-100 text-slate-400 rounded-lg hover:bg-slate-900 hover:text-white transition-all"><Eye size={16} /></button>
                          <button className="p-2.5 bg-slate-100 text-slate-400 rounded-lg hover:bg-slate-900 hover:text-white transition-all"><Edit2 size={16} /></button>
                          <button className="p-2.5 bg-red-50 text-red-300 rounded-lg hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                       </div>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Book Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-400">
            {/* Modal Header */}
            <div className="p-8 border-b border-black/5 flex items-center justify-between bg-slate-50/50">
              <div className="flex flex-col">
                 <h2 className="text-2xl font-black text-slate-800 tracking-tight">Add New Book</h2>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Digital Library CMS</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 text-slate-400 hover:text-slate-800 hover:bg-white rounded-full shadow-sm border border-transparent hover:border-black/5 transition-all">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
               {/* Modal Tabs */}
               <div className="flex gap-4 border-b border-black/5 mb-8">
                  <button 
                     onClick={() => setActiveTab('details')}
                     className={`pb-4 px-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                        activeTab === 'details' ? 'border-b-2 border-slate-900 text-slate-900' : 'text-slate-400 hover:text-slate-600'
                     }`}
                  >
                     Book Details
                  </button>
                  <button 
                     onClick={() => setActiveTab('media')}
                     className={`pb-4 px-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                        activeTab === 'media' ? 'border-b-2 border-slate-900 text-slate-900' : 'text-slate-400 hover:text-slate-600'
                     }`}
                  >
                     Cover & Files
                  </button>
               </div>

               <form onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                 {activeTab === 'details' ? (
                   <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                     <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2 col-span-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Book Title</label>
                         <input type="text" className="w-full h-14 px-5 bg-slate-50 border border-black/5 rounded-2xl outline-none focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 transition-all text-sm font-bold text-slate-800" placeholder="e.g. Navigating Menopause" />
                       </div>
                       
                       <div className="space-y-2 col-span-2 sm:col-span-1">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Author Name</label>
                         <input type="text" className="w-full h-14 px-5 bg-slate-50 border border-black/5 rounded-2xl outline-none focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 transition-all text-sm font-bold text-slate-800" placeholder="e.g. Dr. Ananya Iyer" />
                       </div>
                       
                       <div className="space-y-2 col-span-2 sm:col-span-1">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
                         <select className="w-full h-14 px-5 bg-slate-50 border border-black/5 rounded-2xl outline-none focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 transition-all text-sm font-bold text-slate-800 appearance-none">
                           <option>Women Health</option>
                           <option>Mental Wellness</option>
                           <option>Nutrition</option>
                           <option>Yoga & Lifestyle</option>
                         </select>
                       </div>

                       <div className="space-y-2 col-span-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Short Description</label>
                         <textarea className="w-full h-32 p-5 bg-slate-50 border border-black/5 rounded-2xl outline-none focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 transition-all text-sm font-medium text-slate-600 resize-none leading-relaxed" placeholder="Write a captivating summary for the readers..."></textarea>
                       </div>
                     </div>
                   </div>
                 ) : (
                   <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
                     <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Book Cover Image</label>
                        <div className="w-full h-40 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center gap-4 hover:border-health-pink hover:bg-health-pink/5 transition-colors cursor-pointer group">
                           <div className="w-12 h-12 bg-slate-50 group-hover:bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-health-pink shadow-sm transition-all">
                              <UploadCloud size={20} />
                           </div>
                           <p className="text-xs font-bold text-slate-500">Upload high-res cover (JPG, PNG)</p>
                        </div>
                     </div>
                     <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Book File Content</label>
                        <div className="w-full h-40 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center gap-4 hover:border-slate-900 hover:bg-slate-50 flex-shrink-0 transition-colors cursor-pointer group">
                           <div className="w-12 h-12 bg-slate-50 group-hover:bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-slate-900 shadow-sm transition-all">
                              <BookOpen size={20} />
                           </div>
                           <p className="text-xs font-bold text-slate-500">Upload main book file (EPUB or PDF max 50MB)</p>
                        </div>
                     </div>
                   </div>
                 )}
               </form>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-black/5 flex items-center justify-between bg-slate-50/50">
              <button type="button" onClick={() => setIsModalOpen(false)} className="px-8 py-4 text-slate-500 font-bold text-[10px] uppercase tracking-widest hover:bg-slate-200/50 rounded-2xl transition-colors">
                Discard
              </button>
              <div className="flex gap-4">
                 {activeTab === 'details' ? (
                   <button onClick={() => setActiveTab('media')} className="px-10 py-4 bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-black transition-all shadow-xl shadow-slate-900/20 active:scale-95">
                     Next Step
                   </button>
                 ) : (
                   <button onClick={() => setIsModalOpen(false)} className="px-10 py-4 bg-health-green text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:scale-105 transition-all shadow-xl shadow-health-green/20">
                     Publish Book
                   </button>
                 )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookCMS;
