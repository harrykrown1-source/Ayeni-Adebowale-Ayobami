import { motion } from "motion/react";
import { Play, Users, Clock, Star, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { CountdownTimer } from "../components/CountdownTimer";
import { QuoteSection } from "../components/QuoteSection";
import { AdviceSection } from "../components/AdviceSection";

import { Newsletter } from "../components/Newsletter";

const courses = [
  {
    id: 1,
    title: "Global Leadership: The Authority Framework",
    instructor: "Harry Krown",
    students: 1250,
    rating: 5.0,
    duration: "12 Weeks",
    price: "$999",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    category: "High-Ticket Mentorship"
  },
  {
    id: 2,
    title: "The Viral Engine: Short-Form Mastery",
    instructor: "Harry Krown",
    students: 8500,
    rating: 4.9,
    duration: "10 Hours",
    price: "$299",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    category: "Social Media"
  },
  {
    id: 3,
    title: "Media Dominance & Strategic PR",
    instructor: "Harry Krown",
    students: 2450,
    rating: 4.8,
    duration: "15 Hours",
    price: "$499",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
    category: "Public Relations"
  },
  {
    id: 4,
    title: "Creative Systems for Scale",
    instructor: "Harry Krown",
    students: 3100,
    rating: 4.9,
    duration: "8 Hours",
    price: "$349",
    image: "https://images.unsplash.com/photo-1522071823991-b9671f903f60?auto=format&fit=crop&q=80&w=800",
    category: "Enterprise Strategy"
  }
];

export default function AcademyPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white"
    >
      {/* Hero Section - Monumental */}
      <section className="relative pt-60 pb-40 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
           <img 
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-20 grayscale"
            aria-hidden="true"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-6xl">
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-7xl md:text-[14rem] font-display font-black leading-[0.8] mb-16 tracking-tighter uppercase"
            >
              Master <br />
              <span className="text-brand-yellow">Authority.</span>
            </motion.h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
              <p className="text-2xl md:text-4xl text-white/60 leading-tight font-light">
                We train the next generation of global influencers. Engineering perception, commanding attention, and building legacy.
              </p>
              <div className="grid grid-cols-2 gap-12">
                <div className="flex flex-col">
                  <span className="text-6xl font-display font-black">15K+</span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-yellow font-bold">Global Alumni</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-6xl font-display font-black">40+</span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-yellow font-bold">Curriculums</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classroom Context Section */}
      <section className="section-padding bg-white/5">
        <div className="container-custom">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
              <div className="relative">
                 <div className="aspect-[4/5] bg-brand-gray border border-white/10 overflow-hidden relative z-10 shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000" 
                      alt="Diverse classroom learning" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                 </div>
                 <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 bg-brand-yellow border-8 border-brand-black z-20 p-12 hidden md:flex flex-col justify-end">
                    <p className="text-brand-black text-4xl font-display font-black leading-none uppercase mb-4">Academic <br />Excellence.</p>
                    <p className="text-brand-black/60 text-xs font-bold uppercase tracking-widest">Inclusive Environments // Global Scope</p>
                 </div>
              </div>
              <div className="space-y-12">
                 <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm">Instruction</h2>
                 <h3 className="text-6xl md:text-8xl font-display font-black leading-none uppercase tracking-tighter">Inside the <br />Classroom.</h3>
                 <p className="text-xl text-white/50 leading-relaxed font-light">
                    Our training environments are built for focus and collaboration. We bring together leaders from Lagos to London, creating a melting pot of strategic intelligence and creative energy.
                 </p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    {[
                      { title: "Diverse Peers", desc: "Learn alongside global executives and creators." },
                      { title: "Direct Feedback", desc: "Your work is audited by industry masters." }
                    ].map(item => (
                      <div key={item.title} className="p-8 border border-white/10 hover:border-brand-yellow transition-colors">
                        <h4 className="text-xl font-display font-bold uppercase mb-2">{item.title}</h4>
                        <p className="text-xs text-white/40 leading-relaxed font-bold uppercase tracking-widest">{item.desc}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </section>

      <QuoteSection variant="yellow" />

      {/* Programs Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Curriculum</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter">The Authority <br />Library.</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {courses.map((course) => (
              <div key={course.id} className="bg-white/5 border border-white/5 group hover:border-brand-yellow transition-all duration-500 overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-2/5 aspect-square md:aspect-auto overflow-hidden relative">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="md:w-3/5 p-12 flex flex-col justify-between">
                  <div>
                    <span className="inline-block bg-brand-yellow text-brand-black text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-6">
                      {course.category}
                    </span>
                    <h4 className="text-3xl font-display font-black mb-6 group-hover:text-brand-yellow transition-colors leading-none uppercase tracking-tighter">
                      {course.title}
                    </h4>
                    <div className="flex flex-wrap gap-6 mb-10 text-[10px] uppercase tracking-widest font-black text-white/30">
                      <span className="flex items-center space-x-2">
                        <Clock size={12} />
                        <span>{course.duration}</span>
                      </span>
                      <span className="flex items-center space-x-2">
                        <Users size={12} />
                        <span>{course.students} Alumni</span>
                      </span>
                    </div>
                  </div>
                  <div className="pt-10 border-t border-white/10 flex items-center justify-between">
                    <span className="text-3xl font-display font-black">{course.price}</span>
                    <Link to="/book" className="flex items-center space-x-3 text-xs font-black uppercase tracking-widest hover:text-brand-yellow transition-colors group/link">
                      <span>Enroll Now</span>
                      <ArrowRight size={18} className="group-hover/link:translate-x-2 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Media Training Division Section */}
      <section className="section-padding bg-brand-yellow text-brand-black">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="inline-block bg-brand-black text-brand-yellow text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1 mb-6">
                Institutional Division
              </span>
              <h2 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter mb-8 text-left">
                Media Training <br />
                <span className="text-brand-black bg-white px-2">Academy.</span>
              </h2>
              <p className="text-xl text-brand-black/70 mb-12 max-w-xl font-light leading-relaxed text-left">
                Stop relying on uncoordinated workflows. Re-shape your team into a professional assembly of content masters. We provide practical, hands-on masterclass sessions, lighting/acoustics workshops, and post-production editing blueprints for corporate teams, speakers, and high-performance brand creators.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left mb-12">
                {[
                  "Smartphone & Camera Mastery",
                  "Cinematic Live Streaming",
                  "Surgical Video Editing Mastery",
                  "Content Directing Workshops"
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle2 size={18} className="text-brand-black" />
                    <span className="font-bold text-sm uppercase tracking-wider">{feat}</span>
                  </div>
                ))}
              </div>
              <div className="text-left">
                <Link to="/book" className="inline-flex items-center space-x-4 bg-brand-black text-brand-yellow font-black uppercase tracking-widest text-xs px-10 py-5 hover:bg-white hover:text-brand-black transition-all">
                  <span>Enquire for Team Training</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-brand-black border-4 border-brand-black shadow-2xl overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000" 
                  alt="Elite Media Equipment" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-opacity duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdviceSection 
        title="Learning Path"
        subtitle="How to Master the Craft"
        items={[
          {
            title: "Study the Masters",
            tip: "Don't just look at the final product. Deconstruct the process. Why did it work? What was the strategy?",
            icon: <Star size={32} />
          },
          {
            title: "Ship Daily",
            tip: "The only way to get better is to put your work out there. Perfection is the enemy of progress.",
            icon: <Play size={32} />
          },
          {
            title: "Build Systems",
            tip: "Skills are great, but systems are scalable. Learn how to build workflows that work for you.",
            icon: <Clock size={32} />
          },
          {
            title: "Network Up",
            tip: "Your network is your net worth. Surround yourself with people who challenge your thinking.",
            icon: <Users size={32} />
          }
        ]}
      />

      {/* Mentorship Section */}
      <section className="bg-brand-gray/50 section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-square bg-brand-black border border-white/10 overflow-hidden p-1">
                <img 
                  src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=1000" 
                  alt="Mentorship" 
                  className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-12">
              <div className="space-y-6">
                <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm">Mentorship</h2>
                <h3 className="text-5xl md:text-7xl font-display font-black leading-none">
                  Direct Access <br />To Expertise.
                </h3>
              </div>
              <p className="text-xl text-white/50 leading-relaxed">
                Our 1-on-1 and group mentorship programs are designed for those who want to skip the trial and error. Get direct feedback on your work and strategy from industry leaders.
              </p>
              <ul className="space-y-6">
                {[
                  "Weekly Live Strategy Calls",
                  "Private Community Access",
                  "Portfolio & Work Reviews",
                  "Direct Q&A with Harry Krown"
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-4 text-lg font-medium">
                    <CheckCircle2 className="text-brand-yellow" size={24} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-8">
                <Link to="/book" className="btn-primary">Apply for Mentorship</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-yellow text-brand-black section-padding">
        <div className="container-custom text-center">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-6xl md:text-8xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase">
              Stop Guessing. <br />Start Building <br />Your Future.
            </h2>
            <Link to="/book" className="inline-block bg-brand-black text-brand-white text-2xl font-display font-black px-16 py-8 hover:bg-brand-gray transition-all uppercase tracking-tighter">
              Get Started
            </Link>
          </div>
        </div>
      </section>
      
      <Newsletter />
    </motion.div>
  );
}
