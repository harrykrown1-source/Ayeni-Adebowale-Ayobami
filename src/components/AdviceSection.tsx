import React from "react";
import { motion } from "motion/react";
import { Zap, Target, TrendingUp, ShieldCheck } from "lucide-react";

interface AdviceItem {
  title: string;
  tip: string;
  icon?: React.ReactNode;
}

interface AdviceSectionProps {
  title?: string;
  subtitle?: string;
  items: AdviceItem[];
}

export const AdviceSection: React.FC<AdviceSectionProps> = ({ 
  title = "Strategy Nuggets", 
  subtitle = "Advice & Tips for the Modern Creator",
  items 
}) => {
  return (
    <section className="section-padding bg-brand-gray/30 border-y border-white/10">
      <div className="container-custom">
        <div className="mb-20 text-center">
          <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-4">{title}</h2>
          <h3 className="text-4xl md:text-6xl font-display font-black leading-none uppercase tracking-tighter">{subtitle}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-10 hover:border-brand-yellow/50 transition-all group"
            >
              <div className="text-brand-yellow mb-8 group-hover:scale-110 transition-transform duration-500 inline-block">
                {item.icon || <Zap size={32} />}
              </div>
              <h4 className="text-xl font-display font-bold mb-4 uppercase tracking-tighter">{item.title}</h4>
              <p className="text-white/50 leading-relaxed text-sm font-light">{item.tip}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
