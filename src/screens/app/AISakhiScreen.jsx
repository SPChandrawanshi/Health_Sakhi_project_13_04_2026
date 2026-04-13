import React, { useState } from 'react';
import { Send, Sparkles, User, Heart, Info, MessageCircle, Mic } from 'lucide-react';

const AISakhiScreen = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, role: 'sakhi', text: 'Namaste! I am your AI Sakhi. How can I support your wellness journey today?', time: '10:00 AM' },
    { id: 2, role: 'user', text: 'I have been feeling very tired lately and my period is late.', time: '10:02 AM' },
    { id: 3, role: 'sakhi', text: 'I understand. Fatigue and irregular cycles can be linked to hormonal shifts, stress, or nutrition. Have you tracked any other symptoms like cravings or sleep changes?', time: '10:02 AM' },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { id: Date.now(), role: 'user', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages([...messages, newMessage]);
    setInput('');
    
    // Simulate Sakhi response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'sakhi',
        text: "I've noted that. Remember, I am an educational guide. For a definitive diagnosis, I recommend scheduling a 15-min call with our clinical advisor, Dr. Sakshi.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col font-sans bg-white md:bg-transparent -m-6 md:m-0">
      {/* Chat Header */}
      <div className="p-6 md:p-8 bg-health-dark text-white md:rounded-t-[3rem] shadow-xl flex items-center justify-between shrink-0">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-health-green rounded-2xl flex items-center justify-center text-white shadow-lg shadow-health-green/20">
               <Sparkles size={24} fill="currentColor" />
            </div>
            <div>
               <h2 className="text-xl font-bold tracking-tight">AI Sakhi</h2>
               <div className="flex items-center gap-1.5 text-health-green text-[10px] font-bold uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 bg-health-green rounded-full animate-pulse"></div>
                  Always Listening
               </div>
            </div>
         </div>
         <div className="flex items-center gap-3">
            <button className="p-2.5 bg-white/10 rounded-xl hover:bg-white/20 transition-all"><Info size={20} /></button>
            <button className="p-2.5 bg-white/10 rounded-xl hover:bg-white/20 transition-all"><Heart size={20} /></button>
         </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide md:bg-health-soft/30">
         {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-3`}>
               {msg.role === 'sakhi' && (
                  <div className="w-8 h-8 rounded-full bg-health-green flex items-center justify-center text-white shrink-0 shadow-md">
                     <Sparkles size={14} fill="currentColor" />
                  </div>
               )}
               <div className={`max-w-[80%] md:max-w-[60%] space-y-1`}>
                  <div className={`p-5 rounded-[2rem] text-sm leading-relaxed shadow-sm font-medium ${
                     msg.role === 'user' 
                        ? 'bg-health-dark text-white rounded-br-none' 
                        : 'bg-white text-health-dark border border-black/5 rounded-bl-none'
                  }`}>
                     {msg.text}
                  </div>
                  <p className={`text-[10px] font-bold text-health-gray px-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                     {msg.time}
                  </p>
               </div>
               {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-health-soft border border-black/5 flex items-center justify-center text-health-gray shrink-0">
                     <User size={14} />
                  </div>
               )}
            </div>
         ))}
      </div>

      {/* Input Area */}
      <div className="p-6 md:p-10 shrink-0">
         <div className="relative group max-w-4xl mx-auto">
            <input 
               type="text" 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && handleSend()}
               placeholder="How are you feeling today?" 
               className="w-full h-16 pl-8 pr-32 bg-white border-2 border-black/5 rounded-[2rem] shadow-2xl shadow-black/5 focus:border-health-green focus:ring-8 focus:ring-health-green/5 outline-none transition-all font-medium"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
               <button className="p-3 text-health-gray hover:text-health-green transition-colors"><Mic size={20} /></button>
               <button 
                  onClick={handleSend}
                  className="w-10 h-10 bg-health-green text-white rounded-2xl flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-health-green/20"
               >
                  <Send size={18} />
               </button>
            </div>
         </div>
         <p className="text-center mt-6 text-[10px] text-health-gray font-bold uppercase tracking-widest leading-relaxed">
            Education Platform • Private & Anonymous • Sakhi is here for you
         </p>
      </div>
    </div>
  );
};

export default AISakhiScreen;
