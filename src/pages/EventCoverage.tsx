import { motion } from "motion/react";
import { CheckCircle2, ArrowRight, Video, Camera, Edit, Monitor, Layout, Globe, MessageSquare, Zap, Users, GraduationCap, Clock, Award, ShieldAlert, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    title: "Cinematic Event capture",
    desc: "Multi-angle physical production captured with cinema-grade sensors, premium lighting control, and balanced audio systems.",
    icon: <Camera className="text-brand-yellow" size={24} />
  },
  {
    title: "Expert sermon & keynote editing",
    desc: "We don't just dump raw clips. We restructure your sermons or keynotes to make sure your points hit with maximum impact.",
    icon: <Edit className="text-brand-yellow" size={24} />
  },
  {
    title: "conferences & life moments",
    desc: "Whether it's a massive thousand-seat conference room or a priceless private experience, we capture the core emotion of the event.",
    icon: <Sparkles className="text-brand-yellow" size={24} />
  },
  {
    title: "Viral ecosystem pipeline",
    desc: "We extract highly valuable 60-second micro-clips formatted for social systems to ensure your authority continues to trend.",
    icon: <Zap className="text-brand-yellow" size={24} />
  }
];

const packages = [
  {
    name: "Standard Event Coverage",
    price: "$1,950",
    duration: "Per Event",
    features: [
      "2-Camera High Definition setup",
      "Full audio capture & leveling",
      "Event highlight reel (2-3 mins)",
      "High-resolution physical asset photos",
      "Full digital delivery in 72 hours"
    ],
    popular: false
  },
  {
    name: "Conference & Sermon Master Edition",
    price: "$3,450",
    duration: "Full Coverage + Edits",
    features: [
      "3-Camera Cinema-Grade Event capture",
      "Complete sermon post-editing & fine-tuning",
      "2 polished sermon extracts (15 mins each)",
      "5 premium social media short-cuts",
      "Stage lighting & backdrop consultation"
    ],
    popular: true
  },
  {
    name: "The Global Authority Tier",
    price: "$5,800",
    duration: "Ultimate Multi-Day Capture",
    features: [
      "End-to-end multi-day event coverage",
      "Advanced multi-camera streaming options",
      "All event sermons analyzed & dynamically edited",
      "15 custom social clip exports with custom captions",
      "Priority post-production expedited 48hr delivery"
    ],
    popular: false
  }
];

const solvedProblems = [
  {
    problem: "Poor Production Quality Dilutes Your Message",
    solution: "We introduce master-level lighting, spatial acoustics, and high-contrast multi-camera setups that command respect before you say a single word.",
    icon: <ShieldAlert className="text-brand-saffron" size={20} />
  },
  {
    problem: "Raw Footages Sitting in Hard Drives Completely Wasted",
    solution: "Our post-production pipeline takes your raw conference records or sermons, edits them surgically, and delivers polish-ready, shareable segments.",
    icon: <Video className="text-brand-saffron" size={20} />
  },
  {
    problem: "Zero Impact Retention Past the Event Date",
    solution: "We clip, subtitle, and repurpose your physical events into continuous, high-retention digital assets that sustain your community outreach and brand.",
    icon: <Users className="text-brand-saffron" size={20} />
  }
];

