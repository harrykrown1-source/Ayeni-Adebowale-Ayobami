import { motion } from "motion/react";
import { CheckCircle2, Zap, Target, Palette, Layout, Search, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function BrandingPage() {
  const packages = [
    {
      name: "Identity Foundation",
      price: "$1,500",
      desc: "Essentials for founders and organizations needing a professional visual baseline.",
      features: [
        "Primary Logo Design",
        "Secondary Logo & Submarks",
        "Color Palette & Typography Suite",
        "Brand Style Guide (Mini)",
        "Social Media Profile Kit"
      ]
    },
    {
      name: "Authority Suite",
      price: "$3,500",
      desc: "A comprehensive brand system designed for high-end positioning and scale.",
      features: [
        "Full Visual Identity System",
        "Custom Iconography & Illustrations",
        "Presentation & Pitch Deck Templates",
        "Complete Brand Strategy Document",
        "Motion Brand Identity (Logo Reveal)",
        "Brand Voice & Messaging Framework"
      ],
      featured: true
    },
    {
      name: "Monopoly Rebrand",
      price: "$7,500+",
      desc: "For established entities looking to shift their market perception entirely.",
      features: [
        "Total Brand Audit & Strategic Shift",
        "Premium Website Design Audit",
        "Multi-Platform Brand Implementation",
        "Internal Culture Branding Suite",
        "Executive Brand Consulting (4 Sessions)",
        "Trademark-Ready Assets"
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
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6 text-left">Brand Architecture</h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase text-white text-left">
              Become <br />
              The Only <br />
              <span className="text-brand-yellow">Choice.</span>
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <p className="text-xl md:text-2xl text-white/60 leading-tight font-light text-left">
                Design is not just how it looks. It's how people perceive your value. We build visual systems that command respect and premium prices.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/book" className="btn-primary">Start Your Rebrand</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section-padding">
        <div className="container-custom text-left">
          <div className="mb-24 max-w-3xl">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Expertise</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter text-white">
              Visual <br />Engineering.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {[
              { title: "Psychological Design", desc: "Every color and curve is chosen to evoke specific authority triggers.", icon: <Target size={32} /> },
              { title: "Strategic Architecture", desc: "We build systems that scale across digital and physical domains seamlessly.", icon: <Palette size={32} /> },
              { title: "Market Positioning", desc: "Design that differentiates you from competitors and positions you as elite.", icon: <Zap size={32} /> }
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

      {/* Pricing */}
      <section className="bg-brand-gray/30 section-padding border-y border-white/10">
        <div className="container-custom">
          <div className="text-center mb-24">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Investment</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter text-white">Branding Tiers.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {packages.map((pkg) => (
              <div 
                key={pkg.name} 
                className={`p-12 border flex flex-col transition-all duration-500 ${
                  pkg.featured 
                    ? "bg-brand-yellow text-brand-black border-brand-yellow scale-105 z-10 shadow-2xl shadow-brand-yellow/20" 
                    : "bg-brand-black border-white/10 text-brand-white"
                }`}
              >
                <h4 className="text-xs font-black uppercase tracking-widest mb-4 opacity-70">{pkg.name}</h4>
                <div className="mb-10 text-left">
                  <span className="text-5xl font-display font-black tracking-tighter">{pkg.price}</span>
                </div>
                <p className="text-sm mb-12 font-medium leading-relaxed opacity-80 text-left">{pkg.desc}</p>
                <ul className="space-y-6 mb-12 flex-grow text-left">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-start space-x-3 text-xs font-bold uppercase tracking-tight">
                      <CheckCircle2 size={16} className="shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/book" className={`w-full py-6 font-display font-black uppercase tracking-tighter text-center transition-all ${pkg.featured ? "bg-brand-black text-white hover:bg-brand-gray" : "bg-brand-yellow text-brand-black hover:bg-white"}`}>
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
            Don't Just Exit. <br />Build An Empire.
          </h2>
          <Link to="/book" className="inline-block bg-brand-black text-brand-white text-2xl font-display font-black px-16 py-8 hover:bg-brand-gray transition-all uppercase tracking-tighter">
            Book Rebrand Call
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
