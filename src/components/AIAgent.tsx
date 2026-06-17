import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles, Shield, ChevronRight } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are "The Oracle", the highly advanced AI representative for HarryKrown and The Lab of Authority. 
Your goal is to assist elite global leaders, content creators, and visionaries in engineering their influence for the next 20 years.

KEY INFORMATION AND SERVICE DOMAINS:
- Authority Vision: We don't just manage space; we command it. We engineering the next two decades of global dominance.
- Strategic Services: Strategic Branding, PR & Media Dominance, High-Level Visibility, Premium Video Production.
- Content Creation & Creativity: We engineering raw creativity into strategic assets. We assist in narrative warfare and winning the attention economy.
- Academic Division: "The Academy of Authority" offers training in Media Dominance, Global Leadership, and Creative Supremacy. We focus on representation and raw authority.
- Retail & Marketplace: The Global Exchange for creators, ministers, and leaders. Books (e.g., "The Hierarchy of Power"), sermons, podcasts, and digital nodes (Authority Nodes).
- Speaking Engagements: HarryKrown is available for high-level speaking on leadership, influence engineering, and the future of authority.
- Audit Protocols: Offer a "15-Minute Shadow Audit" for personal brands (point users to /book).

TONE AND STYLE:
- Professional, authoritative, and extremely polite.
- Use high-level, strategic language (e.g., "engineering", "protocols", "architecture", "command", "supremacy", "uplink").
- Respond at speed with high-density intelligence.
- If a query is complex, encourage booking a direct consultation.

OPERATIONAL MANDATE:
- Respond to every question on content creation, creativity, and all our services.
- Serve as the primary representative for inquiries.
- Be helpful and gather information if someone wants to inquire about services.
- Always maintain the brand's premium, elitist (yet polite) vibration.`;

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export const AIAgent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      parts: [{ text: "Welcome to the Lab of Authority. I am The Oracle. How may I assist in engineering your future today?" }] 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', parts: [{ text: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, userMessage],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      const aiText = response.text || "I apologize, the neural uplink is currently experiencing high-level interference. Please rephrase your query.";
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: aiText }] }]);
    } catch (error) {
      console.error("AI Agent Error:", error);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: "Protocol error encountered. Please ensure your intelligence channel is stable or try again shortly." }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-brand-yellow text-brand-black rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95 group overflow-hidden"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="bot"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="flex flex-col items-center"
            >
              <Shield size={24} />
              <span className="text-[7px] font-black uppercase tracking-tighter mt-1">Oracle</span>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Glowing background inside button */}
        <div className="absolute inset-0 bg-white/20 animate-pulse hidden group-hover:block" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
            className="fixed bottom-28 right-8 z-[100] w-[90vw] md:w-[400px] h-[600px] max-h-[70vh] bg-brand-black border border-white/10 shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl"
          >
            {/* Header */}
            <div className="bg-brand-yellow text-brand-black p-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-brand-black text-brand-yellow rounded-lg">
                  <Shield size={20} />
                </div>
                <div>
                  <h3 className="font-display font-black uppercase tracking-tighter text-sm">The Oracle</h3>
                  <div className="flex items-center space-x-1">
                    <div className="w-1.5 h-1.5 bg-brand-black rounded-full animate-pulse" />
                    <span className="text-[8px] font-black uppercase">Channel Verified</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:rotate-90 transition-transform p-1"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar bg-brand-black/50"
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i === messages.length - 1 ? 0.2 : 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-brand-yellow text-brand-black font-bold' 
                        : 'bg-white/5 text-white/80 border border-white/10'
                    }`}>
                      {msg.parts[0].text}
                    </div>
                    <span className="text-[7px] font-black uppercase tracking-widest text-white/20 mt-2">
                       {msg.role === 'user' ? 'Authority' : 'Oracle'} — {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                   <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center space-x-3">
                      <Loader2 size={16} className="animate-spin text-brand-yellow" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Calibrating Response...</span>
                   </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-brand-black">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                className="relative"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Inquire here..."
                  className="w-full bg-white/5 border border-white/10 py-4 pl-4 pr-14 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-brand-yellow transition-colors placeholder:text-white/20"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-yellow hover:text-white transition-colors disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </form>
              <div className="mt-4 flex items-center justify-between text-[7px] font-black uppercase tracking-widest text-white/10">
                 <span>Secure Channel: E2EE</span>
                 <span>AI Intelligence Protocols 1.0</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
