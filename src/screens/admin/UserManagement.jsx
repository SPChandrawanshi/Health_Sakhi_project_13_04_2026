import React, { useState } from 'react';
import { Search, Filter, MoreVertical, UserCheck, UserMinus, Shield, Mail, Edit2, X, Plus } from 'lucide-react';

const UserManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-8 font-sans pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">User Management</h1>
          <p className="text-slate-500 font-medium">Manage your 12,000+ active sisters in the community.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3.5 bg-health-green text-white font-black rounded-xl text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-health-green/20 hover:scale-105 transition-transform flex items-center justify-center gap-2"
        >
          <Plus size={16} /> Add New User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', val: '12,482', color: 'text-slate-800' },
          { label: 'Paid Members', val: '2,841', color: 'text-health-green' },
          { label: 'Active Today', val: '849', color: 'text-blue-500' },
          { label: 'Trial Users', val: '1,202', color: 'text-amber-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
             <p className={`text-2xl font-black ${stat.color}`}>{stat.val}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, mobile or email..." 
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-black/5 bg-white focus:border-health-green outline-none"
          />
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-white border border-black/5 rounded-xl text-slate-600 font-bold flex items-center gap-2 hover:bg-slate-50 text-xs uppercase tracking-widest">
             <Filter size={16} /> Filter
           </button>
           <button className="px-4 py-2 bg-white border border-black/5 rounded-xl text-slate-600 font-bold flex items-center gap-2 hover:bg-slate-50 text-xs uppercase tracking-widest">
             Export CSV
           </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-bold tracking-widest border-b border-black/5">
             <tr>
               <th className="px-8 py-5">User Details</th>
               <th className="px-8 py-5">Status</th>
               <th className="px-8 py-5">Journey Progress</th>
               <th className="px-8 py-5">Activity</th>
               <th className="px-8 py-5 text-right">Actions</th>
             </tr>
          </thead>
          <tbody className="text-sm divide-y divide-black/5">
             {[
               { name: 'Priya Sharma', phone: '+91 98XXX XXX29', plan: 'Gold', status: 'Active', progress: 65, active: '2h ago' },
               { name: 'Ananya Iyer', phone: '+91 87XXX XXX12', plan: 'Free', status: 'Inactive', progress: 12, active: '3d ago' },
               { name: 'Megha Singh', phone: '+91 76XXX XXX45', plan: 'Silver', status: 'Active', progress: 88, active: 'Online' },
               { name: 'Sonal Verma', phone: '+91 91XXX XXX33', plan: 'Gold', status: 'Active', progress: 42, active: '1h ago' },
             ].map((user, i) => (
               <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs">
                           {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                           <p className="font-extrabold text-slate-800 tracking-tight">{user.name}</p>
                           <p className="text-[10px] text-slate-400 font-bold tracking-widest">{user.phone}</p>
                        </div>
                     </div>
                  </td>
                  <td className="px-8 py-5">
                     <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                       user.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'
                     }`}>
                        {user.status}
                     </span>
                  </td>
                  <td className="px-8 py-5">
                     <div className="flex items-center gap-3 w-40">
                        <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                           <div className="h-full bg-health-green" style={{ width: `${user.progress}%` }}></div>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400">{user.progress}%</span>
                     </div>
                  </td>
                  <td className="px-8 py-5 text-xs font-bold text-slate-600 italic">
                     {user.active === 'Online' ? <span className="text-green-500 animate-pulse">● Online</span> : user.active}
                  </td>
                  <td className="px-8 py-5 text-right">
                     <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-slate-400 hover:text-health-green hover:bg-health-green/10 rounded-lg"><Edit2 size={16} /></button>
                        <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><UserMinus size={16} /></button>
                        <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg"><Mail size={16} /></button>
                     </div>
                  </td>
               </tr>
             ))}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl border border-black/5 animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-black/5 flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-800 tracking-tight">Add New User</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">First Name</label>
                  <input type="text" className="w-full h-12 px-4 bg-slate-50 border border-black/5 rounded-xl outline-none focus:border-health-green text-sm font-bold" placeholder="Priya" />
                </div>
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Name</label>
                  <input type="text" className="w-full h-12 px-4 bg-slate-50 border border-black/5 rounded-xl outline-none focus:border-health-green text-sm font-bold" placeholder="Sharma" />
                </div>
                
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                  <input type="email" className="w-full h-12 px-4 bg-slate-50 border border-black/5 rounded-xl outline-none focus:border-health-green text-sm font-bold" placeholder="priya@example.com" />
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Role Assignment</label>
                  <select className="w-full h-12 px-4 bg-slate-50 border border-black/5 rounded-xl outline-none focus:border-health-green text-sm font-bold appearance-none">
                    <option>Member</option>
                    <option>Advisor</option>
                    <option>Partner</option>
                    <option>Admin</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-black/5 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-slate-500 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" className="px-8 py-3 bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-black transition-colors shadow-lg shadow-slate-900/20">
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
