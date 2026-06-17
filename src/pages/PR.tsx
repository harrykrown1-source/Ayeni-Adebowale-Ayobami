import { motion } from "motion/react";
import { CheckCircle2, ArrowRight, Target, Globe, Shield, Mic, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function PRPage() {
  const pillars = [
    {
      title: "Authority Positioning",
      desc: "We craft a powerful personal brand that makes you the obvious expert in your field.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      features: [
        "Brand identity development",
        "Message clarity & storytelling",
        "Niche domination strategy",
        "Thought leadership positioning"
      ],
      icon: <Target size={32} />
    },
    {
      title: "Media Relations",
      desc: "We get you seen, heard, and recognized on the right platforms.",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
      features: [
        "Press features & publications",
        "Podcast placements",
        "Interviews & media appearances",
        "Strategic partnerships"
      ],
      icon: <Globe size={32} />
    },
    {
      title: "Crisis Management",
      desc: "Control the narrative before it controls you.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800",
      features: [
        "Reputation protection strategies",
        "Public response structuring",
        "Brand damage control",
        "Online perception management"
      ],
      icon: <Shield size={32} />
    },
    {
      title: "Speaking Engagements",
      desc: "We position you on stages that matter.",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800",
      features: [
        "Conference & event bookings",
        "Speaking profile optimization",
        "Pitching to event organizers",
        "Authority-building stage strategy"
      ],
      icon: <Mic size={32} />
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
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Personal Branding & PR</h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase">
              Become the Name <br />
              Everyone Mentions <br />
              <span className="text-brand-yellow">In Your Industry.</span>
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <p className="text-xl md:text-2xl text-white/60 leading-tight font-light">
                You don’t just need visibility — you need positioning. We help you control your narrative and strategically place you where influence lives.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/book" className="btn-primary">Book Strategy Session</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-24 max-w-3xl">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Expertise</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-none mb-10 uppercase tracking-tighter">
              What We Do.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="bg-brand-black p-12 md:p-16 hover:bg-brand-gray transition-colors group">
                <div className="text-brand-yellow mb-8 group-hover:scale-110 transition-transform duration-500 inline-block">
                  {pillar.icon}
                </div>
                
                <div className="aspect-video mb-12 overflow-hidden border border-white/10">
                  <img 
                    src={pillar.image} 
                    alt={pillar.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <h4 className="text-3xl font-display font-bold mb-6 uppercase tracking-tighter">{pillar.title}</h4>
                <p className="text-white/50 leading-relaxed mb-10 text-lg font-light">{pillar.desc}</p>
                <ul className="space-y-4">
                  {pillar.features.map((feature) => (
                    <li key={feature} className="flex items-center space-x-4 text-sm font-bold uppercase tracking-widest text-white/70">
                      <CheckCircle2 size={16} className="text-brand-yellow" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="bg-brand-gray/30 section-padding border-y border-white/10">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Target Audience</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none mb-10 uppercase tracking-tighter">
                Who This <br />Is For.
              </h3>
              <p className="text-xl text-white/50 leading-relaxed font-light">
                If you want to be respected, recognized, and requested, this is for you.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Founders & Entrepreneurs",
                "Pastors & Ministry Leaders",
                "Coaches & Consultants",
                "Creatives & Industry Experts"
              ].map((item) => (
                <div key={item} className="bg-brand-black border border-white/10 p-8 flex items-center space-x-4">
                  <Users className="text-brand-yellow" size={24} />
                  <span className="font-display font-bold uppercase tracking-tighter">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-square bg-brand-gray border border-white/10 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000" 
                  alt="Strategy session" 
                  className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-12">
              <div className="space-y-6">
                <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm">Our Edge</h2>
                <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter">
                  We Engineer <br />Perception.
                </h3>
              </div>
              <p className="text-xl text-white/50 leading-relaxed font-light">
                We don’t just “promote” you — we combine strategic storytelling, media intelligence, and digital positioning to make you undeniably visible and valuable.
              </p>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { title: "Strategic Storytelling", icon: <Zap size={20} /> },
                  { title: "Media Intelligence", icon: <Globe size={20} /> },
                  { title: "Digital Positioning", icon: <Target size={20} /> }
                ].map((item) => (
                  <div key={item.title} className="flex items-center space-x-6 border-l-2 border-brand-yellow/30 pl-8 py-2">
                    <div className="text-brand-yellow">{item.icon}</div>
                    <span className="text-2xl font-display font-bold uppercase tracking-tighter">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PR Pricing Packages */}
      <section className="bg-brand-gray/30 section-padding border-y border-white/10">
        <div className="container-custom">
          <div className="text-center mb-24">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Investment</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter">
              Authority Tiers.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Essential Authority",
                price: "$2,500",
                period: "/month",
                desc: "Foundation for experts who need consistent media presence.",
                features: ["Message clarity session", "1 guaranteed publication monthly", "Podcast pitching suite", "Social media audit"]
              },
              {
                name: "Media Dominance",
                price: "$5,000",
                period: "/month",
                desc: "Aggressive positioning for leaders who want industry dominance.",
                features: ["Bi-weekly strategy calls", "3 guaranteed publications monthly", "High-tier podcast placements", "Crisis guard system", "Narrative control engine"],
                featured: true
              },
              {
                name: "Total Monopoly",
                price: "$10,000",
                period: "/month",
                desc: "The ultimate advisory for organizations and global figures.",
                features: ["Direct access to Harry Krown", "Full-scale media tour management", "TV & Stage booking", "International PR strategy", "Reputation insurance"]
              }
            ].map((pkg) => (
              <div 
                key={pkg.name} 
                className={`p-12 border flex flex-col transition-all duration-500 ${
                  pkg.featured 
                    ? "bg-brand-yellow text-brand-black border-brand-yellow scale-105 z-10 shadow-2xl shadow-brand-yellow/20" 
                    : "bg-brand-black border-white/10 text-brand-white"
                }`}
              >
                <h4 className="text-xs font-black uppercase tracking-widest mb-4 opacity-60">{pkg.name}</h4>
                <div className="mb-10">
                  <span className="text-5xl font-display font-black tracking-tighter">{pkg.price}</span>
                  <span className="text-sm font-bold uppercase opacity-40">{pkg.period}</span>
                </div>
                <p className="text-sm mb-12 font-medium leading-relaxed opacity-80">{pkg.desc}</p>
                <ul className="space-y-6 mb-12 flex-grow">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-start space-x-3 text-xs font-bold uppercase tracking-tight">
                      <CheckCircle2 size={16} className="shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/book" className={`w-full py-6 font-display font-black uppercase tracking-tighter text-center transition-all ${pkg.featured ? "bg-brand-black text-white hover:bg-brand-gray" : "bg-brand-yellow text-brand-black hover:bg-white"}`}>
                  Apply For Tier
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-yellow text-brand-black section-padding">
        <div className="container-custom text-center">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-6xl md:text-8xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase">
              Ready to Become <br />The Authority <br />In Your Space?
            </h2>
            <p className="text-2xl font-display font-bold mb-12 uppercase tracking-tighter">
              Let’s position you for influence, impact, and income.
            </p>
            <Link to="/book" className="inline-block bg-brand-black text-brand-white text-2xl font-display font-black px-16 py-8 hover:bg-brand-gray transition-all uppercase tracking-tighter">
              Book Strategy Session
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
