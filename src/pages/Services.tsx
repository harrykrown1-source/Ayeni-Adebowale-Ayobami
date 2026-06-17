import { motion } from "motion/react";
import { CheckCircle2, ArrowRight, Target, TrendingUp, Video, Zap, Users, ShieldCheck, Globe, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { QuoteSection } from "../components/QuoteSection";

import { Newsletter } from "../components/Newsletter";

const services = [
  {
    title: "Personal Branding & PR",
    description: "We position you as the go-to authority in your industry through strategic media placement and narrative control.",
    features: ["Authority Positioning", "Media Relations", "Crisis Management", "Speaking Engagements"],
    tiers: [
      { name: "Starter", price: "$2,500", desc: "Local reach & basic PR" },
      { name: "Global", price: "$7,500", desc: "International dominance" }
    ],
    icon: <Target className="text-brand-yellow" size={32} />,
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800",
    link: "/services/pr"
  },
  {
    title: "Social Media Systems",
    description: "Data-driven strategies to build a loyal following and convert attention into revenue. Full management solutions.",
    features: ["Content Ecosystems", "Viral Mechanics", "Community Building", "Performance Analytics"],
    tiers: [
      { name: "Growth", price: "$300/mo", desc: "For creators & startups" },
      { name: "Enterprise", price: "$1,200/mo", desc: "Full team management" }
    ],
    icon: <TrendingUp className="text-brand-yellow" size={32} />,
    image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=800",
    link: "/services/social-media"
  },
  {
    title: "Elite Video Production",
    description: "Cinematic, high-retention content designed for the modern attention economy. From short-form to high-end documentaries.",
    features: ["Podcast Production", "Viral Short-Form", "Documentary Style", "YouTube Strategy"],
    tiers: [
      { name: "Creator", price: "$750/mo", desc: "4 High-impact shorts" },
      { name: "Studio", price: "$2,500/mo", desc: "Full docu-series production" }
    ],
    icon: <Video className="text-brand-yellow" size={32} />,
    image: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&q=80&w=800",
    link: "/services/video"
  },
  {
    title: "Brand Architecture",
    description: "Visual identity and strategic positioning that commands premium prices. We build brands people remember.",
    features: ["Logo & Style Guides", "Brand Messaging", "Graphic Design Suite", "Conversion Design"],
    tiers: [
      { name: "Identity", price: "$1,500", desc: "Visual core assets" },
      { name: "Ecosystem", price: "$4,000", desc: "End-to-end brand world" }
    ],
    icon: <Zap className="text-brand-yellow" size={32} />,
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800",
    link: "/services/branding"
  },
  {
    title: "Event Coverage: Conferences & Life Moments",
    description: "Book our premium services to cover your events, high-profile conferences, and key life moments. We also provide professional sermon editing, keynote fine-tuning, and narrative restructuring post-event.",
    features: ["Event Cinema & Photography", "Sermon & Keynote Editing", "Strategic Highlight Reels", "Live Broadcast Capture"],
    tiers: [
      { name: "Single Sermon / Keynote Edit", price: "$450", desc: "Professional polish & social cuts" },
      { name: "Full Event Capture", price: "$2,950", desc: "Production crew + comprehensive post-edits" }
    ],
    icon: <Globe className="text-brand-yellow" size={32} />,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
    link: "/services/event-coverage"
  },
  {
    title: "Promotion & Ads",
    description: "Accelerate your growth through strategic paid media. We turn ad spend into high-quality leads and influence.",
    features: ["Meta & YT Ads", "Influencer PR", "Funnel Optimization", "Retargeting Systems"],
    tiers: [
      { name: "Nano", price: "$40/mo", desc: "Community visibility" },
      { name: "Macro", price: "$300/mo", desc: "Global reach campaigns" }
    ],
    icon: <TrendingUp className="text-brand-yellow" size={32} />,
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
    link: "/promotions"
  }
];

export default function ServicesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white"
    >
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 border-b border-white/10">
        <div className="container-custom">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.8] mb-8 tracking-tighter uppercase text-left">
              Strategic <br />
              <span className="text-brand-yellow">Solutions.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-tight font-light mb-8 text-left">
              We don't just provide services. We build systems of influence. Our approach is rooted in strategy, data, and creative excellence.
            </p>
          </div>
        </div>
      </section>

      <QuoteSection variant="dark" />

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {services.map((service) => (
              <div key={service.title} className="bg-brand-black group hover:bg-brand-gray transition-colors p-16 flex flex-col">
                <div className="mb-12 flex items-center justify-between">
                  <div className="p-4 bg-brand-gray/50 border border-white/10 group-hover:border-brand-yellow transition-colors">
                    {service.icon}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/20">Service // 0{services.indexOf(service) + 1}</span>
                </div>
                
                <div className="aspect-video mb-12 overflow-hidden border border-white/10">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <h3 className="text-4xl font-display font-black mb-6 group-hover:text-brand-yellow transition-colors leading-none uppercase tracking-tighter">
                  {service.title}
                </h3>
                
                <p className="text-lg text-white/50 leading-relaxed mb-12 font-light">
                  {service.description}
                </p>
                
                <div className="space-y-4 mb-16 flex-grow">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-4 text-sm font-bold uppercase tracking-widest">
                      <CheckCircle2 size={16} className="text-brand-yellow" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing Tiers */}
                <div className="grid grid-cols-2 gap-4 mb-12">
                  {service.tiers.map((tier) => (
                    <div key={tier.name} className="p-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                      <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">{tier.name}</div>
                      <div className="text-xl font-display font-bold text-white mb-2">{tier.price}</div>
                      <div className="text-[9px] font-bold uppercase tracking-widest text-white/30 leading-tight">{tier.desc}</div>
                    </div>
                  ))}
                </div>
                
                <div className="pt-12 border-t border-white/10 flex items-center justify-between">
                  <Link to="/book" className="flex items-center space-x-3 text-xs font-black uppercase tracking-widest hover:text-brand-yellow transition-colors group/link">
                    <span className="border-b border-brand-yellow pb-1 px-1">Book Consultation</span>
                    <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-2" />
                  </Link>
                  <Link to={service.link || "/book"} className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                    {service.link ? "Technical Specs" : "Custom Quote"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-brand-gray/50 section-padding">
        <div className="container-custom">
          <div className="mb-24">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Our Process</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-none">How We Work.</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "01", title: "Strategy", desc: "We dive deep into your brand, audience, and goals to build a solid foundation." },
              { step: "02", title: "Execution", desc: "Our team of experts brings the strategy to life with precision and creativity." },
              { step: "03", title: "Optimization", desc: "We analyze the results and refine the system for maximum impact and growth." }
            ].map((item) => (
              <div key={item.step} className="space-y-6">
                <span className="text-6xl font-display font-black text-white/10">{item.step}</span>
                <h4 className="text-2xl font-display font-bold uppercase tracking-tighter">{item.title}</h4>
                <p className="text-white/50 leading-relaxed">{item.desc}</p>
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
              Ready to <br />Build Your <br />Influence?
            </h2>
            <Link to="/book" className="inline-block bg-brand-black text-brand-white text-2xl font-display font-black px-16 py-8 hover:bg-brand-gray transition-all uppercase tracking-tighter">
              Book a Strategy Call
            </Link>
          </div>
        </div>
      </section>
      
      <Newsletter />
    </motion.div>
  );
}
