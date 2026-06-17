import React from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export const WhatsAppButton: React.FC = () => {
  const phoneNumber = "2347061948149";
  const message = "Hello Harry Krown Media, I would like to inquire about your services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 left-8 z-50 flex items-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:bg-[#22c35e] transition-colors group"
    >
      <div className="relative">
        <MessageCircle size={24} fill="currentColor" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full" />
      </div>
      <span className="font-display font-bold uppercase tracking-widest text-xs">Chat with us</span>
      
      {/* Tooltip-like label that appears on hover */}
      <div className="absolute left-full ml-4 px-4 py-2 bg-brand-black border border-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        <p className="text-[10px] font-bold text-brand-yellow uppercase tracking-widest">Direct Strategy Line</p>
      </div>
    </motion.a>
  );
};
