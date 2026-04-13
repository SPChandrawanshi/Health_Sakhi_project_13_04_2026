import React from 'react';
import { Heart, Shield, Sparkles, BookOpen, Video, Users, Check, Star, ArrowRight, Play, MessageCircle, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="w-full font-sans bg-white">
      {/* Dynamic Hero Section */}
      <section className="relative pt-28 pb-32 px-4 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-green-100/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-pink-100/40 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 -z-10"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-black/5 shadow-xl shadow-black/5 rounded-full font-bold text-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="flex h-2 w-2 rounded-full bg-health-green animate-pulse"></span>
              <span className="text-slate-800 tracking-wide uppercase text-[10px]">Your Operating System for Wellness</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[1.05] tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              Heal better. <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-health-green to-emerald-600">
                Live fully.
              </span>
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              HealthSakhi is not just an app. It's a doctor-curated platform combining AI empathy, video learning, and community to support every stage of a woman's life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <Link to="/login" className="px-8 py-5 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black hover:scale-[1.02] transition-transform shadow-2xl shadow-slate-900/20 flex items-center justify-center gap-3 w-full sm:w-auto">
                Start Your Journey <ArrowRight size={18} />
              </Link>
              <a href="#features" onClick={(e) => {
                e.preventDefault();
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                window.history.pushState(null, '', '#features');
              }} className="px-8 py-5 bg-white text-slate-800 border-2 border-slate-100 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center gap-3 w-full sm:w-auto cursor-pointer">
                <Play size={18} className="text-health-green" fill="currentColor" /> Watch Demo
              </a>
            </div>
            
            {/* Social Proof */}
            <div className="mt-14 pt-10 border-t border-black/5 flex items-center justify-center lg:justify-start gap-8 animate-in fade-in duration-700 delay-500">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4, 5].map(i => (
                  <img key={i} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} alt="" />
                ))}
              </div>
              <div>
                <div className="flex items-center justify-center lg:justify-start gap-1 text-yellow-500 mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm font-bold text-slate-800">Joined by 10,000+ women</p>
              </div>
            </div>
          </div>
          
          <div className="relative lg:h-[700px] flex items-center justify-center animate-in zoom-in duration-1000 delay-300">
             <div className="absolute inset-0 bg-gradient-to-tr from-health-green/20 to-emerald-50/10 rounded-[4rem] rotate-6 scale-105 -z-10"></div>
             <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" 
                alt="Wellness App Interface" 
                className="w-full h-full object-cover rounded-[3rem] shadow-2xl shadow-black/10 z-10 border-8 border-white"
             />
             
             {/* Floating UI Elements */}
             <div className="absolute top-10 -left-10 bg-white p-5 rounded-3xl shadow-2xl border border-black/5 hidden md:flex items-center gap-4 z-20 hover:-translate-y-2 transition-transform duration-500">
                <div className="w-12 h-12 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center"><Heart size={20} fill="currentColor" /></div>
                <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Daily Vitality</p>
                   <p className="text-xl font-black text-slate-800 tracking-tight mt-0.5">+24%</p>
                </div>
             </div>
             
             <div className="absolute bottom-20 -right-12 bg-slate-900 p-6 rounded-3xl shadow-2xl border border-white/10 z-20 max-w-[240px] hidden md:block hover:-translate-y-2 transition-transform duration-500">
                <div className="flex items-center gap-3 mb-3">
                   <div className="flex w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></div>
                   <p className="text-xs font-black text-white uppercase tracking-widest">AI Sakhi Active</p>
                </div>
                <p className="text-sm text-white/80 font-medium leading-relaxed">"Your hydration levels look perfect today. Ready for your evening meditation?"</p>
             </div>
          </div>
        </div>
      </section>

      {/* Trusted By Strip */}
      <div className="border-y border-black/5 bg-slate-50 py-10">
         <div className="max-w-7xl mx-auto px-4">
            <p className="text-center text-xs font-black text-slate-400 uppercase tracking-widest mb-8">Recognized and curated by leading institutions</p>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <h3 className="text-2xl font-black text-slate-800 tracking-tighter">Apollo<span className="text-health-green">+</span></h3>
               <h3 className="text-2xl font-black text-slate-800 tracking-tighter font-serif italic">Women's Health</h3>
               <h3 className="text-2xl font-black text-slate-800 tracking-tighter mix-blend-multiply">MaxCare</h3>
               <h3 className="text-2xl font-black text-slate-800 tracking-tighter">FORTIS</h3>
            </div>
         </div>
      </div>

      {/* Premium Bento Grid Features */}
      <section id="why-us" className="py-32 px-4 scroll-mt-20">
         <div className="max-w-7xl mx-auto" id="features">
            <div className="max-w-3xl mb-20 text-center lg:text-left">
               <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-6">A complete ecosystem.<br className="hidden md:block"/>Not just articles.</h2>
               <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed">We replaced fragmented Google searches with a structured, empathetic, and doctor-verified wellness operating system.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto md:auto-rows-[340px]">
               {/* Bento Box 1: AI */}
               <div className="md:col-span-2 bg-slate-900 rounded-[3rem] p-10 md:p-14 relative overflow-hidden group min-h-[300px]">
                  <div className="absolute top-0 right-0 w-96 h-96 bg-health-green/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 group-hover:scale-150 transition-transform duration-1000 pointer-events-none"></div>
                  <div className="relative z-10 h-full flex flex-col justify-between">
                     <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-md mb-6 border border-white/10">
                        <MessageCircle size={28} />
                     </div>
                     <div>
                        <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4">Meet AI Sakhi.</h3>
                        <p className="text-md md:text-lg text-white/60 font-medium max-w-md">Your 24/7 empathetic companion. Need a recipe for PCOD? Feeling anxious? She's here to listen and guide.</p>
                     </div>
                  </div>
               </div>

               {/* Bento Box 2: Video */}
               <div className="bg-health-green/10 rounded-[3rem] p-10 relative overflow-hidden group min-h-[300px] flex flex-col">
                  <div className="w-14 h-14 bg-health-green text-white rounded-2xl flex items-center justify-center mb-auto border border-health-green/20 shadow-xl shadow-health-green/20 group-hover:scale-110 transition-transform duration-500">
                     <Video size={28} />
                  </div>
                  <div className="mt-auto pt-16">
                     <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Cinematic Learning</h3>
                     <p className="text-slate-600 font-medium leading-relaxed">500+ byte-sized insights from top tier gynecologists.</p>
                  </div>
               </div>

               {/* Bento Box 3: Books */}
               <div className="bg-orange-50 rounded-[3rem] p-10 relative overflow-hidden group min-h-[300px] flex flex-col">
                  <div className="w-14 h-14 bg-orange-500 text-white rounded-2xl flex items-center justify-center mb-auto shadow-xl shadow-orange-500/20 group-hover:scale-110 transition-transform duration-500">
                     <BookOpen size={28} />
                  </div>
                  <div className="mt-auto pt-16">
                     <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Interactive Books</h3>
                     <p className="text-slate-600 font-medium leading-relaxed">Read story-driven books tailored exactly to your body phase.</p>
                  </div>
               </div>

               {/* Bento Box 4: Experts */}
               <div className="md:col-span-2 bg-slate-50 border border-black/5 rounded-[3rem] p-10 md:p-14 relative overflow-hidden group min-h-[300px]">
                  <div className="relative z-10 h-full flex flex-col justify-between md:flex-row md:items-center gap-10">
                     <div>
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-sm border border-black/5 mb-6">
                           <Users size={28} />
                        </div>
                        <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">Talk to humans.</h3>
                        <p className="text-md md:text-lg text-slate-500 font-medium max-w-sm">Every plan includes monthly 1-on-1 calls with real wellness advisors to review your progress.</p>
                     </div>
                     <div className="flex-shrink-0 flex -space-x-4">
                        {[10, 21, 32].map((i, index) => (
                           <img key={i} className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-slate-50 shadow-xl group-hover:-translate-y-2 transition-transform duration-500" style={{ transitionDelay: `${index*50}ms`}} src={`https://ui-avatars.com/api/?name=Doc+${i}&background=0f172a&color=fff`} alt="" />
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Pricing Section (Premium View) */}
      <section id="pricing" className="py-32 bg-slate-900 text-white px-4 scroll-mt-20 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-health-green/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Invest in your vitality.</h2>
            <p className="text-lg md:text-xl text-white/60 font-medium">Simple, transparent pricing. Cancel anytime.</p>
          </div>
          
          <div className="max-w-lg mx-auto">
            <div className="bg-white/5 backdrop-blur-3xl rounded-[3.5rem] p-8 md:p-12 border border-white/10 relative shadow-2xl hover:border-health-green/50 transition-colors duration-500">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-health-green text-slate-900 px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-health-green/20 truncate">
                Most Popular
              </div>

              <div className="text-center mb-10 mt-4 md:mt-0">
                 <h3 className="text-2xl md:text-3xl font-black mb-4">Complete Wellness</h3>
                 <div className="flex items-center justify-center gap-3 md:gap-4">
                   <span className="text-xl md:text-2xl text-white/40 font-bold line-through">₹14,999</span>
                   <span className="text-5xl md:text-6xl font-black tracking-tight">₹8,999</span>
                 </div>
                 <p className="text-health-green font-bold text-[10px] md:text-xs mt-4 tracking-widest uppercase">per year</p>
              </div>
              
              <div className="space-y-4 md:space-y-5 mb-12">
                {[
                  '500+ Cinematic Video Modules',
                  'Full library of Interactive Books',
                  'Unlimited AI Sakhi Chat Access',
                  'Monthly 1-on-1 Strategy Call',
                  'Family Profile Management',
                  'Priority Medical Support'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-white/80 font-medium text-sm md:text-base">
                    <div className="w-6 h-6 bg-health-green/20 rounded-full flex items-center justify-center text-health-green flex-shrink-0">
                      <Check size={14} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              
              <Link to="/login" className="flex items-center justify-center bg-white text-slate-900 w-full py-5 md:py-6 rounded-[2rem] font-black text-[10px] md:text-[12px] uppercase tracking-[0.2em] shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-transform">
                Claim Offer Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
