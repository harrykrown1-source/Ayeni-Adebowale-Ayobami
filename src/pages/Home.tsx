import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Star, Quote, Play, Users, Zap, Globe, ShieldCheck, Target, TrendingUp, Briefcase, Award, BookOpen, Sparkles, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Newsletter } from "../components/Newsletter";
import { ScrollingTicker } from "../components/ScrollingTicker";
import { QuoteSection } from "../components/QuoteSection";
import { AdviceSection } from "../components/AdviceSection";
import { PromotionPopup } from "../components/PromotionPopup";

const helpPaths = [
  {
    id: "business",
    icon: <Briefcase size={20} />,
    tabLabel: "Grow My Business",
    title: "Double Your Rates & Systemize Operations",
    subtitle: "For creative directors, solo consultants, and agency founders who want to stop trading hours for dollars.",
    wisdom: "An hour is a unit of production, not a measure of value. The moment you price your presence based on a clock, you commoditize your genius. Elite partners buy the clarity of your foresight, not the duration of your output.",
    wisdomAuthor: "Harry Krown",
    wisdomAuthorTitle: "Founder, HarryKrown Media",
    problems: [
      "Stuck at a low five-figure monthly cap",
      "Competing on hourly rates against low-cost platforms",
      "Overwhelmed by scope creep and toxic client relationships"
    ],
    solutions: [
      { name: "Brand Systems Premium consultation", link: "/services/branding", prefix: "Service" },
      { name: "The Lab Academy Business Cohort", link: "/academy", prefix: "Academy" },
      { name: "Central Marketplace Business Toolkits", link: "/marketplace", prefix: "Assets" }
    ],
    btnText: "Join Business Incubator",
    btnLink: "/academy"
  },
  {
    id: "brand",
    icon: <Sparkles size={20} />,
    tabLabel: "Build My Brand",
    title: "Rise Above the Noise & Gain Global Authority",
    subtitle: "For high-profile founders, visionary speakers, and global brand leaders looking to scale influence.",
    wisdom: "Reputation is passive; authority is engineered. If you do not actively program the digital avatar of your expertise, the noise of the market will dilute your voice. Build a sovereign brand that commands attention when you are silent.",
    wisdomAuthor: "Harry Krown",
    wisdomAuthorTitle: "Director, LAB OF AUTHORITY",
    problems: [
      "Unheard despite having market-defining knowledge",
      "Lacking premium media assets (event film, keynotes, books)",
      "Zero systematic organic content engine running of you"
    ],
    solutions: [
      { name: "Command Center PR Services", link: "/services/pr", prefix: "Service" },
      { name: "Cinematic Video Assets and Social Systems", link: "/services/social-media", prefix: "Service" },
      { name: "Central Marketplace Brand Toolkits", link: "/marketplace", prefix: "Assets" }
    ],
    btnText: "Book Your Brand Audit",
    btnLink: "/book"
  },
  {
    id: "craft",
    icon: <BookOpen size={20} />,
    tabLabel: "Master Creative Craft",
    title: "Acquire Master-Level Layout, Typography & Copy",
    subtitle: "For video editors, visual designers, brand architects, and copywriters striving for clinical execution.",
    wisdom: "Design is not an emotional experiment; it is the physical architecture of attention. When visual hierarchy is governed by strict mathematical rhythm, subjective arguments disappear. Structure is how you speak before the client reads a word.",
    wisdomAuthor: "Harry Krown",
    wisdomAuthorTitle: "Chief Strategist, LAB OF AUTHORITY",
    problems: [
      "Feeling insecure about your layout hierarchy",
      "Using standard template-driven designs instead of proprietary rules",
      "Failure to explain your creative choices to corporate decision-makers"
    ],
    solutions: [
      { name: "Event Coverage & Post-Editing Mastery Protocol", link: "/services/event-coverage", prefix: "Services" },
      { name: "The Classroom Curriculum Portfolio Audits", link: "/academy", prefix: "Academy" },
      { name: "Highly Optimized Editor Templates", link: "/marketplace", prefix: "Assets" }
    ],
    btnText: "Enter the Classroom",
    btnLink: "/academy"
  },
  {
    id: "skills",
    icon: <Award size={20} />,
    tabLabel: "Sell & Negotiate",
    title: "Overcome Objections & Write Propulsive Proposals",
    subtitle: "For sales leads and consultants weary of traditional pitching and low-conversion proposals.",
    wisdom: "Pitching is standard begging; diagnostic consultation is authority. The expert who masterfully listens and probes owns the frame. When you shift from presenting options to pinpointing the underlying friction, the premium price is assumed.",
    wisdomAuthor: "Harry Krown",
    wisdomAuthorTitle: "Director of Influence Engineering",
    problems: [
      "Losing deals immediately when revealing your prices",
      "Providing detailed strategies in standard pitches for free",
      "Being treated as an order taker rather than a strategic partner"
    ],
    solutions: [
      { name: "The Pitch Kit and Objection Playbooks", link: "/marketplace", prefix: "Assets" },
      { name: "1-on-1 Private Strategic Coaching Workshops", link: "/book", prefix: "Coaching" },
      { name: "Strategic PR Booking and Presentation Delivery", link: "/services/pr", prefix: "Service" }
    ],
    btnText: "Book Strategic Pitch Call",
    btnLink: "/book"
  }
];

