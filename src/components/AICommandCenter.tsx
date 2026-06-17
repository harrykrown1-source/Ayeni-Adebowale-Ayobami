import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Mic, MicOff, Sparkles, Volume2, VolumeX, X, MessageSquare, Terminal, Database } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Type definition for SpeechRecognition
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
  isFinal: boolean;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onerror: (event: any) => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onend: () => void;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function AICommandCenter() {
  const { user } = useAuth();
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [userName, setUserName] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [showStatus, setShowStatus] = useState(false);
  const [sessionTranscript, setSessionTranscript] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(false);
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const navigate = useNavigate();

  const saveInquiry = useCallback(async () => {
    if (sessionTranscript.length < 2 || isSaving) return;
    setIsSaving(true);
    try {
      // Generate hyper-fast summary
      const prompt = `Session: ${sessionTranscript.join('\n')}. 
      Objective: Summarize visitor's business challenges, requested services, and level of interest. 
      Tone: Brief, technical, actionable. 
      Constraint: Max 30 words.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      const summary = response.text || "Strategic session archived.";

      await addDoc(collection(db, "inquiries"), {
        visitorName: userName || "Anonymous Explorer",
        transcript: sessionTranscript,
        aiSummary: summary,
        createdAt: serverTimestamp(),
      });
      setLastSaved(true);
      setTimeout(() => setLastSaved(false), 3000);
      console.log("Strategic Intel Archived.");
    } catch (e) {
      console.error("Archive failure:", e);
    } finally {
      setIsSaving(false);
    }
  }, [sessionTranscript, userName, isSaving]);

  const speak = useCallback((text: string) => {
    if (isMuted) return;
    
    // Stop any current speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    // Find a good voice (preferably a deep/professional one)
    const voices = window.speechSynthesis.getVoices();
    const targetVoice = voices.find(v => v.name.includes("Google UK English Male") || v.lang === "en-GB") || voices.find(v => v.lang.startsWith("en")) || voices[0];
    if (targetVoice) utterance.voice = targetVoice;
    
    utterance.pitch = 1.0;
    utterance.rate = 1.15; // Slightly faster for efficiency
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  }, [isMuted]);

  const handleCommand = useCallback(async (command: string) => {
    const lowerCommand = command.toLowerCase().trim();
    setTranscript(command);
    setSessionTranscript(prev => [...prev, `User: ${command}`]);
    setShowStatus(true);

    // Navigation & Command Keywords (Fast Exit)
    const targets: Record<string, string> = {
      "service": "/services",
      "identity": "/services/branding",
      "synthetic": "/services",
      "vision": "/services",
      "training": "/academy",
      "broadcast": "/broadcast",
      "home": "/",
      "profile": "/profile",
      "book": "/book",
      "consultation": "/book",
      "academy": "/academy",
      "visibility": "/visibility-lab",
      "plan": "/services",
      "strategy": "/services",
      "branding": "/services/branding",
      "marketing": "/services",
      "coverage": "/services/event-coverage",
      "event": "/services/event-coverage",
      "growth": "/services"
    };

    for (const [key, path] of Object.entries(targets)) {
      if (lowerCommand.includes(key)) {
        navigate(path);
        speak(`Navigating to ${key} node.`);
        if (key === "book" || key === "consultation") saveInquiry();
        return;
      }
    }

    // Scroll Control
    if (lowerCommand.includes("scroll down") || lowerCommand.includes("navigate me down") || lowerCommand.includes("lower")) {
      window.scrollBy({ top: 600, behavior: 'smooth' });
      speak("Scrolling.");
      return;
    }
    if (lowerCommand.includes("scroll up") || lowerCommand.includes("higher")) {
      window.scrollBy({ top: -600, behavior: 'smooth' });
      speak("Adjusting view.");
      return;
    }

    // Capture Name Protocol
    if (lowerCommand.includes("my name is") || lowerCommand.includes("i am")) {
      const name = lowerCommand.split(/my name is|i am/).pop()?.trim().split(" ")[0];
      if (name) {
        setUserName(name);
        localStorage.setItem("visitor_name", name);
        speak(`Welcome, ${name}. Probing your strategic objectives now.`);
        return;
      }
    }

    // Consultative AI Logic
    try {
      const prompt = `User Command: "${command}". 
      Role: Senior Strategic Consultant & Architect @ The Lab of Authority.
      Expertise: PR, Global Branding, Video Intelligence, Institutional Growth, Church Media, Synthetic Visibility, Social Media Scalability, Strategy Execution, Personal Branding, Competition Analysis, Creativity.
      
      Objective: Provide professional consultation or navigation.
      Navigation Nodes: Home, Services, Broadcast, Academy, Media Training.
      
      Response Rules:
      1. If navigation is requested, output "NAVIGATE: [NodeName]".
      2. If a business question is asked (branding/marketing/growth), provide a 20-word expert strategic insight, then ask a follow-up to qualify them (e.g., "What is your primary scale bottleneck?").
      3. Every meaningful interaction MUST be captured for the "Intel Archive". 
      4. Tone: Technical, elite, authoritative, zero-latency.`;
      
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      const text = result.text || "Strategic command acknowledged.";
      
      setSessionTranscript(prev => [...prev, `AI: ${text}`]);

      if (text.startsWith("NAVIGATE:")) {
        const node = text.replace("NAVIGATE:", "").trim().toLowerCase();
        const pathMatch = Object.keys(targets).find(t => node.includes(t));
        if (pathMatch) navigate(targets[pathMatch]);
        speak(`Opening ${node}. Protocol established.`);
      } else {
        speak(text);
        setAiResponse(text);
      }
    } catch (e) {
      speak("Command acknowledged. Analyzing strategic trajectory.");
    }
    
    // Auto-save inquiry if it's a long session
    if (sessionTranscript.length > 5) saveInquiry();
    
    setTimeout(() => { if (!isListening) setShowStatus(false); }, 3000);
  }, [navigate, speak, isListening, sessionTranscript, saveInquiry]);

  useEffect(() => {
    // Priority 1: Firebase User Name
    // Priority 2: Saved Local Storage Name
    const savedName = user?.displayName || localStorage.getItem("visitor_name");
    if (savedName) setUserName(savedName);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = "en-US";

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const last = event.results.length - 1;
        const command = event.results[last][0].transcript;
        handleCommand(command);
      };

      recognition.onend = () => {
        if (isListening) recognition.start(); // Keep it alive
      };

      recognition.onerror = () => setIsListening(false);

      recognitionRef.current = recognition;
    }

    // No automatic vocal greeting on mount to protect user audio space.
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = () => {}; // Prevent restart on unmount
        recognitionRef.current.stop();
      }
    };
  }, [handleCommand, speak, user]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
    }
    setIsListening(!isListening);
    if (!isListening) setShowStatus(true);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[200] flex flex-col items-end space-y-4">
        <AnimatePresence>
          {showStatus && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="bg-brand-black/95 backdrop-blur-xl border border-brand-yellow/30 p-6 rounded-2xl shadow-2xl w-72"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Lab AI // Active</span>
                </div>
                <button onClick={() => setShowStatus(false)} className="text-white/20 hover:text-white">
                  <X size={14} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <p className="text-[11px] text-white/80 font-mono italic">
                    {transcript || "Listening for command..."}
                  </p>
                </div>

                {isSpeaking && (
                  <div className="flex items-center space-x-2">
                    <motion.div 
                      animate={{ height: [4, 12, 6, 14, 8] }}
                      transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                      className="w-1 bg-brand-yellow rounded-full"
                    />
                    <motion.div 
                      animate={{ height: [8, 14, 4, 12, 6] }}
                      transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
                      className="w-1 bg-brand-yellow rounded-full"
                    />
                    <motion.div 
                      animate={{ height: [6, 4, 14, 8, 12] }}
                      transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                      className="w-1 bg-brand-yellow rounded-full"
                    />
                    <span className="text-[9px] font-black uppercase tracking-widest text-brand-yellow animate-pulse">Transmitting Voice</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-4 rounded-full border transition-all ${isMuted ? "bg-red-500/10 border-red-500/30 text-red-500" : "bg-white/5 border-white/10 text-white/40 hover:text-white"}`}
            title={isMuted ? "Unmute AI Voice" : "Mute AI Voice"}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          
          <button
            onClick={toggleListening}
            className={`p-5 rounded-full shadow-[0_0_40px_rgba(255,215,0,0.2)] transition-all relative ${isListening ? "bg-brand-yellow text-brand-black" : "bg-brand-black border border-white/10 text-white hover:border-brand-yellow"}`}
          >
            {isListening && (
              <motion.div
                layoutId="pulse"
                initial={false}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-brand-yellow opacity-20"
              />
            )}
            {isListening ? <Mic size={24} /> : <MicOff size={24} />}
          </button>
        </div>
      </div>
    </>
  );
}