export default function EventCoverage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black min-h-screen pt-24"
    >
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=2000" 
            alt="Event coverage" 
            className="w-full h-full object-cover opacity-25 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/90 to-black/40" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="max-w-4xl text-left"
          >
            <div className="flex items-center space-x-2 text-brand-yellow mb-6">
              <Award size={20} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] font-mono">
                LAB OF AUTHORITY PREMIUM SERVICES
              </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-display font-black text-white leading-[0.9] tracking-tighter uppercase mb-8">
              EVENT COVERAGE & <br />
              <span className="text-brand-yellow">SERMON EDITING.</span>
            </h1>
            
            <p className="text-xl text-white/70 mb-12 max-w-2xl font-light leading-relaxed">
              Book our modern production services to capture high-level conferences, key life moments, and corporate stages. We don't just film — we edit your sermons and keynotes post-event into polished masterpieces that build lasting digital dominance.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="#packages" className="px-10 py-5 bg-brand-yellow text-brand-black font-black uppercase tracking-widest text-xs hover:bg-white transition-all flex items-center justify-center space-x-3">
                <span>Explore Packages</span>
                <ArrowRight size={18} />
              </a>
              <Link to="/book" className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all flex items-center justify-center space-x-3">
                <MessageSquare size={18} />
                <span>Book Event Coverage</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Problem We Solve Section */}
      <section className="py-32 bg-white/[0.02] border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 max-w-2xl mx-auto">
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-saffron font-mono block mb-4">THE STRATEGIC REALITY</span>
            <h2 className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-tighter leading-none mb-6">
              THE PROBLEMS <br />WE <span className="text-brand-yellow">SOLVE.</span>
            </h2>
            <p className="text-white/40 text-sm">
              We help speakers, pastors, authors, and organizations overcome the critical friction that stops their physical live events from converting into long-term authority.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {solvedProblems.map((item, index) => (
              <div key={index} className="border border-white/5 bg-brand-black p-10 flex flex-col justify-between text-left">
                <div>
                  <div className="mb-8 p-4 bg-white/5 w-fit rounded-lg">
                    {item.icon}
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-white/50 mb-3 font-mono">PROBLEM {index + 1}</h3>
                  <h4 className="text-2xl font-display font-black text-white uppercase leading-tight mb-6">{item.problem}</h4>
                  <p className="text-white/40 text-sm leading-relaxed mb-6 font-light">{item.solution}</p>
                </div>
                <div className="pt-6 border-t border-white/5 text-[10px] font-black uppercase tracking-widest text-brand-yellow flex items-center space-x-2">
                  <CheckCircle2 size={12} />
                  <span>Surgically Fixed By LAB OF AUTHORITY</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Overview */}
      <section className="py-32 border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-yellow block mb-4">PRODUCTION EXCELLENCE</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tighter">OUR COVERAGE BLUEPRINT</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group text-left"
              >
                <div className="mb-6 p-4 bg-white/5 w-fit rounded-xl group-hover:bg-brand-yellow/10 transition-colors">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-display font-black text-white uppercase mb-4 tracking-tight">{benefit.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-32 bg-black/40">
        <div className="container mx-auto px-6 text-center mb-20">
          <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow block mb-4">INVESTMENT SYNOPSIS</span>
          <h2 className="text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tighter mb-6">
            COVERAGE <span className="text-brand-yellow">TIERS</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">Choose the operational tier to immortalize your event in ultra-premium digital format.</p>
        </div>

        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col p-10 border ${pkg.popular ? 'border-brand-yellow bg-brand-yellow/[0.03]' : 'border-white/5 bg-white/[0.01]'} relative text-left`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-yellow text-brand-black px-4 py-1 text-[8px] font-black uppercase tracking-widest">
                    RECOMMENDED PROTOCOL
                  </div>
                )}
                
                <h3 className="text-xl font-display font-black text-white uppercase mb-2">{pkg.name}</h3>
                <div className="flex items-baseline space-x-2 mb-6">
                  <span className="text-4xl font-display font-black text-brand-yellow tracking-tighter">{pkg.price}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-white/40 mb-8 bg-white/5 w-fit px-3 py-1 rounded-md font-mono">
                  <Clock size={12} className="text-brand-yellow" />
                  <span>{pkg.duration}</span>
                </div>

                <div className="flex-grow space-y-4 mb-10">
                  {pkg.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start space-x-3">
                      <CheckCircle2 size={14} className="text-brand-yellow mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-white/70 font-light">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  to="/book" 
                  className={`w-full py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] transition-all border ${pkg.popular ? 'bg-brand-yellow text-brand-black border-brand-yellow hover:bg-white hover:border-white' : 'bg-white/5 text-white border-white/10 hover:bg-white hover:text-brand-black hover:border-white'}`}
                >
                  Book This Coverage
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Image Grid */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-saffron block mb-4">IMPACTFUL DELIVERY</span>
              <h2 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tighter mb-8 leading-tight">
                OUR EVENT POST <br />
                <span className="text-brand-yellow">SKELETON PIPELINE.</span>
              </h2>
              <p className="text-white/50 text-sm leading-relaxed mb-12 font-light">
                At the <strong className="font-black text-brand-yellow">LAB OF AUTHORITY</strong>, we run raw event feeds through an elite post-processing filter. Every speech tone, presentation slide, and sermon quote is reviewed, structured, and exported to build a unified system of online influence.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Sermon Restructuring & Cuts", desc: "Removing visual deadends, mastering dynamic camera switches, and placing text overlays on key quotations." },
                  { title: "Deep Accent Highlights", desc: "Creating dramatic teaser content that loops key audio snippets over highly cinematic filters." },
                  { title: "Presentation Audio Enhancement", desc: "Cleaning spatial acoustics, eliminating conference background hums, and leveling vocal ranges for podcast standards." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <span className="text-2xl font-display font-black text-brand-yellow/30">0{i+1}</span>
                    <div>
                      <h4 className="text-md font-bold text-white uppercase mb-1">{item.title}</h4>
                      <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-12">
                <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=600" className="w-full aspect-[3/4] object-cover grayscale opacity-40 rounded-lg hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover grayscale opacity-40 rounded-lg hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover grayscale opacity-40 rounded-lg hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1522158673320-441d30039e4d?auto=format&fit=crop&q=80&w=600" className="w-full aspect-[3/4] object-cover grayscale opacity-40 rounded-lg hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-white/[0.01]">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center space-x-4 mb-20 text-brand-yellow">
            <Award size={32} />
            <h2 className="text-3xl font-display font-black text-white uppercase tracking-widest text-center">AUTHORATIVE SUCCESS STORIES</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {[
              {
                quote: "The team covered our 3-day regional summit flawlessly. But the real magic was after the event — our entire series of sermons was edited into highly shareable, ultra-engaging Masterclips. The reach surpassed everything we had ever done.",
                author: "Dr. Jonathan Vance",
                title: "Dominion Global Congress"
              },
              {
                quote: "We hired the LAB OF AUTHORITY to cover our private branding conference. Not only did they deliver elite videography, but their post-event sermon and keynote polishing converted our regular event into a best-selling digital masterclass.",
                author: "Eleanor Crest",
                title: "Visionary Author Guild"
              }
            ].map((item, i) => (
              <div key={i} className="p-12 border border-white/5 bg-brand-black text-left relative">
                <p className="text-white/60 italic leading-relaxed relative z-10 font-light mb-8">"{item.quote}"</p>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-white mb-1">{item.author}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">{item.title}</p>
                </div>
                <div className="absolute top-0 right-0 p-6 text-brand-yellow/10 font-serif text-6xl">“</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 border-t border-brand-yellow/20 bg-brand-yellow/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tighter mb-12">
            IMMORTALIZE YOUR <span className="text-brand-yellow">EVENT.</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-8">
             <Link to="/book" className="px-12 py-6 bg-brand-yellow text-brand-black font-black uppercase tracking-widest text-sm hover:bg-white transition-all">
                <span>Initiate Digital Event Coverage</span>
             </Link>
             <Link to="/services" className="text-white/40 hover:text-white uppercase font-black text-[10px] tracking-widest transition-colors">
                Explore Other Services
             </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
