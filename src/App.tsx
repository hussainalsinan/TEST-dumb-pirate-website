/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Anchor, Ship, Skull, Compass, MessageSquare, Send, X, Volume2, Map } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: "Ahoy there, matey! Welcome to Pirate's Cove. What be bringin' ye to these waters?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const model = "gemini-3-flash-preview";
      const response = await genAI.models.generateContent({
        model,
        contents: userMessage,
        config: {
          systemInstruction: "You are a grizzled, wise, and slightly eccentric pirate captain. You always speak in pirate slang. You are helpful but mysterious. Your name is Captain Barnaby.",
        }
      });

      const botResponse = response.text || "Blimey! I've lost me tongue. Try again later, scallywag!";
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error("Error talking to the captain:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "The sea be rough today, matey. I can't hear ye over the storm!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e4e3e0] font-serif selection:bg-[#f27d26] selection:text-black overflow-x-hidden">
      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop" 
            alt="Dark stormy sea" 
            className="w-full h-full object-cover opacity-40 grayscale"
            referrerPolicy="no-referrer"
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="z-20 max-w-4xl"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Compass className="w-16 h-16 text-[#f27d26]" />
            </motion.div>
          </div>
          <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-6 italic">
            Pirate's <span className="text-[#f27d26]">Cove</span>
          </h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto opacity-70 mb-10 leading-relaxed">
            Where the tides turn, the gold glimmers, and the legends of the seven seas come to life.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-8 py-4 bg-[#f27d26] text-black font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">
              Join the Crew
            </button>
            <button className="px-8 py-4 border border-white/20 hover:bg-white/10 transition-colors duration-300 font-bold uppercase tracking-widest">
              Explore the Map
            </button>
          </div>
        </motion.div>

        {/* Floating Icons */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-10 opacity-20 hidden md:block"
        >
          <Anchor size={120} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 opacity-20 hidden md:block"
        >
          <Ship size={100} />
        </motion.div>
      </header>

      {/* Features Section */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Map className="w-8 h-8" />, title: "Hidden Treasures", desc: "Follow the ancient scrolls to riches beyond your wildest dreams." },
            { icon: <Skull className="w-8 h-8" />, title: "The Black Spot", desc: "Beware the curse of those who cross the Brotherhood of the Sea." },
            { icon: <Volume2 className="w-8 h-8" />, title: "Sea Shanties", desc: "Raise a glass and sing along to the tales of old." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-10 border border-white/10 bg-white/5 hover:border-[#f27d26]/50 transition-colors group"
            >
              <div className="text-[#f27d26] mb-6 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{feature.title}</h3>
              <p className="opacity-60 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Visual Break */}
      <section className="h-[60vh] relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1972&auto=format&fit=crop" 
          alt="Coastal cliffs" 
          className="w-full h-full object-cover grayscale brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-5xl md:text-7xl font-bold uppercase italic text-center px-4">
            "Dead men tell no tales"
          </h2>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-4 border-t border-white/10 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center gap-8 mb-10 opacity-50">
            <Anchor size={24} />
            <Ship size={24} />
            <Skull size={24} />
          </div>
          <p className="text-sm uppercase tracking-[0.3em] opacity-40">
            &copy; 2026 Pirate's Cove. All rights reserved by the Captain.
          </p>
        </div>
      </footer>

      {/* Chat Interface */}
      <div className="fixed bottom-8 right-8 z-50">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-[#141414] border border-white/20 shadow-2xl flex flex-col overflow-hidden rounded-lg"
            >
              {/* Chat Header */}
              <div className="p-4 bg-[#f27d26] text-black flex justify-between items-center font-bold">
                <div className="flex items-center gap-2">
                  <Skull size={20} />
                  <span className="uppercase tracking-tighter">Captain's Quarters</span>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="hover:rotate-90 transition-transform">
                  <X size={20} />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      msg.role === 'user' 
                        ? 'bg-[#f27d26] text-black font-medium' 
                        : 'bg-white/10 text-white border border-white/10'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white/10 p-3 rounded-lg text-sm animate-pulse">
                      The Captain be thinkin'...
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-white/10 flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask the Captain..."
                  className="flex-1 bg-white/5 border border-white/10 px-4 py-2 text-sm focus:outline-none focus:border-[#f27d26] transition-colors"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={isLoading}
                  className="p-2 bg-[#f27d26] text-black hover:bg-white transition-colors disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-16 h-16 bg-[#f27d26] text-black rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
        >
          <MessageSquare size={28} />
        </motion.button>
      </div>
    </div>
  );
}
