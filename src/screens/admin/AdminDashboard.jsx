import React from 'react';
import { Users, DollarSign, TrendingUp, Play, Video, BookOpen, Clock } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center text-white`}>
        <Icon size={24} />
      </div>
      <span className={`text-xs font-bold ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{change}</span>
    </div>
    <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-slate-800">{value}</p>
  </div>
);

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Primary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="12,482" change="+12.5%" icon={Users} color="bg-blue-500" />
        <StatCard title="Paid Users" value="4,215" change="+8.2%" icon={TrendingUp} color="bg-health-green" />
        <StatCard title="Total Revenue" value="₹3,79,250" change="+15.3%" icon={DollarSign} color="bg-orange-500" />
        <StatCard title="Active Now" value="156" change="-2.1%" icon={Clock} color="bg-slate-800" />
      </div>

      {/* Analytics Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-6 font-primary">User Growth</h3>
          <div className="h-64 bg-slate-50 rounded-2xl flex items-end justify-between p-6 gap-2">
            {[40, 60, 45, 90, 65, 80, 50, 70, 85, 95, 75, 100].map((h, i) => (
              <div key={i} className="w-full bg-health-green/20 rounded-t-lg transition-all hover:bg-health-green relative group">
                <div style={{ height: `${h}%` }}></div>
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                   {h * 100}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 px-2">
             {['J','F','M','A','M','J','J','A','S','O','N','D'].map(m => (
               <span key={m} className="text-[10px] font-bold text-slate-400">{m}</span>
             ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Top Content</h3>
          <div className="space-y-4">
            {[
              { title: 'The Hormonal Roadmap', views: '2.5k', type: 'Video', color: 'text-blue-500' },
              { title: 'PCOD Guide Vol 1', views: '1.8k', type: 'Book', color: 'text-purple-500' },
              { title: 'Heart Wellness Intro', views: '1.2k', type: 'Video', color: 'text-blue-500' },
              { title: 'Inner Healing Story', views: '950', type: 'Book', color: 'text-purple-500' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center border border-black/5 shadow-sm">
                       {item.type === 'Video' ? <Video size={18} className={item.color} /> : <BookOpen size={18} className={item.color} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{item.title}</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest">{item.type}</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-sm font-bold text-slate-800">{item.views}</p>
                    <p className="text-[10px] text-slate-400">Views</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-black/5">
          <h3 className="text-xl font-bold text-slate-800">Recent Revenue</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-xs uppercase tracking-widest">
              <tr>
                <th className="px-8 py-4 font-bold">User</th>
                <th className="px-8 py-4 font-bold">Plan</th>
                <th className="px-8 py-4 font-bold">Amount</th>
                <th className="px-8 py-4 font-bold">Status</th>
                <th className="px-8 py-4 font-bold">Date</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-black/5">
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                    <span className="font-bold text-slate-700">User {i}</span>
                  </td>
                  <td className="px-8 py-4 text-slate-600">Annual Pass</td>
                  <td className="px-8 py-4 font-bold text-slate-800">₹8,999</td>
                  <td className="px-8 py-4">
                    <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-[10px] font-bold">SUCCESS</span>
                  </td>
                  <td className="px-8 py-4 text-slate-500">2026-04-11</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
