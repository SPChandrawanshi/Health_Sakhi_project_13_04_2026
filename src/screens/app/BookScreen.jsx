import React, { useState } from 'react';
import { BookOpen, List, Bookmark, Type, Search, ArrowLeft, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BookScreen = () => {
  const [activeChapter, setActiveChapter] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const chapters = [
    { title: 'The Silent Signals', pages: 12 },
    { title: 'Decoding Your Hunger', pages: 15 },
    { title: 'The Hormonal Connection', pages: 20 },
    { title: 'Healing from Within', pages: 18 },
    { title: 'The Sakhi Way of Life', pages: 25 },
  ];

  return (
    <div className="flex h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] -mx-4 md:-mx-8 -my-4 md:-my-8 overflow-hidden bg-white">
      {/* Sidebar - Chapters */}
      <aside className={`bg-health-soft border-r border-black/5 transition-all duration-300 ${isSidebarOpen ? 'w-72' : 'w-0'} overflow-hidden flex flex-col`}>
        <div className="p-6 border-b border-black/5 flex items-center justify-between">
          <h3 className="font-bold text-health-dark">Chapters</h3>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
            <ArrowLeft size={20} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {chapters.map((chapter, index) => (
            <button
              key={index}
              onClick={() => setActiveChapter(index)}
              className={`w-full text-left px-4 py-4 rounded-xl transition-all ${
                activeChapter === index 
                  ? 'bg-health-green text-white shadow-lg shadow-health-green/20' 
                  : 'text-health-gray hover:bg-health-green/5 hover:text-health-green'
              }`}
            >
              <div className="text-[10px] uppercase font-bold tracking-widest opacity-70 mb-1">Chapter 0{index + 1}</div>
              <div className="font-bold text-sm leading-tight">{chapter.title}</div>
              <div className="text-[10px] mt-2 opacity-70">{chapter.pages} Pages</div>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Reader View */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#FCFAF7]">
        {/* Reader Header */}
        <header className="h-14 border-b border-black/5 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-health-gray hover:bg-health-soft rounded-lg transition-colors"
            >
              <List size={20} />
            </button>
            <div className="h-4 w-px bg-black/10"></div>
            <h2 className="font-bold text-health-dark truncate max-w-[200px] md:max-w-md">
              Hunger Mystery: The Inner Healing Guide
            </h2>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 text-health-gray hover:bg-health-soft rounded-lg"><Search size={18} /></button>
            <button className="p-2 text-health-gray hover:bg-health-soft rounded-lg"><Type size={18} /></button>
            <button className="p-2 text-health-gray hover:bg-health-soft rounded-lg"><Bookmark size={18} /></button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-6 py-12 md:px-20 lg:px-32 max-w-5xl mx-auto w-full scroll-smooth">
          <article className="prose prose-slate max-w-none">
            <div className="text-center mb-16">
              <span className="text-health-green font-bold text-sm tracking-[0.2em] uppercase">Chapter 0{activeChapter + 1}</span>
              <h1 className="text-4xl md:text-5xl font-bold text-health-dark mt-4 mb-8 leading-tight">
                {chapters[activeChapter].title}
              </h1>
              <div className="h-1 w-20 bg-health-green/20 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-8 text-lg text-slate-700 leading-relaxed font-serif">
              <p className="first-letter:text-7xl first-letter:font-bold first-letter:float-left first-letter:mr-4 first-letter:text-health-green first-letter:leading-[0.8]">
                Every sensation in your body is a message. When you feel that familiar tug of hunger, it’s not just your stomach speaking; it’s a complex symphony of hormones, emotions, and ancestral memory.
              </p>
              
              <p>
                In this chapter, we dive deep into the first layer of the Hunger Mystery. We often confuse 'stomach hunger' with 'emotional hunger'. One is a biological need, while the other is a soul's cry for comfort.
              </p>

              <blockquote className="border-l-4 border-health-pink pl-6 py-2 italic text-2xl text-slate-800 font-medium my-12 bg-health-pink/5 rounded-r-2xl">
                "Your body is not failing you; it is trying to communicate with you in the only language it knows."
              </blockquote>

              <p>
                As we explore the silent signals, you will learn to distinguish between these two states. We will look at how high Stress (Cortisol) mimics the signals of hunger, leading us to crave sweets and processed carbohydrates when what we truly need is rest and a deep breath.
              </p>

              <div className="my-12 p-8 bg-health-green/5 rounded-[2rem] border border-health-green/10">
                 <h3 className="text-xl font-bold text-health-dark mb-4 flex items-center gap-2">
                    <BookOpen className="text-health-green" size={24} />
                    Sakhi's Reflection Exercise
                 </h3>
                 <p className="text-base text-slate-600 mb-6 italic">
                    Close your eyes. Place your hand on your heart. Ask yourself: "Am I hungry, or am I searching for a feeling?" 
                 </p>
                 <button className="btn-primary py-2 px-6 text-sm">Add your reflection note</button>
              </div>

              <p>
                The journey to healing begins with this awareness. In the following sections, we will break down the hormones—Leptin and Ghrelin—and how they play tug-of-war with your willpower.
              </p>
            </div>
          </article>

          {/* Pagination */}
          <div className="mt-20 pt-12 border-t border-black/5 flex items-center justify-between pb-20">
            <button 
               disabled={activeChapter === 0}
               onClick={() => setActiveChapter(activeChapter - 1)}
               className="flex items-center gap-2 font-bold text-health-gray hover:text-health-green disabled:opacity-30"
            >
              <ChevronLeft size={20} />
              Previous
            </button>
            <div className="text-sm text-health-gray font-medium">Page 01 of {chapters[activeChapter].pages}</div>
            <button 
               disabled={activeChapter === chapters.length - 1}
               onClick={() => setActiveChapter(activeChapter + 1)}
               className="flex items-center gap-2 font-bold text-health-gray hover:text-health-green disabled:opacity-30"
            >
              Next
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Reader Footer Controls */}
        <footer className="h-16 bg-white border-t border-black/5 flex items-center justify-center px-6 shrink-0 z-10">
           <div className="w-full max-w-xl h-1.5 bg-health-soft rounded-full overflow-hidden">
              <div className="h-full bg-health-green" style={{ width: `${(activeChapter + 1) / chapters.length * 100}%` }}></div>
           </div>
        </footer>
      </div>

      {/* Floating Notes Button */}
      <button className="fixed bottom-24 right-8 md:bottom-8 w-14 h-14 bg-health-dark text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform md:z-50">
         <MessageSquare size={24} />
      </button>
    </div>
  );
};

export default BookScreen;
