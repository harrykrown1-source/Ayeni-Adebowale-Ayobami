import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle2, User, Briefcase, MapPin, Target, Globe, Zap, ArrowRight, Shield } from "lucide-react";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

type SubscriberType = "executive" | "agency" | "creator" | "other";

export const Newsletter: React.FC = () => {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    type: "executive" as SubscriberType,
    job: "",
    occupation: "",
    doing: "",
    location: "",
    roots: ""
  });
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulation of "Neural Calibration"
    await new Promise(resolve => setTimeout(resolve, 1500));
    try {
      await addDoc(collection(db, "newsletter_subscribers"), {
        ...formData,
        subscribedAt: serverTimestamp()
      });
      setSubscribed(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "newsletter_subscribers");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-padding bg-brand-black border-y border-white/10 relative overflow-hidden">
      {/* Futuristic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#D1A15E_0%,transparent_70%)]" />
         <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-yellow to-transparent animate-pulse" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center space-x-4 mb-8">
               <div className="w-12 h-[1px] bg-brand-yellow" />
               <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-yellow">Temporal Intelligence Feed</span>
            </div>
            
            <h3 className="text-5xl md:text-8xl font-display font-black leading-[0.8] uppercase tracking-tighter mb-8 max-w-xl">
              Sync with the <br />
              <span className="text-brand-yellow">Next 20 Years.</span>
            </h3>
            
            <p className="text-xl text-white/50 leading-tight font-light max-w-md mb-12 uppercase tracking-tighter">
               We don't send emails. We deliver strategic signals across the neural landscape of authority.
            </p>

            <div className="grid grid-cols-2 gap-8">
               <div className="border-l border-white/10 pl-6">
                  <span className="block text-2xl font-display font-black text-white mb-1">01</span>
                  <span className="text-[8px] font-black uppercase tracking-widest text-white/30 leading-snug">Neural Integration Protocols</span>
               </div>
               <div className="border-l border-white/10 pl-6">
                  <span className="block text-2xl font-display font-black text-white mb-1">02</span>
                  <span className="text-[8px] font-black uppercase tracking-widest text-white/30 leading-snug">Global Command Intelligence</span>
               </div>
               <div className="border-l border-white/10 pl-6">
                  <span className="block text-2xl font-display font-black text-white mb-1">03</span>
                  <span className="text-[8px] font-black uppercase tracking-widest text-white/30 leading-snug">Authority Uplink Status</span>
               </div>
               <div className="border-l border-white/10 pl-6">
                  <span className="block text-2xl font-display font-black text-white mb-1">04</span>
                  <span className="text-[8px] font-black uppercase tracking-widest text-white/30 leading-snug">Encrypted Signal Channel</span>
               </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-brand-yellow/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-8 md:p-14 shadow-2xl">
              <div className="absolute top-0 right-0 p-4">
                 <Globe size={16} className="text-white/10 animate-spin-slow" />
              </div>

              {subscribed ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-20 space-y-8"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-brand-yellow blur-xl opacity-30 animate-pulse" />
                    <CheckCircle2 size={72} className="text-brand-yellow relative z-10" />
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-4xl font-display font-black uppercase tracking-tighter text-white">Uplink Established.</h4>
                    <p className="text-white/40 font-light max-w-xs mx-auto text-xs uppercase tracking-widest leading-relaxed">
                      Calibration complete. Your authority profile has been registered on the global node. Signal incoming.
                    </p>
                  </div>
                  <button onClick={() => setSubscribed(false)} className="text-[8px] font-black uppercase tracking-widest text-brand-yellow hover:underline">Register Another Identity</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 italic">New Identity Registration</span>
                     <Zap size={12} className="text-brand-yellow" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[8px] font-black uppercase tracking-widest text-white/30">FullName</label>
                       <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="ID_ENTITY"
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-brand-yellow transition-colors text-xs font-bold uppercase tracking-widest text-white placeholder:text-white/10"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[8px] font-black uppercase tracking-widest text-white/30">EmailPoint</label>
                       <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ENCRYPT_SIGNAL"
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-brand-yellow transition-colors text-xs font-bold uppercase tracking-widest text-white placeholder:text-white/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[8px] font-black uppercase tracking-widest text-white/30">OperationalSector</label>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                      {["executive", "agency", "creator", "other"].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, type: type as SubscriberType })}
                          className={`py-2 px-3 text-[8px] font-black uppercase tracking-widest border transition-all ${
                            formData.type === type ? "bg-brand-yellow text-brand-black border-brand-yellow" : "border-white/10 text-white/30 hover:border-white/50"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[8px] font-black uppercase tracking-widest text-white/30">AuthorityRank</label>
                       <input
                        type="text"
                        required
                        value={formData.job}
                        onChange={(e) => setFormData({ ...formData, job: e.target.value })}
                        placeholder="TITLE_CODE"
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-brand-yellow transition-colors text-xs font-bold uppercase tracking-widest text-white placeholder:text-white/10"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[8px] font-black uppercase tracking-widest text-white/30">Territory</label>
                       <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="GEO_LOCATION"
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-brand-yellow transition-colors text-xs font-bold uppercase tracking-widest text-white placeholder:text-white/10"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-brand-yellow text-brand-black py-5 font-display font-black text-sm uppercase tracking-[0.2em] hover:bg-white transition-all flex items-center justify-center space-x-4 group"
                  >
                    <span>{loading ? "CALIBRATING SIGNAL..." : "INITIATE UPLINK"}</span>
                    {!loading && <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />}
                  </button>

                  <div className="pt-4 flex items-center justify-center space-x-4">
                     <Shield size={12} className="text-white/20" />
                     <p className="text-[8px] text-white/20 uppercase tracking-[0.3em]">
                        Neural privacy protocols activated. Signal is end-to-end encrypted.
                     </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
