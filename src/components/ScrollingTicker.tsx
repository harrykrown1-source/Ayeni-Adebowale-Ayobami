import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Mic } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

interface ScrollingTickerProps {
  text?: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const ScrollingTicker: React.FC<ScrollingTickerProps> = ({ text: initialText }) => {
  const staticHeadlines = [
    "Strategic PR: We Don't Just Tell Stories, We Build Legacies",
    "Social Media Growth: 300% Average Engagement Increase for Clients",
    "Personal Branding: Position Yourself as a Global Authority",
    "Media Management: Elite Solutions for Ministries and Organizations",
    "Content Ecosystems: Turn Attention into Revenue"
  ];
  const [headlines, setHeadlines] = useState<string[]>(initialText ? [initialText, ...staticHeadlines] : staticHeadlines);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Generate 8 short, professional news headlines and strategic insights about Public Relations, Social Media Growth, Personal Branding, and Media Strategy. Keep them under 10 words each. Return as a plain list without emojis or special characters.",
        });
        const text = response.text || "";
        const lines = text.split('\n')
          .filter(line => line.trim().length > 0)
          .map(line => line.replace(/^\d+\.\s*/, '').trim());
        
        if (lines.length > 0) {
          setHeadlines(prev => [...prev, ...lines]);
        }
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };

    fetchNews();
    // Refresh news every 5 minutes
    const interval = setInterval(fetchNews, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const displayText = headlines.join(" • ");

  return (
    <div className="bg-brand-yellow text-brand-black overflow-hidden py-4 relative flex items-center border-y border-brand-black">
      <div className="absolute left-0 z-10 bg-brand-yellow px-6 flex items-center h-full border-r border-brand-black/20">
        <Mic size={18} className="animate-pulse" />
        <span className="ml-3 text-xs font-black uppercase tracking-tighter whitespace-nowrap">Live Insights</span>
      </div>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: 60,
          ease: "linear",
        }}
        className="whitespace-nowrap pl-[180px] flex"
      >
        <span className="text-xl font-display font-black uppercase tracking-tighter inline-block px-4">
          {displayText} • {displayText}
        </span>
      </motion.div>
    </div>
  );
};
