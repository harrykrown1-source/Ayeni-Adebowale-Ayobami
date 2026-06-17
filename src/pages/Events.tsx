import { motion } from "motion/react";
import { Calendar as CalendarIcon, MapPin, Clock, Users, ArrowRight, ChevronDown, Download, ExternalLink, Search, X, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const events = [
  {
    id: 1,
    title: "Global Media Conference 2026",
    category: "Conference",
    date: "July 15-17, 2026",
    time: "9:00 AM - 5:00 PM",
    isoStart: "20260715T090000Z",
    isoEnd: "20260717T170000Z",
    location: "Lagos, Nigeria",
    description: "The largest gathering of media professionals in West Africa. Engineering the next 20 years of narrative dominance.",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800",
    attendees: "1,200+ Registered"
  },
  {
    id: 2,
    title: "Authority PR Workshop",
    category: "Workshop",
    date: "August 05, 2026",
    time: "10:00 AM - 2:00 PM",
    isoStart: "20260805T100000Z",
    isoEnd: "20260805T140000Z",
    location: "Online (Global Uplink)",
    description: "An intensive workshop focusing on crisis management and brand positioning in the AI-dominated digital age.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
    attendees: "450+ Registered"
  },
  {
    id: 3,
    title: "Kingdom Media Summit",
    category: "Summit",
    date: "September 20, 2026",
    time: "11:00 AM - 4:00 PM",
    isoStart: "20260920T110000Z",
    isoEnd: "20260920T160000Z",
    location: "London, UK",
    description: "Empowering religious organizations with modern media tools and strategies for digital ministry and global influence.",
    image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800",
    attendees: "800+ Registered"
  }
];

interface CalendarLinkProps {
  event: typeof events[0];
}

const CalendarDropdown = ({ event }: CalendarLinkProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const googleUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.isoStart}/${event.isoEnd}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}`;
  
  const outlookUrl = `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${encodeURIComponent(event.title)}&startdt=${event.isoStart}&enddt=${event.isoEnd}&body=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}`;

  const handleIcsDownload = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `SUMMARY:${event.title}`,
      `DTSTART:${event.isoStart}`,
      `DTEND:${event.isoEnd}`,
      `LOCATION:${event.location}`,
      `DESCRIPTION:${event.description}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", `${event.title.replace(/\s+/g, "_")}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-brand-yellow hover:bg-white/10 hover:border-brand-yellow/30 transition-all duration-300"
      >
        <CalendarIcon size={14} />
        <span>Add to Calendar</span>
        <ChevronDown size={12} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute left-0 mt-4 w-48 bg-brand-black border border-white/10 shadow-2xl z-20 overflow-hidden">
            <a 
              href={googleUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-4 hover:bg-white/5 transition-colors border-b border-white/5"
            >
              <ExternalLink size={12} className="text-white/40" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">Google Calendar</span>
            </a>
            <a 
              href={outlookUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-4 hover:bg-white/5 transition-colors border-b border-white/5"
            >
              <ExternalLink size={12} className="text-white/40" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">Outlook Web</span>
            </a>
            <button 
              onClick={() => { handleIcsDownload(); setIsOpen(false); }}
              className="w-full flex items-center space-x-3 p-4 hover:bg-white/5 transition-colors"
            >
              <Download size={12} className="text-white/40" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">iCal / Outlook File</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default function EventsPage() {
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [registeringEvent, setRegisteringEvent] = useState<typeof events[0] | null>(null);
  const [registrationStatus, setRegistrationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [registrationData, setRegistrationData] = useState({ name: "", email: "", phone: "", confirm: false });

  const locations = ["All", "Lagos", "London", "Online"];
  const categories = ["All", "Conference", "Workshop", "Summit"];

  const filteredEvents = events.filter(event => {
    const matchesLocation = selectedLocation === "All" || event.location.includes(selectedLocation);
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLocation && matchesCategory && matchesSearch;
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registeringEvent) return;
    
    setRegistrationStatus('loading');
    try {
      const response = await fetch("/api/events/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: registeringEvent.id,
          eventTitle: registeringEvent.title,
          ...registrationData
        }),
      });

      if (!response.ok) throw new Error("Registration failed");

      setRegistrationStatus('success');
      setTimeout(() => {
        // Only navigate if still on success state and modal is open
        setRegisteringEvent(null);
        setRegistrationStatus('idle');
        setRegistrationData({ name: "", email: "", phone: "", confirm: false });
        navigate("/book");
      }, 5000);
    } catch (error) {
      console.error(error);
      setRegistrationStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-6 tracking-tighter">
          UPCOMING <span className="text-brand-yellow">EVENTS</span>
        </h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto">
          Join us at our upcoming conferences, workshops, and summits. Network with industry leaders and level up your skills.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-12 space-y-8">
        <div className="relative group max-w-2xl mx-auto">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand-yellow transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search events by title or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 pl-16 pr-6 text-white placeholder:text-white/20 focus:outline-none focus:border-brand-yellow/50 transition-all font-display text-lg"
          />
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center justify-between glass-card p-6 border-white/5">
        <div className="flex flex-col space-y-4 w-full md:w-auto">
          <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Filter by Location</span>
          <div className="flex flex-wrap gap-2">
            {locations.map(loc => (
              <button
                key={loc}
                onClick={() => setSelectedLocation(loc)}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all duration-300 border ${
                  selectedLocation === loc 
                    ? "bg-brand-yellow text-brand-black border-brand-yellow" 
                    : "bg-white/5 text-white/60 border-white/10 hover:border-white/30"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col space-y-4 w-full md:w-auto">
          <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Filter by Category</span>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all duration-300 border ${
                  selectedCategory === cat 
                    ? "bg-brand-saffron text-white border-brand-saffron" 
                    : "bg-white/5 text-white/60 border-white/10 hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-12">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group"
            >
            <div className="lg:col-span-5 aspect-video lg:aspect-auto relative">
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-brand-yellow text-brand-black px-4 py-2 rounded-xl font-display font-bold shadow-xl">
                {event.date.split(',')[0]}
              </div>
              <div className="absolute bottom-6 left-6 bg-brand-black/80 backdrop-blur-md text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest border border-white/10">
                {event.category}
              </div>
            </div>
            
            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-display font-extrabold mb-6 group-hover:text-brand-yellow transition-colors">
                {event.title}
              </h3>
              <p className="text-white/60 text-lg mb-8 leading-relaxed">
                {event.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-center space-x-3 text-white/70">
                  <Clock size={20} className="text-brand-yellow" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <MapPin size={20} className="text-brand-yellow" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <Users size={20} className="text-brand-yellow" />
                  <span>{event.attendees}</span>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <CalendarIcon size={20} className="text-brand-yellow" />
                  <span>{event.date}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-8">
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setRegisteringEvent(event)}
                    className="btn-primary"
                  >
                    RSVP Now
                  </button>
                  <Link to="/book" className="btn-secondary">Event Details</Link>
                </div>
                <CalendarDropdown event={event} />
              </div>
            </div>
          </motion.div>
        ))) : (
          <div className="text-center py-20 bg-white/5 border border-white/10 rounded-3xl">
            <p className="text-xl font-display font-bold text-white/40">No events found matching your uplink criteria.</p>
            <button 
              onClick={() => { setSelectedLocation("All"); setSelectedCategory("All"); }}
              className="mt-6 text-brand-yellow hover:text-white transition-colors text-xs font-black uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Launch Your Event Section */}
      <section className="mt-32 glass-card p-10 md:p-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/10 blur-[120px] rounded-full -mr-48 -mt-48" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-8 tracking-tighter">
              LAUNCH YOUR <span className="text-brand-yellow">EVENT</span> WITH US.
            </h2>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">
              From global conferences to intimate workshops, we provide the platform, PR, and technical expertise to make your event a success. Connect with our global audience today.
            </p>
            <div className="space-y-4 mb-10">
              {[
                "Strategic PR & Media Coverage",
                "Live Streaming & Technical Support",
                "Global Audience Reach",
                "Branding & Marketing Materials"
              ].map((item) => (
                <div key={item} className="flex items-center space-x-3 text-white/80">
                  <div className="w-5 h-5 rounded-full bg-brand-yellow/20 flex items-center justify-center text-brand-yellow">
                    <ArrowRight size={12} />
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/book" className="btn-primary py-4 px-10 inline-block text-center">Get Started</Link>
          </div>
          <div className="hidden lg:block relative">
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1540575861501-7ad060e39fe1?auto=format&fit=crop&q=80&w=800" 
                alt="Event Launch" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 glass-card p-6 border-brand-yellow/30 max-w-xs">
              <p className="text-sm font-bold mb-2">"Harrykrown Media made our summit a global success. Highly recommended!"</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">— Event Organizer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Modal */}
      {registeringEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="absolute inset-0 bg-brand-black/90 backdrop-blur-xl"
            onClick={() => setRegisteringEvent(null)}
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="relative w-full max-w-xl glass-card border-white/10 p-8 md:p-12 overflow-hidden"
          >
            <button 
              onClick={() => setRegisteringEvent(null)}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            {registrationStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-24 h-24 bg-brand-yellow/20 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    <CheckCircle2 size={48} className="text-brand-yellow" />
                  </motion.div>
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-brand-yellow/30 rounded-full -z-10"
                  />
                </div>
                <h3 className="text-4xl font-display font-black uppercase tracking-tighter mb-4">Access Granted</h3>
                <p className="text-white/60 mb-10 max-w-sm mx-auto">
                  Your identity has been verified. You've successfully secured your spot for <span className="text-white font-bold">{registeringEvent.title}</span>.
                </p>
                <div className="space-y-4">
                  <button 
                    onClick={() => navigate("/book")}
                    className="btn-primary w-full py-4"
                  >
                    Continue to Priority Booking
                  </button>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 animate-pulse">
                    Auto-redirecting in 5 seconds...
                  </p>
                </div>
              </motion.div>
            ) : (
              <>
                <div className="mb-8">
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow mb-2 block">Secure Your Access</span>
                  <h3 className="text-2xl font-display font-bold">{registeringEvent.title}</h3>
                </div>

                <form onSubmit={handleRegister} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Full Name</label>
                    <input 
                      required
                      type="text" 
                      value={registrationData.name}
                      onChange={(e) => setRegistrationData({...registrationData, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-brand-yellow/50"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Email Address</label>
                      <input 
                        required
                        type="email" 
                        value={registrationData.email}
                        onChange={(e) => setRegistrationData({...registrationData, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-brand-yellow/50"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        value={registrationData.phone}
                        onChange={(e) => setRegistrationData({...registrationData, phone: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-brand-yellow/50"
                        placeholder="+234..."
                      />
                    </div>
                  </div>
                  <label className="flex items-start space-x-4 cursor-pointer group">
                    <input 
                      required
                      type="checkbox" 
                      checked={registrationData.confirm}
                      onChange={(e) => setRegistrationData({...registrationData, confirm: e.target.checked})}
                      className="mt-1 accent-brand-yellow h-4 w-4"
                    />
                    <span className="text-xs text-white/60 group-hover:text-white transition-colors">
                      I confirm my attendance and agree to receive event updates via email and WhatsApp.
                    </span>
                  </label>

                  {registrationStatus === 'error' && (
                    <p className="text-red-400 text-xs font-bold uppercase tracking-widest">Registration failed. Please check your uplink and try again.</p>
                  )}

                  <button 
                    type="submit" 
                    disabled={registrationStatus === 'loading'}
                    className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {registrationStatus === 'loading' ? 'Encrypting Data...' : 'Complete Registration'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
        <section className="mt-32 text-center">
          <h2 className="text-3xl font-display font-bold mb-12">Event Calendar</h2>
        <div className="glass-card p-10 aspect-[16/9] flex items-center justify-center border-dashed border-2 border-white/10">
          <div className="text-white/20 flex flex-col items-center">
            <CalendarIcon size={64} className="mb-4" />
            <p className="text-xl font-display font-bold">Interactive Calendar Coming Soon</p>
            <p className="text-sm">We're integrating a full calendar view for all our global events.</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
