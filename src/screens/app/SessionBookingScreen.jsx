import React from 'react';
import { Calendar, Clock, Video, Star, Shield, ChevronRight, CheckCircle2 } from 'lucide-react';

const SessionBookingScreen = () => {
  const advisors = [
    { 
      id: 1, 
      name: 'Dr. Sakshi Sharma', 
      role: 'Clinical Wellness Lead', 
      bio: 'MBBS with 12+ years of experience in hormonal health and lifestyle medicine for women.',
      rating: 4.9, 
      reviews: 840,
      image: 'https://ui-avatars.com/api/?name=Dr+Sakshi&background=0f172a&color=fff',
      tags: ['PCOD Specialist', 'Thyroid', 'Pregnancy']
    },
    { 
      id: 2, 
      name: 'Nutritionist Priya', 
      role: 'Diet & Cravings Expert', 
      bio: 'Specializing in Indian diets, food relationship healing, and sustainable weight management.',
      rating: 4.8, 
      reviews: 520,
      image: 'https://ui-avatars.com/api/?name=Priya+N&background=6BCB77&color=fff',
      tags: ['Gut Health', 'Diabetes', 'Weight Loss']
    }
  ];

  return (
    <div className="space-y-12 pb-20 font-sans">
      {/* Header */}
      <section>
         <div className="bg-health-pink/5 border border-health-pink/20 rounded-[3rem] p-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 space-y-6">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-health-pink/10 text-health-pink rounded-full text-[10px] font-black uppercase tracking-widest">
                  Personalized Guidance
               </div>
               <h1 className="text-4xl font-black text-health-dark tracking-tight leading-none">Book your <span className="text-health-pink">15-min Sakhi session.</span></h1>
               <p className="text-health-gray font-medium leading-relaxed max-w-lg">
                  Need a private conversation? Talk to our doctor-curated experts about hormonal health, nutrition, or emotional wellness in a safe, judgment-free space.
               </p>
               <div className="flex items-center gap-8 text-[10px] font-bold text-health-dark uppercase tracking-widest">
                  <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-health-green" /> 100% Private</div>
                  <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-health-green" /> Expert Led</div>
               </div>
            </div>
            <div className="w-64 h-64 bg-white rounded-[3rem] shadow-2xl shadow-health-pink/10 flex items-center justify-center p-8 border border-black/5 rotate-3 hover:rotate-0 transition-transform duration-500">
               <div className="text-center text-health-dark">
                  <Video size={48} className="mx-auto mb-4 text-health-pink" />
                  <p className="text-xs font-black uppercase tracking-widest">Premium Care</p>
                  <p className="text-[10px] text-health-gray mt-2">Included in Annual Pass</p>
               </div>
            </div>
         </div>
      </section>

      {/* Expert Grid */}
      <section className="space-y-8">
         <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-health-dark tracking-tight">Our Wellness Advisors</h2>
            <button className="text-xs font-bold text-health-green uppercase tracking-widest">See Full Roster</button>
         </div>
         
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {advisors.map((adv) => (
               <div key={adv.id} className="bg-white rounded-[3rem] p-8 border border-black/5 shadow-sm hover:shadow-xl hover:shadow-black/[0.02] transition-all group overflow-hidden relative">
                  <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                     <div className="w-24 h-24 rounded-[2rem] overflow-hidden shrink-0 border-4 border-health-soft">
                        <img src={adv.image} alt={adv.name} className="w-full h-full object-cover" />
                     </div>
                     <div className="flex-1 space-y-4">
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-xl font-bold text-health-dark">{adv.name}</h3>
                              <Shield size={14} className="text-blue-500" fill="currentColor" />
                           </div>
                           <p className="text-[10px] font-black text-health-green uppercase tracking-widest">{adv.role}</p>
                        </div>
                        <p className="text-sm text-health-gray font-medium leading-relaxed">{adv.bio}</p>
                        <div className="flex flex-wrap gap-2">
                           {adv.tags.map(tag => (
                              <span key={tag} className="px-3 py-1 bg-health-soft rounded-lg text-[9px] font-bold text-health-dark">{tag}</span>
                           ))}
                        </div>
                        <div className="flex items-center gap-6 pt-4">
                           <div className="flex items-center gap-1.5 font-black text-health-dark text-xs">
                              <Star size={16} fill="#FFD700" className="text-transparent" />
                              {adv.rating} <span className="text-health-gray font-bold">({adv.reviews})</span>
                           </div>
                           <button className="flex-1 py-4 bg-health-dark text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-black transition-colors flex items-center justify-center gap-2">
                              Select Expert <ChevronRight size={14} />
                           </button>
                        </div>
                     </div>
                  </div>
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-health-soft/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
               </div>
            ))}
         </div>
      </section>

      {/* Booking Calendar Placeholder (Integrated) */}
      <section className="bg-white rounded-[3.5rem] p-10 md:p-14 border border-black/5 shadow-sm text-center space-y-8">
         <div className="w-20 h-20 bg-health-soft rounded-[2rem] flex items-center justify-center text-health-green mx-auto">
            <Calendar size={36} />
         </div>
         <div className="max-w-md mx-auto space-y-4">
            <h2 className="text-2xl font-black text-health-dark">Select your slot.</h2>
            <p className="text-health-gray font-medium">Choose an expert first to see their available real-time consultation slots.</p>
         </div>
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto opacity-20 grayscale pointer-events-none">
            {[1,2,3,4,5,6,7,8].map(i => (
               <div key={i} className="py-4 border border-black/5 rounded-2xl">
                  <p className="text-[10px] font-bold text-health-gray">10:00 AM</p>
               </div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default SessionBookingScreen;
