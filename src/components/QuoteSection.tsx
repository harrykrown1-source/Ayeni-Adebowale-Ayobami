import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Quote as QuoteIcon } from "lucide-react";
import { getRandomQuote, Quote } from "../constants/quotes";

interface QuoteSectionProps {
  variant?: "light" | "dark" | "yellow";
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({ variant = "dark" }) => {
  const [quoteData, setQuoteData] = useState<Quote | null>(null);

  useEffect(() => {
    setQuoteData(getRandomQuote());
    
    const interval = setInterval(() => {
      setQuoteData(getRandomQuote());
    }, 10000); // Change every 10 seconds

    return () => clearInterval(interval);
  }, []);

  if (!quoteData) return null;

  const bgClass = variant === "light" ? "bg-white text-brand-black" : variant === "yellow" ? "bg-brand-yellow text-brand-black" : "bg-brand-black text-brand-white";
  const quoteColor = variant === "dark" ? "text-brand-yellow/20" : "text-brand-black/10";
  const authorColor = variant === "dark" ? "text-brand-yellow" : "text-brand-black";

  return (
    <section className={`py-24 md:py-32 ${bgClass} border-y border-white/10`}>
      <div className="container-custom relative">
        <QuoteIcon size={120} className={`absolute -top-10 -left-10 ${quoteColor} hidden md:block`} />
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-3xl md:text-5xl font-display font-black leading-tight mb-12 tracking-tighter uppercase italic">
            "{quoteData.text}"
          </p>
          <div className="space-y-2">
            <p className={`text-xl font-display font-black uppercase tracking-tighter ${authorColor}`}>
              — {quoteData.author}
            </p>
            <p className="text-xs font-bold uppercase tracking-widest opacity-40">
              {quoteData.role}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
