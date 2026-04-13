import React from 'react';
import { PlayCircle, BookOpen, Clock, ChevronRight, Award, Flame } from 'lucide-react';

const LearningScreen = () => {
  const continueWatching = [
    { title: 'The Hormonal Roadmap', instructor: 'Dr. Sakshi', progress: 85, duration: '45m', type: 'Video' },
    { title: 'Metabolism Decoded', instructor: 'Nutrition Guru', progress: 40, duration: '1h 20m', type: 'Video' },
  ];

  const continueReading = [
    { title: 'PCOD & You: Volume 1', author: 'HealthSakhi Team', progress: 25, duration: '120 pages', type: 'Book' },
    { title: 'Emotional Resilience', author: 'Kiaan Priya', progress: 60, duration: '45 pages', type: 'Book' },
  ];

  return (
    <div className="space-y-10 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-health-dark tracking-tight">My learning journey 🚀</h1>
          <p className="text-health-gray font-medium">Keep going! You're in the top 5% of active sisters this week.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-health-soft rounded-2xl border border-black/5">
           <Flame className="text-orange-500" size={20} fill="currentColor" />
           <span className="font-bold text-health-dark">12 Day Streak</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Videos Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-health-dark flex items-center gap-2">
              <PlayCircle className="text-health-green" /> Continued Learning
            </h2>
            <button className="text-xs font-bold text-health-green uppercase tracking-widest">View History</button>
          </div>
          <div className="space-y-4">
            {continueWatching.map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-[2.5rem] border border-black/5 shadow-sm hover:shadow-md transition-all group">
                <div className="flex gap-6 items-center">
                  <div className="w-20 h-20 bg-health-soft rounded-2xl flex items-center justify-center text-health-green shrink-0 relative overflow-hidden">
                     <PlayCircle size={32} className="relative z-10" />
                     <div className="absolute inset-0 bg-health-green/5 animate-pulse"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-health-gray uppercase tracking-widest mb-1">{item.instructor}</p>
                    <h3 className="font-bold text-health-dark text-lg group-hover:text-health-green transition-colors">{item.title}</h3>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-[10px] font-bold text-health-gray uppercase">
                        <span>{item.progress}% Completed</span>
                        <span>{item.duration} left</span>
                      </div>
                      <div className="h-2 w-full bg-health-soft rounded-full overflow-hidden">
                        <div className="h-full bg-health-green transition-all duration-1000" style={{ width: `${item.progress}%` }}></div>
                      </div>
                    </div>
                  </div>
                  <button className="p-3 bg-health-dark text-white rounded-xl shadow-lg shadow-black/10 hover:scale-110 transition-transform hidden md:block">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Books Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-health-dark flex items-center gap-2">
              <BookOpen className="text-health-pink" /> Reading List
            </h2>
            <button className="text-xs font-bold text-health-green uppercase tracking-widest">My Library</button>
          </div>
          <div className="space-y-4">
            {continueReading.map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-[2.5rem] border border-black/5 shadow-sm hover:shadow-md transition-all group">
                <div className="flex gap-6 items-center">
                  <div className="w-20 h-20 bg-pink-50 rounded-2xl flex items-center justify-center text-health-pink shrink-0">
                     <BookOpen size={32} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-health-gray uppercase tracking-widest mb-1">{item.author}</p>
                    <h3 className="font-bold text-health-dark text-lg group-hover:text-health-pink transition-colors">{item.title}</h3>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-[10px] font-bold text-health-gray uppercase">
                        <span>{item.progress}% Read</span>
                        <span className="flex items-center gap-1"><Clock size={10} /> {item.duration}</span>
                      </div>
                      <div className="h-2 w-full bg-pink-50 rounded-full overflow-hidden">
                        <div className="h-full bg-health-pink transition-all duration-1000" style={{ width: `${item.progress}%` }}></div>
                      </div>
                    </div>
                  </div>
                  <button className="p-3 bg-health-pink text-white rounded-xl shadow-lg shadow-health-pink/20 hover:scale-110 transition-transform hidden md:block">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Rewards/Achievements */}
      <section className="bg-health-dark text-white p-10 rounded-[3rem] relative overflow-hidden font-sans shadow-2xl shadow-black/20">
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4">
               <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-health-green uppercase tracking-widest">Wellness Milestones</div>
               <h2 className="text-3xl font-black tracking-tight leading-tight">Your knowledge is your power.</h2>
               <p className="text-white/60 max-w-md font-medium">Complete 5 more videos this week to unlock the "Hormonal Sage" digital badge and a free 15-min consultation.</p>
               <button className="px-8 py-3 bg-health-green text-white rounded-xl font-bold hover:brightness-110 transition-all shadow-xl shadow-health-green/20">Explore Rewards</button>
            </div>
            <div className="w-48 h-48 bg-white/5 rounded-full flex items-center justify-center relative shadow-inner">
               <Award size={80} className="text-health-green/50 animate-pulse" />
               <div className="absolute inset-0 border-2 border-dashed border-white/10 rounded-full animate-reverse-spin"></div>
            </div>
         </div>
         {/* Decorations */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-health-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </section>
    </div>
  );
};

export default LearningScreen;