export default function Home() {
  const [activePathId, setActivePathId] = useState("business");
  const activePath = helpPaths.find(p => p.id === activePathId) || helpPaths[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white"
    >
      {/* Free Audit Banner */}
      <section className="bg-brand-yellow py-3 border-b border-brand-black relative z-20">
        <div className="container-custom">
          <Link to="/book" className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 group text-center">
            <span className="text-brand-black font-display font-black text-lg md:text-xl uppercase tracking-tighter">
              Free: Harry krown's 15-Minute Shadow Audit for Your Personal Brand →
            </span>
            <span className="bg-brand-black text-brand-yellow px-6 py-2 font-display font-black text-sm uppercase tracking-tighter group-hover:bg-white group-hover:text-brand-black transition-colors">
              GET THE AUDIT!
            </span>
          </Link>
        </div>
      </section>

      {/* Hero Section - The Lab Command Center */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-brand-black">
        {/* Immersive Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
           <div className="absolute top-0 right-0 w-full h-full opacity-10 blur-[120px] bg-brand-yellow/30 -translate-y-1/2 translate-x-1/2 rounded-full" />
           <div className="absolute bottom-0 left-0 w-full h-full opacity-5 blur-[80px] bg-white/20 translate-y-1/2 -translate-x-1/2 rounded-full" />
           {/* Texture overlay */}
           <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 20px)' }} />
        </div>

        <div className="container-custom relative z-10 w-full">
           <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-12"
           >
              <div className="flex flex-wrap items-center gap-4 border-l-4 border-brand-yellow pl-8 mb-4">
                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-yellow">
                   LTD EDITION PARTNERSHIP
                 </span>
                 <span className="text-white/20 text-xs font-light">|</span>
                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">
                   THE ACADEMY & PRIVATE CONSULTANCY
                 </span>
              </div>

              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.8] tracking-tighter uppercase mb-6">
                The Lab<br />
                <span className="text-brand-yellow">Authority</span>
                <span className="text-white/10">.</span>
              </h1>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                 <div className="lg:col-span-8 flex flex-col space-y-8">
                    <p className="text-xl md:text-3xl text-white font-light leading-tight tracking-tight max-w-3xl uppercase">
                      Engineering the next 20 years of global influence. We don't manage space. <span className="text-brand-yellow">We command it.</span>
                    </p>
                    <div className="flex flex-col md:flex-row gap-8">
                       <Link to="/book" className="bg-brand-yellow text-brand-black text-2xl font-display font-black px-16 py-8 hover:bg-white transition-all uppercase tracking-tighter">
                          Acquire Authority
                       </Link>
                       <Link to="/academy" className="border border-white/20 text-white text-2xl font-display font-black px-16 py-8 hover:bg-white hover:text-brand-black transition-all uppercase tracking-tighter">
                          Enter Academy
                       </Link>
                    </div>
                 </div>
                 
                 <div className="lg:col-span-4 self-end">
                    <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-12 text-left space-y-8">
                       <p className="text-[10px] font-black tracking-widest text-white/40 uppercase">ESTABLISHED 2020 // GLOBAL EXECUTION</p>
                       <div className="space-y-4">
                          <h4 className="text-4xl font-display font-black uppercase leading-none">Authority <br />Supremacy.</h4>
                          <div className="h-1 w-20 bg-brand-yellow" />
                       </div>
                       <p className="text-xs text-white/40 leading-relaxed font-bold uppercase tracking-widest">
                          98% of leaders fail to cross the digital divide. We provide the extraction protocols to make you the only choice in your sector.
                       </p>
                    </div>
                 </div>
              </div>
           </motion.div>
        </div>
      </section>

      {/* The Problem We Solve Section */}
      <section className="py-32 bg-[#0a0a0a] border-b border-white/5 relative z-10 overflow-hidden">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-20">
            {/* Left Column: Bold Typography Display */}
            <div className="lg:col-span-5 text-left space-y-8 self-start">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-yellow font-mono px-3 py-1 bg-white/5 border border-white/10 w-fit block">
                01 // THE SYSTEMIC FRICTION
              </span>
              <h2 className="text-5xl md:text-7xl font-display font-black leading-[0.9] uppercase tracking-tighter text-white">
                THE PROBLEM <br />
                WE <span className="text-brand-yellow">SOLVE.</span>
              </h2>
              <p className="text-lg text-white/50 leading-relaxed font-light">
                Brilliant personal brands, high-stakes keynotes, and ground-breaking organizations routinely get ignored because of amateur visual presentation. At the <strong className="font-extrabold text-brand-yellow">LAB OF AUTHORITY</strong>, we rebuild your presence to make your authority immediate and unquestionable.
              </p>
              
              <div className="aspect-video relative overflow-hidden border border-white/10 mt-12 group">
                <img 
                  src="https://images.unsplash.com/photo-1574717024458-388ee71c178d?auto=format&fit=crop&q=80&w=800" 
                  alt="Surgical Video Production Setup"
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-4 left-4 text-[9px] font-black tracking-widest uppercase text-white/40">
                  ESTABLISHING PROTOCOL // HARRYKROWN MEDIA
                </span>
              </div>
            </div>

            {/* Right Column: Problem Cards */}
            <div className="lg:col-span-7 space-y-6">
              {[
                {
                  id: "01",
                  title: "Invisible Expertise",
                  desc: "You possess industry-leading knowledge, but your online materials and layout look cheap or template-driven.",
                  sol: "We engineer a custom visual identity and coordinate high-end digital PR to match the high tier of your genuine capability."
                },
                {
                  id: "02",
                  title: "Wasted Event & Conference Capture",
                  desc: "You host massive conferences or key life moments, but the footage sits unedited on hard drives with zero conversion impact.",
                  sol: "We capture events in cinema format and surgically edit your sermons, keynotes, or presentations into high-impact digital campaign materials."
                },
                {
                  id: "03",
                  title: "The Hourly Commodity Price Trap",
                  desc: "You pitch clients using standard fee metrics, trading long hours for low rates, which commoditizes your expertise.",
                  sol: "We rebuild your productized assets and positioning, engineering a sovereign by-referral-only narrative that commands top prices."
                }
              ].map((pBlock) => (
                <div key={pBlock.id} className="p-10 border border-white/5 bg-brand-black/40 hover:bg-white/[0.02] hover:border-white/10 transition-all text-left group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <div className="flex items-center space-x-4">
                      <span className="text-brand-yellow font-mono text-xs font-black px-3 py-1 bg-brand-yellow/10 rounded">
                        {pBlock.id}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight leading-none group-hover:text-brand-yellow transition-colors">
                        {pBlock.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase text-brand-saffron tracking-widest font-mono">Friction Point</span>
                  </div>
                  
                  <p className="text-white/40 text-sm leading-relaxed mb-6 font-light">
                    {pBlock.desc}
                  </p>
                  
                  <div className="pt-6 border-t border-white/5 flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-brand-yellow shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/50 block mb-1">THE PROTOCOL RESOLUTION</span>
                      <p className="text-sm text-white/80 font-light leading-relaxed">
                        {pBlock.sol}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* "How Can We Help?" - High-Fidelity The Futur Style Interactive Guide */}
      <section className="bg-brand-black border-b border-white/10 py-32 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-yellow">
              SELECT YOUR TRAJECTORY
            </span>
            <h2 className="text-5xl md:text-8xl font-display font-black leading-none uppercase tracking-tighter">
              HOW CAN WE <span className="text-brand-yellow">HELP?</span>
            </h2>
            <p className="text-lg md:text-xl text-white/50 font-light max-w-2xl mx-auto leading-relaxed">
              Skip the guesswork. Select your primary professional objective to deploy matching tools, mentorship cohorts, and strategic placements.
            </p>
          </div>

          {/* Interactive Navigation Grid / Tab Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-16">
            {helpPaths.map((path) => {
              const isActive = activePathId === path.id;
              return (
                <button
                  key={path.id}
                  onClick={() => setActivePathId(path.id)}
                  className={`flex items-center justify-center space-x-3 p-6 text-xs uppercase tracking-wider font-extrabold border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-brand-yellow text-brand-black border-brand-yellow font-black scale-[1.02] shadow-xl"
                      : "bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:bg-white/10"
                  }`}
                >
                  <span className={isActive ? "text-brand-black" : "text-brand-yellow"}>
                    {path.icon}
                  </span>
                  <span>{path.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Detail Display Container */}
          <div className="max-w-6xl mx-auto">
            <motion.div
              key={activePathId}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Left detail card */}
              <div className="lg:col-span-7 bg-white/5 border border-white/10 p-10 md:p-16 flex flex-col justify-between text-left space-y-12 backdrop-blur-md">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 text-brand-yellow text-xs font-black uppercase tracking-widest">
                    <span>Target Flow</span>
                    <span>//</span>
                    <span>0{helpPaths.findIndex(p => p.id === activePathId) + 1}</span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-display font-black uppercase text-white tracking-tighter leading-tight">
                    {activePath.title}
                  </h3>
                  <p className="text-white/60 text-lg leading-relaxed font-light">
                    {activePath.subtitle}
                  </p>
                </div>

                <div className="space-y-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
                    The Bottlenecks We Eliminate
                  </p>
                  <div className="space-y-4">
                    {activePath.problems.map((prob, idx) => (
                      <div key={idx} className="flex items-start space-x-4">
                        <CheckCircle2 className="text-brand-yellow shrink-0 mt-1" size={16} />
                        <span className="text-sm font-bold uppercase tracking-wider text-white/80">{prob}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <Link
                    to={activePath.btnLink}
                    className="inline-flex items-center space-x-4 bg-brand-yellow text-brand-black text-xs font-black uppercase tracking-widest px-10 py-5 hover:bg-white transition-colors"
                  >
                    <span>{activePath.btnText}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Right Wisdom section */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-8 text-left">
                {/* Visual quote block - The Futur Slide deck look */}
                <div className="bg-white text-brand-black p-10 md:p-14 relative flex flex-col justify-between h-full border-4 border-white shadow-2xl">
                  <div>
                    <span className="text-8xl font-display font-black text-brand-black/15 absolute top-2 right-8 select-none">“</span>
                    <p className="text-lg md:text-xl font-medium leading-relaxed font-sans mb-8 relative z-10 text-brand-black">
                      {activePath.wisdom}
                    </p>
                  </div>
                  <div className="border-t border-brand-black/10 pt-6">
                    <p className="font-display font-black uppercase tracking-widest text-sm text-brand-black">
                      {activePath.wisdomAuthor}
                    </p>
                    <p className="text-[10px] uppercase tracking-widest font-black text-brand-black/50">
                      {activePath.wisdomAuthorTitle}
                    </p>
                  </div>
                </div>

                {/* Offerings list */}
                <div className="bg-zinc-950 border border-white/10 p-8 md:p-10 space-y-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                    MATCHED PROTOCOLS & COLLATERAL
                  </p>
                  <div className="space-y-4">
                    {activePath.solutions.map((sol, idx) => (
                      <Link
                        key={idx}
                        to={sol.link}
                        className="flex items-center justify-between group p-3 bg-white/5 border border-white/5 hover:border-brand-yellow/30 hover:bg-white/10 transition-all rounded"
                      >
                        <div className="flex items-center space-x-4">
                          <span className="text-[8px] font-black uppercase tracking-widest bg-brand-yellow/10 text-brand-yellow px-2 py-1 rounded">
                            {sol.prefix}
                          </span>
                          <span className="text-xs font-black uppercase tracking-wider text-white/80 group-hover:text-white transition-colors">
                            {sol.name}
                          </span>
                        </div>
                        <ArrowRight size={14} className="text-white/20 group-hover:text-brand-yellow group-hover:translate-x-1 transition-all" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* High-Volume Marketplace Teaser */}
      <section className="bg-brand-black border-y border-white/10 py-40 overflow-hidden">
        <div className="container-custom">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center mb-32">
              <div className="text-left space-y-12">
                 <h2 className="text-brand-saffron font-display font-bold uppercase tracking-widest text-sm">Central Marketplace</h2>
                 <h3 className="text-7xl md:text-10xl font-display font-black leading-[0.8] uppercase tracking-tighter text-white">
                   The Global <br />Exchange.
                 </h3>
                 <p className="text-2xl text-white/50 leading-tight font-light max-w-xl">
                   A high-traffic marketplace for creators, ministers, and leaders. Books, sermons, podcasts, and digital nodes. Explore the shelf or acquire your own store.
                 </p>
                 <Link to="/marketplace" className="inline-block border-b-2 border-brand-yellow pb-4 text-sm font-black uppercase tracking-widest hover:text-brand-yellow transition-colors">
                    Explore Assets (Amazon-Style Reach)
                 </Link>
              </div>
              <div className="grid grid-cols-2 gap-8 rotate-3">
                 {[
                   { title: "The Shelf", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800" },
                   { title: "Audio Nodes", img: "https://images.unsplash.com/photo-1478737270239-2fccd2c7fd94?auto=format&fit=crop&q=80&w=800" }
                 ].map(item => (
                   <div key={item.title} className="aspect-[3/4] bg-brand-gray border border-white/10 shadow-3xl overflow-hidden relative group">
                      <img src={item.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                      <div className="absolute inset-0 bg-brand-black/40" />
                      <div className="absolute bottom-8 left-8">
                         <p className="text-2xl font-display font-black uppercase text-white">{item.title}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* Diverse Academy Teaser */}
      <section className="section-padding bg-white/5">
        <div className="container-custom">
           <div className="flex flex-col lg:flex-row items-center gap-32">
              <div className="flex-1 order-2 lg:order-1">
                 <div className="relative">
                    <div className="aspect-video bg-brand-gray border border-white/20 shadow-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                       <img 
                        src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200" 
                        className="w-full h-full object-cover"
                       />
                    </div>
                    {/* Floating inclusive element */}
                    <div className="absolute -top-12 -left-12 bg-brand-yellow text-brand-black p-12 hidden xl:block shadow-2xl">
                       <p className="text-5xl font-display font-black uppercase leading-none">Inclusive <br />Intelligence.</p>
                    </div>
                 </div>
              </div>
              <div className="flex-1 text-left space-y-12 order-1 lg:order-2">
                 <h2 className="text-brand-saffron font-display font-bold uppercase tracking-widest text-sm">Lab Academy</h2>
                 <h3 className="text-7xl md:text-[9rem] font-display font-black leading-[0.8] uppercase tracking-tighter text-white">
                   The New <br />Classroom.
                 </h3>
                 <p className="text-2xl text-white/50 leading-tight font-light">
                   Training for the elite. Showing the world how it's done—from classroom to global stage. We focus on representation and raw authority.
                 </p>
                 <Link to="/academy" className="btn-primary text-xl px-12 h-20 flex items-center">Join the Cohort</Link>
              </div>
           </div>
        </div>
      </section>


      {/* Authority / Trust Section */}
      <section className="bg-brand-black border-y border-white/5">
        <div className="container-custom py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-40 grayscale hover:grayscale-0 transition-all">
            {/* Placeholder Logos */}
            <div className="text-2xl font-black tracking-tighter text-center">BRAND_ONE</div>
            <div className="text-2xl font-black tracking-tighter text-center">MINISTRY_X</div>
            <div className="text-2xl font-black tracking-tighter text-center">GLOBAL_CORP</div>
            <div className="text-2xl font-black tracking-tighter text-center">CREATOR_LAB</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mt-32">
            {[
              { label: "Views Generated", value: "1M+" },
              { label: "Creators Trained", value: "100+" },
              { label: "Global Projects", value: "50+" }
            ].map((stat) => (
              <div key={stat.label} className="border-l-4 border-brand-yellow pl-8">
                <div className="text-5xl md:text-8xl font-display font-black mb-2">{stat.value}</div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ScrollingTicker />

      <QuoteSection variant="yellow" />

      {/* Expertise / Bento Grid Section */}
      <section className="section-padding bg-brand-gray/20">
        <div className="container-custom">
          <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="max-w-3xl">
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Service Pillars</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter">
                Engineering <br />The Future of <br />Your Influence.
              </h3>
            </div>
            <p className="text-xl text-white/40 max-w-md font-light leading-relaxed">
              We operate at the intersection of media psychology, elite production, and strategic PR.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 text-left">
            {/* Bento Item 1: Large */}
            <Link to="/services/social-media" className="md:col-span-2 md:row-span-2 glass-card p-12 group hover:border-brand-yellow transition-all flex flex-col justify-between overflow-hidden relative">
              <div className="relative z-10">
                <div className="w-16 h-16 bg-brand-yellow/10 flex items-center justify-center text-brand-yellow mb-8 group-hover:bg-brand-yellow group-hover:text-brand-black transition-all">
                  <Zap size={32} />
                </div>
                <h4 className="text-4xl font-display font-black mb-6 uppercase tracking-tighter">Digital Dominance Sytems</h4>
                <p className="text-white/50 text-lg leading-relaxed max-w-sm mb-12">
                  Full-stack social commerce frameworks that turn attention into a predictable revenue asset.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 relative z-10">
                {["Viral Mechanics", "Retention Editing", "Community Build"].map(tag => (
                  <span key={tag} className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">{tag}</span>
                ))}
              </div>
              <img src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800" className="absolute top-0 right-0 w-1/2 h-full object-cover opacity-20 grayscale group-hover:opacity-40 transition-opacity" />
            </Link>

            {/* Bento Item 2 */}
            <Link to="/services/pr" className="glass-card p-10 group hover:border-brand-yellow transition-all flex flex-col justify-between">
              <div>
                <Target className="text-brand-yellow mb-8" size={32} />
                <h4 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter text-left text-white">Authority PR</h4>
                <p className="text-white/40 text-sm leading-relaxed text-left">Strategic media placements that validate your expertise instantly.</p>
              </div>
              <ArrowRight className="text-white/20 group-hover:text-brand-yellow transition-colors self-end" />
            </Link>

            {/* Bento Item 3 */}
            <div className="glass-card p-10 flex flex-col justify-between bg-brand-yellow text-brand-black group cursor-pointer text-left">
              <div>
                <Globe className="text-brand-black mb-8" size={32} />
                <h4 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter text-brand-black">Web3 / Crypto</h4>
                <p className="text-brand-black/60 text-sm leading-relaxed">Narrative control for the next generation of founders and protocols.</p>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-black/40">New Pillar // 2026</span>
            </div>

            {/* Bento Item 4 */}
            <Link to="/marketplace" className="glass-card p-10 group hover:border-brand-yellow transition-all flex flex-col justify-between text-left">
              <div>
                <Play className="text-brand-yellow mb-8" size={32} />
                <h4 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter text-white">Visual Identity</h4>
                <p className="text-white/40 text-sm leading-relaxed">Cinematic production that defines your brand's aesthetic soul.</p>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">Explore Assets</span>
            </Link>

            {/* Bento Item 5 */}
            <div className="md:col-span-2 glass-card p-10 flex items-center justify-between group overflow-hidden relative text-left">
              <div className="relative z-10 max-w-xs">
                <h4 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter text-white">Global Training</h4>
                <p className="text-white/40 text-sm leading-relaxed">Empowering internal teams to operate like world-class media agencies.</p>
              </div>
              <div className="relative z-10 flex -space-x-4">
                {[1,2,3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-black overflow-hidden relative">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-brand-black bg-brand-yellow flex items-center justify-center text-brand-black font-black text-xs">
                  +100
                </div>
              </div>
              <div className="absolute inset-0 bg-brand-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </section>

      {/* Direct Profit: Digital Store Preview */}
      <section className="section-padding bg-brand-black border-y border-white/5">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
            <div className="text-left">
              <h2 className="text-brand-saffron font-display font-bold uppercase tracking-widest text-sm mb-6">Asset Store</h2>
              <h3 className="text-5xl md:text-8xl font-display font-black leading-none uppercase tracking-tighter text-white">Premium <br />Tools.</h3>
            </div>
            <Link to="/marketplace" className="btn-primary px-16 h-20 flex items-center">Visit Marketplace</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            {[
              { title: "Influence Blueprint", price: "$199", image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800" },
              { title: "Content Ecosystem", price: "$299", image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=800" },
              { title: "Narrative Mastery", price: "$149", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800" }
            ].map(item => (
              <Link key={item.title} to="/marketplace" className="group">
                <div className="aspect-[4/5] bg-brand-gray overflow-hidden mb-8 border border-white/5 relative shadow-xl shadow-brand-black/5 transition-transform group-hover:-translate-y-4 duration-500">
                  <img src={item.image} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                  <div className="absolute bottom-6 left-6 bg-brand-yellow text-brand-black px-6 py-4 font-display font-black text-2xl">
                    {item.price}
                  </div>
                </div>
                <h4 className="text-3xl font-display font-black uppercase mb-2 group-hover:text-brand-saffron transition-colors text-white">{item.title}</h4>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/30">Available Instant Download</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Updates / Insights */}
      <section className="section-padding overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
            <div className="max-w-2xl text-left">
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Lab Updates</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter text-white">
                Intelligence <br />Reports.
              </h3>
            </div>
            <Link to="/news" className="text-sm font-bold uppercase tracking-widest hover:text-brand-yellow transition-colors border-b border-brand-yellow pb-2">View All Intelligence</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              {
                date: "May 2026",
                title: "The Shift: Decentralized Identity in 2026",
                category: "Crypto Strategy",
                desc: "How founders are leveraging Web3 protocols to bypass traditional gatekeepers."
              },
              {
                date: "April 2026",
                title: "Narrative Warfare: Winning the Attention Economy",
                category: "Media Psychology",
                desc: "The psychological triggers we use to command 10x more retention on short-form content."
              },
              {
                date: "March 2026",
                title: "The Shadow Audit: Findings from 500+ Personal Brands",
                category: "PR Lab",
                desc: "Why 98% of experts fail to convert influence into enterprise value."
              }
            ].map((insight, i) => (
              <motion.div 
                key={insight.title}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-brand-gray/20 border border-white/5 p-10 hover:border-brand-yellow transition-all duration-500 h-full flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">{insight.category}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/20">{insight.date}</span>
                  </div>
                  <h4 className="text-2xl font-display font-black mb-6 uppercase tracking-tighter text-white group-hover:text-brand-yellow transition-colors leading-none">
                    {insight.title}
                  </h4>
                  <p className="text-white/40 text-sm leading-relaxed mb-8 flex-grow">
                    {insight.desc}
                  </p>
                  <Link to="/news" className="inline-flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                    <span>Read Report</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AdviceSection 
        items={[
          {
            title: "Positioning First",
            tip: "Don't compete on price. Compete on the unique value only you can provide. Be the only choice.",
            icon: <Target size={32} />
          },
          {
            title: "Content Systems",
            tip: "Consistency beats intensity. Build a system that allows you to show up daily without burning out.",
            icon: <Zap size={32} />
          },
          {
            title: "Earn Trust",
            tip: "Visibility gets you noticed, but trust gets you hired. Share your process, not just your results.",
            icon: <ShieldCheck size={32} />
          },
          {
            title: "Scale Influence",
            tip: "Influence is the new currency. Focus on building a tribe, not just a following.",
            icon: <TrendingUp size={32} />
          }
        ]}
      />

      {/* Featured Work / Case Studies */}
      <section className="bg-brand-gray/50 section-padding overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Case Studies</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none">Proven Results.</h3>
            </div>
            <Link to="/services" className="btn-secondary">View All Work</Link>
          </div>

          <div className="space-y-32">
            {[
              {
                title: "Global Ministry Expansion",
                client: "Grace International",
                problem: "Struggling to reach a younger demographic despite high-quality message.",
                strategy: "Implemented a short-form content engine and modernized live stream aesthetics.",
                result: "300% increase in social engagement and 50k+ new followers in 6 months.",
                image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200"
              },
              {
                title: "Personal Brand Authority",
                client: "Dr. Sarah Mensah",
                problem: "Expert in her field but invisible in the digital landscape.",
                strategy: "Full brand identity redesign and strategic LinkedIn content positioning.",
                result: "Secured 3 keynote speaking slots and doubled consulting inquiries.",
                image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=1200"
              }
            ].map((caseStudy, index) => (
              <div key={caseStudy.title} className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="aspect-video bg-white/5 overflow-hidden border border-white/10">
                    <img 
                      src={caseStudy.image} 
                      alt={caseStudy.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="space-y-10">
                  <div className="space-y-2">
                    <p className="text-brand-yellow font-bold uppercase tracking-widest text-xs">{caseStudy.client}</p>
                    <h4 className="text-4xl font-display font-black">{caseStudy.title}</h4>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-8">
                    <div>
                      <h5 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-2">The Problem</h5>
                      <p className="text-lg text-white/70">{caseStudy.problem}</p>
                    </div>
                    <div>
                      <h5 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-2">The Strategy</h5>
                      <p className="text-lg text-white/70">{caseStudy.strategy}</p>
                    </div>
                    <div>
                      <h5 className="text-sm font-bold uppercase tracking-widest text-brand-yellow mb-2">The Result</h5>
                      <p className="text-2xl font-display font-bold">{caseStudy.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <Quote size={80} className="text-brand-yellow/20 mb-10" />
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none mb-12">
                What Leaders <br />Are Saying.
              </h3>
              <div className="space-y-12">
                {[
                  { 
                    text: "HarryKrown didn't just edit our videos; they redefined how we communicate our mission to the world.",
                    author: "Rev. David Okoro",
                    role: "Visionary, LifeLight Global"
                  },
                  { 
                    text: "The strategy session alone was worth the entire investment. My brand has never felt more aligned.",
                    author: "Anita B.",
                    role: "Tech Founder"
                  }
                ].map((t) => (
                  <div key={t.author} className="border-l-2 border-brand-yellow/30 pl-8">
                    <p className="text-2xl font-light italic text-white/80 mb-6 leading-relaxed">"{t.text}"</p>
                    <div>
                      <p className="font-bold text-lg">{t.author}</p>
                      <p className="text-sm text-white/40 uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-brand-gray border border-white/10 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800" 
                  alt="Team working" 
                  className="w-full h-full object-cover opacity-50"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-brand-yellow p-12 hidden md:block">
                <div className="text-brand-black text-4xl font-display font-black leading-tight">
                  100% <br />Client <br />Satisfaction.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
      <PromotionPopup />

      {/* Final CTA */}
      <section className="bg-brand-yellow text-brand-black section-padding">
        <div className="container-custom text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase">
              If You're Ready <br />To Be Seen, <br />Let's Build Your <br />Influence.
            </h2>
            <Link to="/book" className="inline-block bg-brand-black text-brand-white text-2xl font-display font-black px-16 py-8 hover:bg-brand-gray transition-all uppercase tracking-tighter">
              Apply Now
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
