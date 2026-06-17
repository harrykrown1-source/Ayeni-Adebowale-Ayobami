import { motion } from "motion/react";
import { CheckCircle2, Zap, Target, Star, ArrowRight, Video, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function PromotionsPage() {
  const packs = [
    {
      name: "Starter Pack",
      price: "$40",
      naira: "₦52,000",
      period: "/month",
      features: [
        { label: "3 Posts Monthly", icon: <FileText size={16} /> },
        { label: "High-Retention Editing", icon: <Video size={16} /> },
        { label: "Graphic Design Basics", icon: <Zap size={16} /> }
      ],
      desc: "Perfect for foundational visibility."
    },
    {
      name: "Growth Pack",
      price: "$110",
      naira: "₦150,000",
      period: "/month",
      features: [
        { label: "12 Posts Monthly", icon: <FileText size={16} /> },
        { label: "Motion Graphics Suite", icon: <Video size={16} /> },
        { label: "Brand Positioning Audit", icon: <Target size={16} /> },
        { label: "Premium Captioning", icon: <Zap size={16} /> }
      ],
      desc: "Engineered for rapid authority scaling.",
      featured: true
    },
    {
      name: "Supreme Pack",
      price: "$880",
      naira: "₦1,200,000",
      period: "/2 months",
      features: [
        { label: "60 High-End Posts", icon: <FileText size={16} /> },
        { label: "Cinematic Video Suite", icon: <Video size={16} /> },
        { label: "Priority Media Access", icon: <Star size={16} /> },
        { label: "Full Narrative Control", icon: <Target size={16} /> }
      ],
      desc: "The ultimate weapon for market dominance."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white min-h-screen"
    >
      <section className="pt-40 pb-20 border-b border-white/10 relative overflow-hidden">
         {/* Background elements */}
         <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-yellow/[0.02] blur-[100px] -z-10" />
         
         <div className="container-custom">
            <div className="max-w-4xl">
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-xs mb-6">Promotion Vault</h2>
              <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-display font-black leading-none uppercase tracking-tighter mb-12">
                Book Your <br />
                <span className="text-brand-yellow">Dominance.</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/50 font-light max-w-2xl leading-tight">
                Select your operational tier. We manage the volume, the strategy, and the execution. You own the influence.
              </p>
            </div>
         </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packs.map((pack) => (
              <div 
                key={pack.name}
                className={`p-10 border flex flex-col transition-all duration-700 relative group ${
                  pack.featured 
                    ? "bg-brand-yellow border-brand-yellow text-brand-black scale-105 z-10 shadow-[0_0_60px_rgba(255,215,0,0.15)]" 
                    : "bg-brand-gray/50 border-white/10 text-white hover:border-brand-yellow/50"
                }`}
              >
                {pack.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-brand-black px-4 py-1 text-[10px] font-black uppercase tracking-widest">
                    Most Strategic
                  </div>
                )}
                
                <div className="mb-10 text-left">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-4 opacity-60">{pack.name}</h3>
                  <div className="flex items-end gap-2">
                    <span className="text-5xl font-display font-black tracking-tighter">{pack.price}</span>
                    <span className="text-sm font-bold uppercase pb-1 opacity-40">{pack.period}</span>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest mt-2 opacity-40">{pack.naira} // Local Equivalent</p>
                </div>

                <p className="text-sm font-medium mb-10 leading-relaxed text-left h-12">
                  {pack.desc}
                </p>

                <div className="space-y-6 mb-12 flex-grow">
                  {pack.features.map((f, i) => (
                    <div key={i} className="flex items-center space-x-4 border-b border-current/10 pb-4">
                      <div className="shrink-0 opacity-40">{f.icon}</div>
                      <span className="text-xs font-bold uppercase tracking-wide">{f.label}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  to="/book" 
                  className={`w-full py-6 font-display font-black uppercase tracking-tighter text-center transition-all flex items-center justify-center space-x-3 ${
                    pack.featured 
                      ? "bg-brand-black text-white hover:bg-brand-gray" 
                      : "bg-brand-yellow text-brand-black hover:bg-white"
                  }`}
                >
                  <span>Acquire Tier</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Section */}
      <section className="section-padding bg-brand-gray/20 border-t border-white/10">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="text-left">
              <h4 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-xs mb-6">Operational Logistics</h4>
              <h3 className="text-4xl md:text-6xl font-display font-black leading-none mb-10 uppercase tracking-tighter">
                What Happens <br />After You <br />Acquire.
              </h3>
              <div className="space-y-8">
                {[
                  { title: "Strategic Audit", desc: "We map your current position against your desired authority level." },
                  { title: "Asset Collection", desc: "Our editors ingest your raw assets or schedule production shoots." },
                  { title: "Narrative Deployment", desc: "Content is released on a high-frequency, high-psychology schedule." },
                  { title: "Review & Refine", desc: "Weekly analytics reviews to ensure trajectory is maintained." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6 group">
                    <span className="text-2xl font-display font-black text-brand-yellow/20 group-hover:text-brand-yellow transition-colors">0{i+1}</span>
                    <div>
                      <p className="text-xl font-display font-black uppercase tracking-tight mb-2">{step.title}</p>
                      <p className="text-sm text-white/40 leading-relaxed max-w-sm">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-brand-yellow/5 border border-brand-yellow/10 flex items-center justify-center relative overflow-hidden group">
                 <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-20 grayscale group-hover:opacity-40 transition-opacity" />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
                 <div className="absolute bottom-12 left-12 right-12 bg-white p-8 text-brand-black">
                   <p className="text-xs font-black uppercase tracking-widest mb-4">Authority Note</p>
                   <p className="text-2xl font-display font-black leading-tight uppercase tracking-tighter">"Efficiency is the silent partner of influence."</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-yellow text-brand-black section-padding">
        <div className="container-custom text-center">
          <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter uppercase mb-12">
            Ready to <br />Launch?
          </h2>
          <Link to="/book" className="btn-primary py-8 px-16 text-2xl">Confirm Promotion</Link>
        </div>
      </section>
    </motion.div>
  );
}
