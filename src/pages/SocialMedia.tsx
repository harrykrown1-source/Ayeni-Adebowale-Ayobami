import { motion } from "motion/react";
import { CheckCircle2, ArrowRight, Zap, BarChart3, Users, PlayCircle, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

export default function SocialMediaPage() {
  const pillars = [
    {
      title: "Content Ecosystems",
      desc: "We don’t just create content — we build a system that works for you daily.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      features: [
        "Content pillars & strategy",
        "Short-form + long-form integration",
        "Platform-specific optimization",
        "Content repurposing system"
      ],
      icon: <Zap size={32} />
    },
    {
      title: "Viral Mechanics",
      desc: "We engineer content designed to spread.",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=800",
      features: [
        "Hook writing frameworks",
        "Trend integration strategies",
        "Scroll-stopping formats",
        "High-retention video structures"
      ],
      icon: <PlayCircle size={32} />
    },
    {
      title: "Community Building",
      desc: "We turn followers into a movement.",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800",
      features: [
        "Engagement strategies",
        "DM & comment conversion systems",
        "Audience nurturing frameworks",
        "Loyalty & tribe building"
      ],
      icon: <Users size={32} />
    },
    {
      title: "Performance Analytics",
      desc: "What gets measured gets scaled.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      features: [
        "Weekly & monthly reports",
        "Growth tracking dashboards",
        "Content performance breakdown",
        "Strategy optimization based on data"
      ],
      icon: <BarChart3 size={32} />
    }
  ];

  const packages = [
    {
      name: "Starter Pack",
      price: "$150",
      period: "/month",
      desc: "Perfect for beginners who want to build consistency and visibility.",
      features: [
        "12–15 posts monthly",
        "Content calendar",
        "Basic content strategy",
        "2–3 reels weekly",
        "Caption writing",
        "Monthly performance report"
      ],
      bestFor: "Individuals & small brands starting out"
    },
    {
      name: "Basic Pack",
      price: "$300",
      period: "/month",
      desc: "For brands ready to grow faster and look more professional.",
      features: [
        "20–25 posts monthly",
        "Advanced content strategy",
        "4–5 reels weekly",
        "Carousel & graphic designs",
        "Hashtag & SEO optimization",
        "Community engagement (limited)",
        "Bi-weekly performance reports"
      ],
      bestFor: "Growing brands & creators",
      featured: true
    },
    {
      name: "Premium Pack",
      price: "$500",
      period: "/month",
      desc: "For serious growth, authority, and lead generation.",
      features: [
        "30+ posts monthly",
        "Full content ecosystem build",
        "Daily reels strategy",
        "Advanced video editing",
        "Community management (DMs & comments)",
        "Lead generation strategy",
        "Weekly analytics & optimization"
      ],
      bestFor: "Experts, ministries, and business owners"
    },
    {
      name: "Elite Pack",
      price: "$1,200",
      period: "/month",
      desc: "For industry leaders who want dominance and scale.",
      features: [
        "Everything in Premium",
        "Personal brand positioning",
        "Paid ads strategy & management",
        "Viral campaign execution",
        "Sales funnel integration",
        "Dedicated growth manager",
        "Daily performance tracking"
      ],
      bestFor: "High-level brands, public figures & organizations"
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
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Social Media Growth Systems</h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase">
              Turn Attention <br />
              Into Influence. <br />
              <span className="text-brand-yellow">Into Income.</span>
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <p className="text-xl md:text-2xl text-white/60 leading-tight font-light">
                Posting randomly doesn’t grow brands — systems do. We build data-driven social media systems that attract, engage, and convert.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/book" className="btn-primary">Book Free Call</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-24 max-w-3xl">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Our Systems</h2>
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

      {/* Packages */}
      <section className="bg-brand-gray/30 section-padding border-y border-white/10">
        <div className="container-custom">
          <div className="text-center mb-24">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Investment</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter">
              Our Packages.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <div 
                key={pkg.name} 
                className={`p-10 border flex flex-col transition-all duration-500 ${
                  pkg.featured 
                    ? "bg-brand-yellow text-brand-black border-brand-yellow scale-105 z-10 shadow-2xl shadow-brand-yellow/20" 
                    : "bg-brand-black border-white/10 text-brand-white hover:border-brand-yellow/50"
                }`}
              >
                <h4 className={`text-xs font-bold uppercase tracking-widest mb-4 ${pkg.featured ? "text-brand-black/60" : "text-brand-yellow"}`}>
                  {pkg.name}
                </h4>
                <div className="mb-6">
                  <span className="text-4xl font-display font-black tracking-tighter">{pkg.price}</span>
                  <span className={`text-sm font-bold uppercase ${pkg.featured ? "text-brand-black/60" : "text-white/40"}`}>{pkg.period}</span>
                </div>
                <p className={`text-sm mb-8 font-medium leading-relaxed ${pkg.featured ? "text-brand-black/80" : "text-white/50"}`}>
                  {pkg.desc}
                </p>
                
                <ul className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-3 text-xs font-bold uppercase tracking-tight">
                      <CheckCircle2 size={14} className={pkg.featured ? "text-brand-black" : "text-brand-yellow"} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-8 border-t border-current/10">
                  <p className={`text-[10px] font-black uppercase tracking-widest mb-6 ${pkg.featured ? "text-brand-black/60" : "text-white/40"}`}>
                    Best for: {pkg.bestFor}
                  </p>
                  <Link 
                    to="/book" 
                    className={`w-full py-4 font-display font-black uppercase tracking-tighter text-center transition-all ${
                      pkg.featured 
                        ? "bg-brand-black text-brand-white hover:bg-brand-gray" 
                        : "bg-brand-yellow text-brand-black hover:bg-brand-white"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Works */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">The Methodology</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none mb-10 uppercase tracking-tighter">
                Why This <br />Works.
              </h3>
              <p className="text-xl text-white/50 leading-relaxed font-light mb-12">
                Because we don’t guess — we use systems, psychology, and data to engineer your growth.
              </p>
              <div className="space-y-8">
                {[
                  "Predictable growth",
                  "Consistent engagement",
                  "Monetizable audience"
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-6 border-l-2 border-brand-yellow/30 pl-8 py-2">
                    <span className="text-3xl font-display font-bold uppercase tracking-tighter">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-gray border border-white/10 p-12 md:p-16">
              <MessageSquare className="text-brand-yellow mb-8" size={48} />
              <h4 className="text-3xl font-display font-bold mb-6 uppercase tracking-tighter">Stop Posting Without Results.</h4>
              <p className="text-lg text-white/50 leading-relaxed mb-10 font-light">
                Your page should be working for you — not stressing you. Let’s help you turn your content into growth, influence, and income.
              </p>
              <Link to="/book" className="btn-primary w-full text-center">
                Book Your Free Call Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
