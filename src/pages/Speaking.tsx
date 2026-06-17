import { motion } from "motion/react";
import { 
  Mic2, 
  Plane, 
  Hotel, 
  Monitor, 
  Wifi, 
  Camera, 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  FileText,
  ClipboardCheck
} from "lucide-react";
import { useState } from "react";
import { QuoteSection } from "../components/QuoteSection";
import { Link } from "react-router-dom";

export default function SpeakingPage() {
  const [formData, setFormData] = useState({
    eventName: "",
    organization: "",
    date: "",
    location: "",
    type: "physical",
    audienceSize: "",
    budget: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend or email service
    console.log("Booking Request:", formData);
    setSubmitted(true);
  };

  const redCardPhysical = [
    { icon: <Plane size={24} />, title: "Travel", desc: "Business Class airfare for international travel. Economy Comfort for domestic (under 3 hours)." },
    { icon: <Hotel size={24} />, title: "Lodging", desc: "5-Star hotel accommodation (minimum 4-star) for the duration of the engagement plus one night prior." },
    { icon: <MapPin size={24} />, title: "Logistics", desc: "Private ground transportation to/from airport and event venue." },
    { icon: <Mic2 size={24} />, title: "Audio/Visual", desc: "Professional lapel or headset mic. No handhelds unless specifically requested." },
    { icon: <Monitor size={24} />, title: "Stage", desc: "Confidence monitor for slides and a dedicated slide clicker (Logitech or similar)." },
    { icon: <DollarSign size={24} />, title: "Per Diem", desc: "Standard daily allowance for meals and incidentals not covered by the host." }
  ];

  const redCardVirtual = [
    { icon: <Wifi size={24} />, title: "Connectivity", desc: "Dedicated high-speed wired connection (minimum 20Mbps upload/download)." },
    { icon: <Camera size={24} />, title: "Production", desc: "4K professional camera feed and studio-grade audio processing." },
    { icon: <Monitor size={24} />, title: "Platform", desc: "Host must provide a professional platform (Zoom Pro, Teams, etc.) with technical support." },
    { icon: <Users size={24} />, title: "Engagement", desc: "Moderator required for Q&A sessions to ensure smooth audience interaction." }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white"
    >
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 border-b border-white/10 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-yellow/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="container-custom relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-4xl">
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Speaking Engagements</h2>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase">
                The Voice <br />
                Of Authority. <br />
                <span className="text-brand-yellow text-outline">On Your Stage.</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/60 leading-tight font-light max-w-2xl">
                Harry Krown brings high-impact strategic insights to global stages. From corporate keynotes to virtual masterclasses, we ensure every word drives transformation.
              </p>
            </div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-brand-gray border border-white/10 overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800" 
                  alt="Harry Krown Speaking" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-yellow p-8 hidden md:block">
                <div className="text-brand-black text-2xl font-display font-black leading-tight uppercase">
                  Book <br />The <br />Expert.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <QuoteSection variant="yellow" />

      {/* Red Card Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Physical Engagements */}
            <div>
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-16 bg-red-600 flex items-center justify-center rounded-sm shadow-lg">
                  <span className="text-white font-display font-black text-2xl">!</span>
                </div>
                <div>
                  <h2 className="text-3xl font-display font-black uppercase tracking-tighter">Physical Red Card</h2>
                  <p className="text-white/40 text-sm uppercase tracking-widest">Logistics & Requirements</p>
                </div>
              </div>
              
              <div className="space-y-8">
                {redCardPhysical.map((item, index) => (
                  <div key={index} className="flex gap-6 group">
                    <div className="text-brand-yellow group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold uppercase tracking-tight mb-2">{item.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Virtual Engagements */}
            <div>
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-16 bg-red-600 flex items-center justify-center rounded-sm shadow-lg">
                  <span className="text-white font-display font-black text-2xl">!</span>
                </div>
                <div>
                  <h2 className="text-3xl font-display font-black uppercase tracking-tighter">Virtual Red Card</h2>
                  <p className="text-white/40 text-sm uppercase tracking-widest">Technical Requirements</p>
                </div>
              </div>
              
              <div className="space-y-8">
                {redCardVirtual.map((item, index) => (
                  <div key={index} className="flex gap-6 group">
                    <div className="text-brand-yellow group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold uppercase tracking-tight mb-2">{item.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 p-8 bg-white/5 border border-white/10 rounded-2xl">
                <div className="flex items-start gap-4">
                  <AlertCircle className="text-brand-yellow shrink-0" />
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-tight mb-2">Legal Note</h4>
                    <p className="text-xs text-white/40 leading-relaxed">
                      All speaking engagements are subject to a formal contract. A 50% non-refundable deposit is required to secure the date. Travel and lodging must be booked and confirmed at least 21 days prior to the event.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding bg-brand-gray/30" id="book-speaking">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-4">Inquiry Form</h2>
              <h3 className="text-4xl md:text-6xl font-display font-black leading-none uppercase tracking-tighter">Book Harry Krown.</h3>
            </div>

            {submitted ? (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-card p-16 text-center border-brand-yellow/30"
              >
                <div className="w-20 h-20 bg-brand-yellow rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={40} className="text-brand-black" />
                </div>
                <h4 className="text-3xl font-display font-black uppercase tracking-tighter mb-4">Request Received.</h4>
                <p className="text-white/60 mb-8">Our team will review your event details. To speed up the process, please complete our speaker onboarding form.</p>
                
                <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                  <Link to="/onboarding" className="btn-primary px-12 py-4 group">
                    Complete Onboarding <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-brand-yellow font-bold uppercase tracking-widest text-xs hover:underline"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Event Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Global Leadership Summit"
                      className="w-full bg-brand-black border border-white/10 p-6 focus:border-brand-yellow outline-none transition-colors"
                      value={formData.eventName}
                      onChange={(e) => setFormData({...formData, eventName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Organization</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Company or Institution"
                      className="w-full bg-brand-black border border-white/10 p-6 focus:border-brand-yellow outline-none transition-colors"
                      value={formData.organization}
                      onChange={(e) => setFormData({...formData, organization: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Date of Event</label>
                    <input 
                      required
                      type="date" 
                      className="w-full bg-brand-black border border-white/10 p-6 focus:border-brand-yellow outline-none transition-colors"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Engagement Type</label>
                    <select 
                      className="w-full bg-brand-black border border-white/10 p-6 focus:border-brand-yellow outline-none transition-colors appearance-none"
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                      <option value="physical">Physical Engagement</option>
                      <option value="virtual">Virtual Engagement</option>
                      <option value="hybrid">Hybrid Engagement</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Location / Platform</label>
                    <input 
                      required
                      type="text" 
                      placeholder="City, Country or Zoom/Teams"
                      className="w-full bg-brand-black border border-white/10 p-6 focus:border-brand-yellow outline-none transition-colors"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Audience Size</label>
                    <input 
                      type="text" 
                      placeholder="Approximate number of attendees"
                      className="w-full bg-brand-black border border-white/10 p-6 focus:border-brand-yellow outline-none transition-colors"
                      value={formData.audienceSize}
                      onChange={(e) => setFormData({...formData, audienceSize: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Budget Range (USD)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. $5,000 - $10,000"
                    className="w-full bg-brand-black border border-white/10 p-6 focus:border-brand-yellow outline-none transition-colors"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Event Details & Specific Requirements</label>
                  <textarea 
                    rows={6}
                    placeholder="Tell us more about the event and what you expect from Harry Krown..."
                    className="w-full bg-brand-black border border-white/10 p-6 focus:border-brand-yellow outline-none transition-colors resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button type="submit" className="w-full btn-primary py-8 text-lg">
                  Submit Booking Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Logistics Download */}
      <section className="py-20 border-t border-white/10">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 glass-card p-10">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-brand-yellow/10 text-brand-yellow rounded-2xl">
                <FileText size={32} />
              </div>
              <div>
                <h4 className="text-xl font-display font-bold uppercase tracking-tight">Full Logistics PDF</h4>
                <p className="text-sm text-white/40">Download the complete technical rider and logistics document.</p>
              </div>
            </div>
            <button className="btn-primary whitespace-nowrap">
              Download Red Card PDF
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
