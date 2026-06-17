import { motion } from "motion/react";
import { Target, Heart, Shield, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { QuoteSection } from "../components/QuoteSection";
import { AdviceSection } from "../components/AdviceSection";

const values = [
  {
    title: "Excellence",
    description: "We strive for the highest standards in everything we do, from PR strategy to video production.",
    icon: <Zap size={24} />
  },
  {
    title: "Integrity",
    description: "Transparency and honesty are at the core of our relationships with clients and partners.",
    icon: <Shield size={24} />
  },
  {
    title: "Innovation",
    description: "We embrace new technologies and creative approaches to solve complex media challenges.",
    icon: <Target size={24} />
  },
  {
    title: "Community",
    description: "We believe in the power of connection and collaboration to drive meaningful change.",
    icon: <Heart size={24} />
  }
];

const team = [
  {
    name: "Harry Krown",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    bio: "Expert in PR and media management with over 15 years of experience."
  },
  {
    name: "Sarah James",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=400",
    bio: "Visionary designer specializing in event branding and visual identity."
  },
  {
    name: "David Chen",
    role: "Head of Academy",
    image: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&q=80&w=400",
    bio: "Passionate educator dedicated to empowering the next generation of media pros."
  }
];

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-20"
    >
      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-8 tracking-tighter">
              OUR <span className="text-brand-yellow">MISSION</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-8">
              Harrykrown Media was founded with a single goal: to empower brands and organizations through strategic PR, innovative media management, and world-class creative solutions.
            </p>
            <p className="text-white/60 leading-relaxed mb-10">
              We bridge the gap between vision and reality, helping our clients communicate their message effectively to a global audience. Whether you're a corporate brand, a creative individual, or a religious organization, we provide the tools and expertise to help you thrive.
            </p>
            <div className="flex space-x-6">
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-brand-yellow">15+</p>
                <p className="text-xs text-white/40 uppercase tracking-widest">Years Exp</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-brand-yellow">500+</p>
                <p className="text-xs text-white/40 uppercase tracking-widest">Projects</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-brand-yellow">50+</p>
                <p className="text-xs text-white/40 uppercase tracking-widest">Awards</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800" 
                alt="Harry Krown - The Visionary" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 glass-card p-10 hidden md:block">
              <p className="text-brand-yellow font-display font-bold text-xl mb-2 italic">"Creativity is intelligence having fun."</p>
              <p className="text-sm text-white/40">— Albert Einstein</p>
            </div>
          </div>
        </div>
      </section>

      <QuoteSection variant="yellow" />

      {/* Values Section */}
      <section className="bg-white/5 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Our Core Values</h2>
            <p className="text-white/60 max-w-2xl mx-auto">The principles that guide our work and define our culture.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="glass-card p-8 hover:border-brand-yellow/50 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-display font-bold mb-4">{value.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdviceSection 
        title="Our Philosophy"
        subtitle="How We Think About Media"
        items={[
          {
            title: "Strategy First",
            tip: "We never start with creative. We start with the business goal and the audience needs.",
            icon: <Target size={32} />
          },
          {
            title: "Human Centric",
            tip: "Media is about people. We build systems that foster real connection and community.",
            icon: <Heart size={32} />
          },
          {
            title: "Data Driven",
            tip: "We use analytics to refine our creative decisions and ensure maximum impact.",
            icon: <Zap size={32} />
          },
          {
            title: "Trust Built",
            tip: "Our reputation is built on the results we deliver for our clients. Integrity is non-negotiable.",
            icon: <Shield size={32} />
          }
        ]}
      />

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Meet the Experts</h2>
          <p className="text-white/60 max-w-2xl mx-auto">The passionate individuals behind Harrykrown Media's success.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-1">{member.name}</h3>
              <p className="text-brand-yellow text-sm font-bold uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-white/60 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="glass-card p-12 md:p-20">
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-8">Work with us</h2>
          <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            We're always looking for new challenges and exciting projects. Let's build something amazing together.
          </p>
          <Link to="/book" className="btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
