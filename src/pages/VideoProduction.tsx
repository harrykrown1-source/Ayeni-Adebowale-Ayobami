import { motion } from "motion/react";
import { CheckCircle2, Play, Zap, Monitor, Camera, Film, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function VideoProductionPage() {
  const tiers = [
    {
      name: "Starter Pack",
      price: "$40",
      period: "/month",
      desc: "Ideal for beginners looking to establish consistent visibility.",
      features: [
        "3 Short-form videos monthly",
        "High-retention editing",
        "Viral hook engineering",
        "Standard color grading",
        "1 Revision sequence"
      ]
    },
    {
      name: "Growth Engine",
      price: "$110",
      period: "/month",
      desc: "The professional standard for builders commanding attention daily.",
      features: [
        "12 Short-form videos monthly",
        "Advanced motion graphics",
        "Strategic sound design",
        "Narrative-driven pacing",
        "AI-powered captioning",
        "3 Revision sequences"
      ],
      featured: true
    },
    {
      name: "Supreme Authority",
      price: "$880",
      period: "/2 months",
      desc: "Total market domination with heavy-hitting content volume.",
      features: [
        "60 Cinematic videos total",
        "Full publicity/launch strategy",
        "Priority editor access",
        "Custom original soundtrack",
        "Bi-weekly strategy audits",
        "Unlimited revisions"
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white"
    >
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 border-b border-white/10">
        <div className="container-custom">
          <div className="max-w-5xl">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Elite Video Production</h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase text-white">
              Visual <br />
              Possessions. <br />
              <span className="text-brand-yellow text-outline">For the Soul.</span>
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <p className="text-xl md:text-2xl text-white/60 leading-tight font-light">
                We don't just edit videos. We engineer retention. Our cinematic approach ensures your message isn't just seen—it's felt.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/book" className="btn-primary">Start Your Production</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showreel Section Placeholder */}
      <section className="section-padding bg-brand-gray/20">
        <div className="container-custom">
          <div className="aspect-video bg-brand-black border border-white/10 relative group overflow-hidden cursor-pointer">
            <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200" alt="Showreel" className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center text-brand-black group-hover:scale-110 transition-transform">
                <Play size={40} className="fill-brand-black" />
              </div>
            </div>
            <div className="absolute bottom-8 left-8">
              <p className="text-brand-yellow font-display font-black text-2xl uppercase tracking-tighter">Play Showreel // 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-24 max-w-3xl">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Our Workflow</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter text-white">
              The Process <br />Of Precision.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {[
              { title: "Retention Strategy", desc: "We map out hooks and re-engagement points to keep viewers watching.", icon: <Zap size={32} /> },
              { title: "Cinema Grade", desc: "Professional color and sound design that mimics high-end film production.", icon: <Film size={32} /> },
              { title: "Motion Graphics", desc: "Custom overlays and data visualizations that enhance information density.", icon: <Monitor size={32} /> }
            ].map((pillar) => (
              <div key={pillar.title} className="bg-brand-black p-12 hover:bg-brand-gray transition-colors group">
                <div className="text-brand-yellow mb-8 group-hover:scale-110 transition-transform duration-500 inline-block">{pillar.icon}</div>
                <h4 className="text-2xl font-display font-black mb-4 uppercase tracking-tighter text-white">{pillar.title}</h4>
                <p className="text-white/50 leading-relaxed font-light">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-brand-gray/30 section-padding border-y border-white/10">
        <div className="container-custom">
          <div className="text-center mb-24">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Investment</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter text-white">Production Tiers.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {tiers.map((tier) => (
              <div 
                key={tier.name} 
                className={`p-12 border flex flex-col transition-all duration-500 ${
                  tier.featured 
                    ? "bg-brand-yellow text-brand-black border-brand-yellow scale-105 z-10 shadow-2xl shadow-brand-yellow/20" 
                    : "bg-brand-black border-white/10 text-brand-white"
                }`}
              >
                <h4 className="text-xs font-black uppercase tracking-widest mb-4 opacity-70">{tier.name}</h4>
                <div className="mb-10">
                  <span className="text-5xl font-display font-black tracking-tighter">{tier.price}</span>
                  <span className="text-sm font-bold uppercase opacity-40">{tier.period}</span>
                </div>
                <p className="text-sm mb-12 font-medium leading-relaxed opacity-80">{tier.desc}</p>
                <ul className="space-y-6 mb-12 flex-grow">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start space-x-3 text-xs font-bold uppercase tracking-tight">
                      <CheckCircle2 size={16} className="shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/book" className={`w-full py-6 font-display font-black uppercase tracking-tighter text-center transition-all ${tier.featured ? "bg-brand-black text-white hover:bg-brand-gray" : "bg-brand-yellow text-brand-black hover:bg-white"}`}>
                  Acquire Tier
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-yellow text-brand-black section-padding">
        <div className="container-custom text-center">
          <h2 className="text-6xl md:text-8xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase leading-none">
            Let Your Visuals <br />Do the Talking.
          </h2>
          <Link to="/book" className="inline-block bg-brand-black text-brand-white text-2xl font-display font-black px-16 py-8 hover:bg-brand-gray transition-all uppercase tracking-tighter">
            Book Production Now
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
