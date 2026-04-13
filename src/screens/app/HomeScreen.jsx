import React from 'react';
import { Sparkles, Play, BookOpen, Clock, ChevronRight, Heart } from 'lucide-react';

const HomeScreen = () => {
  const moods = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😔', label: 'Sad' },
    { emoji: '😫', label: 'Tired' },
    { emoji: '😟', label: 'Stressed' },
    { emoji: '🙏', label: 'Grateful' },
  ];

  const categories = [
    { name: 'Women Health', icon: '👩', color: 'bg-pink-100 text-pink-600' },
    { name: 'Heart Care', icon: '❤️', color: 'bg-red-100 text-red-600' },
    { name: 'Emotional Healing', icon: '🌿', color: 'bg-green-100 text-green-600' },
    { name: 'Relationships', icon: '🤝', color: 'bg-blue-100 text-blue-600' },
    { name: 'Food & Cravings', icon: '🍎', color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* Greeting */}
      <section>
        <h1 className="text-3xl md:text-4xl font-bold text-health-dark mb-2 tracking-tight">Hello, Kiaan 🌿</h1>
        <p className="text-health-gray font-medium">Your Sakhi is here to guide you today.</p>
      </section>

      {/* Mood Selector */}
      <section>
        <p className="text-sm font-bold text-health-dark uppercase tracking-widest mb-4">How are you feeling today?</p>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
          {moods.map((mood) => (
            <button 
              key={mood.label}
              className="flex-shrink-0 flex flex-col items-center gap-2 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white border border-black/5 shadow-sm flex items-center justify-center text-2xl transition-all group-hover:scale-110 group-hover:border-health-green group-hover:shadow-health-green/10">
                {mood.emoji}
              </div>
              <span className="text-xs font-bold text-health-gray group-hover:text-health-green">{mood.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* AI Suggestion Card */}
      <section>
        <div className="bg-health-green rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden shadow-2xl shadow-health-green/20">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 text-white rounded-full text-xs font-bold mb-4 backdrop-blur-md">
                <Sparkles size={14} />
                <span>AI SAKHI INSIGHT</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                "Take a moment for your inner harmony."
              </h2>
              <p className="text-white/80 mb-6 leading-relaxed">
                We've noticed you're feeling a bit tired today. Our expert recommends this 5-minute breathing technique.
              </p>
              <button className="bg-white text-health-green px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform">
                <Play size={18} fill="currentColor" />
                Watch Suggestion
              </button>
            </div>
            <div className="hidden md:block">
               <div className="w-full aspect-video bg-white/10 rounded-2xl backdrop-blur-lg border border-white/20 flex items-center justify-center">
                  <Play size={48} className="text-white opacity-50" />
               </div>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-health-dark">Explore Categories</h2>
          <button className="text-health-green font-bold text-sm flex items-center gap-1 group">
            View All <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <button key={cat.name} className="card p-4 flex flex-col items-center gap-3 text-center border-none shadow-sm hover:shadow-md">
              <div className={`w-12 h-12 ${cat.color} rounded-2xl flex items-center justify-center text-xl`}>
                {cat.icon}
              </div>
              <span className="text-xs font-bold text-health-dark leading-tight">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Continue Watching */}
      <section>
         <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-health-dark">Continue Your Journey</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'The Mystery of Hunger', type: 'Video', progress: 65, duration: '15 min' },
            { title: 'Inner Healing Guide', type: 'Book', progress: 30, duration: '45 pgs' },
          ].map((item) => (
            <div key={item.title} className="card p-4 flex gap-4 group">
              <div className="w-24 h-24 bg-slate-100 rounded-xl relative overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                  {item.type === 'Video' ? <Play size={24} className="text-white" /> : <BookOpen size={24} className="text-white" />}
                </div>
              </div>
              <div className="flex-1">
                 <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${item.type === 'Video' ? 'text-blue-500' : 'text-purple-500'}`}>{item.type}</span>
                    <span className="text-[10px] text-health-gray">• {item.duration}</span>
                 </div>
                 <h4 className="font-bold text-health-dark mb-3 lg:text-lg group-hover:text-health-green transition-colors">{item.title}</h4>
                 <div className="w-full h-1.5 bg-health-soft rounded-full overflow-hidden">
                    <div className="h-full bg-health-green" style={{ width: `${item.progress}%` }}></div>
                 </div>
                 <div className="flex justify-between items-center mt-1">
                    <span className="text-[10px] text-health-gray">{item.progress}% Completed</span>
                    <button className="text-[10px] font-bold text-health-green uppercase">Resume</button>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Combo */}
      <section>
        <div className="bg-health-pink/5 border border-health-pink/20 rounded-[2.5rem] p-8 overflow-hidden relative">
          <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
            <div className="flex-1">
              <div className="bg-health-pink text-white px-3 py-1 rounded-full text-[10px] font-bold inline-block mb-4 uppercase tracking-widest">Featured Bundle</div>
              <h2 className="text-2xl font-bold text-health-dark mb-4">PCOD Mastery: A Whole Person Approach</h2>
              <p className="text-health-gray text-sm leading-relaxed mb-6">
                Understand the hormonal mystery with Kiaan Priya's best-selling book and exclusive video sessions.
              </p>
              <div className="flex gap-4">
                 <button className="btn-primary py-2 px-6 text-sm bg-health-dark">Join Program</button>
                 <div className="flex items-center gap-2 text-health-dark font-bold text-sm">
                    <span className="line-through text-health-gray opacity-50">₹2,499</span>
                    <span>FREE <span className="text-[10px] font-normal">(with Annual Pass)</span></span>
                 </div>
              </div>
            </div>
            <div className="w-full md:w-64 aspect-[3/4] bg-white rounded-3xl shadow-xl border border-black/5 flex items-center justify-center p-4">
               <div className="w-full h-full bg-health-pink/10 rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                  <BookOpen size={48} className="text-health-pink mb-4" />
                  <p className="text-xs font-bold text-health-dark uppercase">Interactive Book</p>
                  <p className="text-[10px] text-health-gray mt-2">Volume 4: PCOD & Hormones</p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;
