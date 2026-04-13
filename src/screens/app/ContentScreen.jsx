import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight, PlayCircle, BookOpen, Clock, Heart } from 'lucide-react';

const ContentScreen = () => {
  const [expandedModule, setExpandedModule] = useState(0);

  const modules = [
    {
      id: 0,
      title: 'Women Health Foundations',
      description: 'Understanding the fundamentals of your biological journey.',
      subcategories: [
        {
          title: 'Puberty & Early Years',
          playlists: [
            {
              title: 'Basics of Hormones',
              videos: [
                { title: 'The Puberty Roadmap', duration: '12:45' },
                { title: 'Emotional Changes', duration: '08:20' },
              ]
            }
          ]
        },
        {
          title: 'Menstrual Wellness',
          playlists: [
            {
              title: 'Decoding Your Cycle',
              videos: [
                { title: 'Understanding Phases', duration: '15:10' },
                { title: 'Managing Pain Naturally', duration: '10:30' },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 1,
      title: 'Heart & Lifestyle',
      description: 'Strengthening your heart and health from the inside out.',
      subcategories: []
    },
    {
      id: 2,
      title: 'Mental & Emotional Healing',
      description: 'Techniques for stress management and inner peace.',
      subcategories: []
    }
  ];

  return (
    <div className="space-y-8 pb-20">
      <section>
        <h1 className="text-3xl font-bold text-health-dark mb-2">Content Library</h1>
        <p className="text-health-gray font-medium">Explore curated modules for your wellness journey.</p>
      </section>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-health-gray" size={20} />
        <input 
          type="text" 
          placeholder="Search for videos, books, or topics..." 
          className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white border border-black/5 shadow-sm focus:border-health-green outline-none transition-all"
        />
      </div>

      {/* Modules List */}
      <div className="space-y-4">
        {modules.map((module) => (
          <div key={module.id} className="bg-white rounded-[2rem] border border-black/5 shadow-sm overflow-hidden">
            <button 
              onClick={() => setExpandedModule(expandedModule === module.id ? -1 : module.id)}
              className="w-full text-left p-6 md:p-8 flex items-center justify-between group"
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold text-health-dark mb-1 group-hover:text-health-green transition-colors">{module.title}</h3>
                <p className="text-sm text-health-gray">{module.description}</p>
              </div>
              <div className={`p-2 rounded-full transition-all ${expandedModule === module.id ? 'bg-health-green text-white rotate-180' : 'bg-health-soft text-health-gray'}`}>
                <ChevronDown size={24} />
              </div>
            </button>

            {expandedModule === module.id && (
              <div className="px-6 md:px-8 pb-8 space-y-8 border-t border-black/5 pt-8 animate-in fade-in slide-in-from-top-4 duration-300">
                {module.subcategories.length > 0 ? (
                  module.subcategories.map((sub, sIdx) => (
                    <div key={sIdx} className="space-y-4">
                      <div className="flex items-center gap-2 text-health-green font-bold text-sm uppercase tracking-widest">
                         <div className="w-1.5 h-1.5 bg-health-green rounded-full"></div>
                         {sub.title}
                      </div>
                      
                      <div className="space-y-3">
                        {sub.playlists.map((playlist, pIdx) => (
                          <div key={pIdx} className="bg-health-soft/50 rounded-2xl p-6">
                            <h4 className="font-bold text-health-dark mb-4 flex items-center justify-between">
                              {playlist.title}
                              <span className="text-[10px] bg-white px-2 py-1 rounded-md border border-black/5">{playlist.videos.length} Sessions</span>
                            </h4>
                            <div className="space-y-2">
                              {playlist.videos.map((video, vIdx) => (
                                <button key={vIdx} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white transition-all group">
                                  <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-health-green group-hover:bg-health-green group-hover:text-white transition-all shadow-sm">
                                      <PlayCircle size={18} />
                                    </div>
                                    <span className="text-sm font-medium text-health-dark">{video.title}</span>
                                  </div>
                                  <span className="text-xs text-health-gray font-mono">{video.duration}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 bg-health-soft rounded-full flex items-center justify-center text-health-gray mx-auto mb-4 opacity-50">
                      <Clock size={32} />
                    </div>
                    <p className="text-health-gray font-medium">Coming soon to your library...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentScreen;
