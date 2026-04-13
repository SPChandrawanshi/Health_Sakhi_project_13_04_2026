import React from 'react';
import { Calendar as CalendarIcon, Clock, Video, Phone, CheckCircle, XCircle, Search } from 'lucide-react';

const AdvisorAppointments = () => {
  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Your Appointments</h1>
           <p className="text-slate-500 font-medium">Manage your schedule and connect with sisters.</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-black/5 shadow-sm self-start">
           <button className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-xs font-black uppercase tracking-widest">Upcoming</button>
           <button className="px-5 py-2.5 text-slate-400 rounded-lg text-xs font-black uppercase tracking-widest hover:text-slate-600 transition-colors">Completed</button>
        </div>
      </div>

      <div className="relative">
         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
         <input 
          type="text" 
          placeholder="Search appointments by patient name..." 
          className="w-full h-12 pl-12 pr-4 bg-white border border-black/5 rounded-xl shadow-sm outline-none focus:border-health-green transition-all"
         />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Priya Sharma', date: 'Tomorrow, 10:30 AM', duration: '30m', type: 'Video', topic: 'Women Health' },
          { name: 'Ananya Iyer', date: 'Tomorrow, 11:30 AM', duration: '15m', type: 'Audio', topic: 'Relationships' },
          { name: 'Megha Singh', date: '12th Oct, 09:00 AM', duration: '30m', type: 'Video', topic: 'Emotional Healing' },
          { name: 'Sonal Verma', date: '12th Oct, 11:00 AM', duration: '15m', type: 'Audio', topic: 'Heart Care' },
          { name: 'Divya Rao', date: '13th Oct, 10:00 AM', duration: '30m', type: 'Video', topic: 'Food & Cravings' },
        ].map((apt, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-sm hover:shadow-xl hover:shadow-black/[0.03] transition-all group">
             <div className="flex items-center justify-between mb-6">
                <div className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
                  apt.type === 'Video' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
                }`}>
                   {apt.type === 'Video' ? <Video size={12} /> : <Phone size={12} />}
                   {apt.type} CALL
                </div>
                <button className="text-slate-300 hover:text-red-500 transition-colors"><XCircle size={18} /></button>
             </div>
             
             <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center font-black text-slate-400 italic shadow-inner">
                   {apt.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                   <h3 className="font-bold text-slate-800 leading-none">{apt.name}</h3>
                   <p className="text-[10px] text-health-green font-black uppercase tracking-widest mt-1">{apt.topic}</p>
                </div>
             </div>

             <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                   <CalendarIcon size={14} />
                   {apt.date}
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                   <Clock size={14} />
                   Expected Duration: {apt.duration}
                </div>
             </div>

             <button className="w-full py-3.5 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
                Confirm & Add to Calendar
             </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvisorAppointments;
