import { motion } from "motion/react";
import { 
  User, 
  MapPin, 
  Target, 
  Zap, 
  Layout, 
  Briefcase, 
  TrendingUp, 
  Palette, 
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  ClipboardCheck,
  Globe,
  Clock,
  Users
} from "lucide-react";
import { useState } from "react";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Section 1: Identity
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    address: "",
    location: "",
    
    // Section 2: The Challenge
    primaryProblem: "",
    immediateChallenges: "",
    currentSituation: "",
    
    // Section 3: Service Scope
    requestedService: "Social Media Management",
    specificTasks: "",
    platforms: [],
    visitRequired: "No",
    consultationType: "Virtual",
    
    // Section 4: Brand & Market
    brandingNeeds: "",
    targetAudience: "",
    competitors: "",
    brandVoice: "",
    
    // Section 5: Goals & Projections
    projections: "",
    successMetrics: "",
    
    // Section 6: Logistics
    hasCurrentAgency: "No",
    previousExperience: "",
    budgetRange: "",
    timeline: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Onboarding Data:", formData);
    setSubmitted(true);
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const platformsList = ["Instagram", "LinkedIn", "Twitter/X", "YouTube", "TikTok", "Facebook", "Threads"];

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl w-full glass-card p-16 text-center border-brand-yellow/30"
        >
          <div className="w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(255,215,0,0.2)]">
            <ClipboardCheck size={48} className="text-brand-black" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter mb-6">Onboarding Initiated.</h1>
          <p className="text-xl text-white/60 mb-12 leading-relaxed">
            Thank you for providing these details. Our strategy team is now reviewing your information to build your custom roadmap. We will contact you shortly to schedule your deep-dive session.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => window.location.href = '/'} className="btn-primary px-12">Return Home</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white min-h-screen pt-32 pb-20"
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="px-3 py-1 bg-brand-yellow text-brand-black text-[10px] font-black uppercase tracking-widest">
                Step {step} of 4
              </div>
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm">Client Onboarding</h2>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none mb-6">
              Strategy <br />
              <span className="text-brand-yellow">Deep Dive.</span>
            </h1>
            <p className="text-white/40 max-w-xl">
              Please provide comprehensive details. This information allows us to skip the basics and move straight into solving your high-level problems.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-white/5 mb-12 relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-brand-yellow"
              initial={{ width: "0%" }}
              animate={{ width: `${(step / 4) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* STEP 1: IDENTITY & LOCATION */}
            {step === 1 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                      <User size={12} /> Full Name
                    </label>
                    <input 
                      required
                      type="text" 
                      placeholder="Your legal name"
                      className="onboarding-input"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                      <Globe size={12} /> Company / Organization
                    </label>
                    <input 
                      type="text" 
                      placeholder="Brand name"
                      className="onboarding-input"
                      value={formData.companyName}
                      onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                      <MapPin size={12} /> Physical Address
                    </label>
                    <input 
                      required
                      type="text" 
                      placeholder="Street, Building, Suite"
                      className="onboarding-input"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                      <MapPin size={12} /> Location (City, Country)
                    </label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Lagos, Nigeria"
                      className="onboarding-input"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button type="button" onClick={nextStep} className="btn-primary group">
                    Next Section <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: THE CHALLENGE & SCOPE */}
            {step === 2 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                      <Target size={12} /> What is the primary problem we are solving?
                    </label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Describe the core issue your brand is facing..."
                      className="onboarding-textarea"
                      value={formData.primaryProblem}
                      onChange={(e) => setFormData({...formData, primaryProblem: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                      <Zap size={12} /> What are the immediate challenges hindering your growth?
                    </label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Obstacles, bottlenecks, or missing pieces..."
                      className="onboarding-textarea"
                      value={formData.immediateChallenges}
                      onChange={(e) => setFormData({...formData, immediateChallenges: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Requested Service</label>
                      <select 
                        className="onboarding-input appearance-none"
                        value={formData.requestedService}
                        onChange={(e) => setFormData({...formData, requestedService: e.target.value})}
                      >
                        <option>Social Media Management</option>
                        <option>Public Relations (PR)</option>
                        <option>High-End Video Production</option>
                        <option>Creative Strategy</option>
                        <option>Full Brand Ecosystem</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Consultation Preference</label>
                      <select 
                        className="onboarding-input appearance-none"
                        value={formData.consultationType}
                        onChange={(e) => setFormData({...formData, consultationType: e.target.value})}
                      >
                        <option>Virtual (Zoom/Teams)</option>
                        <option>Physical (Office Visit)</option>
                        <option>Hybrid</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <button type="button" onClick={prevStep} className="text-white/40 uppercase tracking-widest text-xs font-bold hover:text-white transition-colors">Back</button>
                  <button type="button" onClick={nextStep} className="btn-primary group">
                    Next Section <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: BRAND & PLATFORMS */}
            {step === 3 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Which platforms do we need to focus on?</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {platformsList.map(p => (
                        <label key={p} className={`flex items-center justify-center p-4 border transition-all cursor-pointer ${formData.platforms.includes(p) ? 'border-brand-yellow bg-brand-yellow/10 text-brand-yellow' : 'border-white/10 text-white/40 hover:border-white/30'}`}>
                          <input 
                            type="checkbox" 
                            className="hidden"
                            checked={formData.platforms.includes(p)}
                            onChange={(e) => {
                              const newPlatforms = e.target.checked 
                                ? [...formData.platforms, p]
                                : formData.platforms.filter(item => item !== p);
                              setFormData({...formData, platforms: newPlatforms});
                            }}
                          />
                          <span className="text-xs font-bold uppercase tracking-tighter">{p}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                        <Palette size={12} /> Branding Requirements
                      </label>
                      <textarea 
                        rows={4}
                        placeholder="Logo, brand guide, visual identity needs..."
                        className="onboarding-textarea"
                        value={formData.brandingNeeds}
                        onChange={(e) => setFormData({...formData, brandingNeeds: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                        <Users size={12} /> Target Audience
                      </label>
                      <textarea 
                        rows={4}
                        placeholder="Who are we talking to? (Demographics, interests...)"
                        className="onboarding-textarea"
                        value={formData.targetAudience}
                        onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <button type="button" onClick={prevStep} className="text-white/40 uppercase tracking-widest text-xs font-bold hover:text-white transition-colors">Back</button>
                  <button type="button" onClick={nextStep} className="btn-primary group">
                    Next Section <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: GOALS & LOGISTICS */}
            {step === 4 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                        <TrendingUp size={12} /> 6-12 Month Projections
                      </label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Where do you want to be in a year?"
                        className="onboarding-textarea"
                        value={formData.projections}
                        onChange={(e) => setFormData({...formData, projections: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                        <CheckCircle2 size={12} /> Success Metrics (KPIs)
                      </label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="How will we measure our success?"
                        className="onboarding-textarea"
                        value={formData.successMetrics}
                        onChange={(e) => setFormData({...formData, successMetrics: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Current Agency / SMM Status</label>
                      <select 
                        className="onboarding-input appearance-none"
                        value={formData.hasCurrentAgency}
                        onChange={(e) => setFormData({...formData, hasCurrentAgency: e.target.value})}
                      >
                        <option value="No">No current agency</option>
                        <option value="Yes">Yes, currently working with one</option>
                        <option value="Internal">Internal team only</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                        <Clock size={12} /> Desired Timeline
                      </label>
                      <input 
                        required
                        type="text" 
                        placeholder="e.g. Start immediately, 1 month..."
                        className="onboarding-input"
                        value={formData.timeline}
                        onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">
                      <Briefcase size={12} /> Previous Agency/Consultant Experience
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="Have you worked with agencies before? What worked/didn't work?"
                      className="onboarding-textarea"
                      value={formData.previousExperience}
                      onChange={(e) => setFormData({...formData, previousExperience: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex justify-between">
                  <button type="button" onClick={prevStep} className="text-white/40 uppercase tracking-widest text-xs font-bold hover:text-white transition-colors">Back</button>
                  <button type="submit" className="btn-primary px-16">
                    Complete Onboarding
                  </button>
                </div>
              </motion.div>
            )}

          </form>
        </div>
      </div>

      {/* Styles for Onboarding Form */}
      <style>{`
        .onboarding-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 1.5rem;
          font-size: 0.875rem;
          color: white;
          outline: none;
          transition: all 0.3s ease;
        }
        .onboarding-input:focus {
          border-color: #FFD700;
          background: rgba(255, 215, 0, 0.05);
        }
        .onboarding-textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 1.5rem;
          font-size: 0.875rem;
          color: white;
          outline: none;
          transition: all 0.3s ease;
          resize: none;
        }
        .onboarding-textarea:focus {
          border-color: #FFD700;
          background: rgba(255, 215, 0, 0.05);
        }
      `}</style>
    </motion.div>
  );
}
