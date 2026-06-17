import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { db, OperationType, handleFirestoreError } from "../firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";
import { Shield, Mail, MapPin, Briefcase, User, Calendar } from "lucide-react";

interface Subscriber {
  id: string;
  name: string;
  email: string;
  type: string;
  job: string;
  location: string;
  roots: string;
  doing: string;
  subscribedAt: any;
}

export default function SubscriberRegistry() {
  const { user } = useAuth();
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  // Simple admin check - you can change this to your email
  const isAdmin = user?.email === "harrykrownmedia@gmail.com" || user?.email === "admin@harrykrown.com";

  useEffect(() => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }

    const q = query(collection(db, "newsletter_subscribers"), orderBy("subscribedAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Subscriber[];
      setSubscribers(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "newsletter_subscribers");
    });

    return () => unsubscribe();
  }, [isAdmin]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-black text-white p-6">
        <div className="text-center space-y-6">
          <Shield size={64} className="mx-auto text-brand-yellow/20" />
          <h1 className="text-4xl font-display font-black uppercase tracking-tighter">Restricted Access.</h1>
          <p className="text-white/40 max-w-sm mx-auto uppercase tracking-widest text-[10px] font-bold">Please authenticate to access the Laboratory registry.</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-black text-white p-6">
        <div className="text-center space-y-6">
          <Shield size={64} className="mx-auto text-red-500/20" />
          <h1 className="text-4xl font-display font-black uppercase tracking-tighter text-red-500">Insufficient Clearance.</h1>
          <p className="text-white/40 max-w-sm mx-auto uppercase tracking-widest text-[10px] font-bold">This registry is private. Contact the Chief Strategist for access.</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-white min-h-screen pt-40 pb-20 px-6"
    >
      <div className="container-custom">
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="text-left">
            <h2 className="text-brand-saffron font-display font-bold uppercase tracking-widest text-xs mb-6">Internal Registry</h2>
            <h1 className="text-6xl md:text-9xl font-display font-black leading-none uppercase tracking-tighter text-white">
              Outer <br /><span className="text-brand-saffron">Circle</span>.
            </h1>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 flex items-center space-x-6 backdrop-blur-xl">
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Total Intelligence Points</p>
              <p className="text-4xl font-display font-black text-white">{subscribers.length}</p>
            </div>
            <div className="w-12 h-12 bg-brand-yellow flex items-center justify-center text-brand-black">
              <User size={24} />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center animate-pulse">
             <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Accessing Secure Database...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {subscribers.map((sub) => (
              <div key={sub.id} className="bg-white/5 border border-white/10 p-10 hover:border-brand-saffron transition-all group relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 relative z-10">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 text-[8px] font-black uppercase tracking-widest ${
                        sub.type === 'executive' ? 'bg-brand-yellow text-brand-black' : 
                        sub.type === 'agency' || sub.type === 'creator' ? 'bg-brand-saffron text-white' : 
                        'bg-white/10 text-white/40'
                      }`}>
                        {sub.type}
                      </span>
                      <span className="text-[8px] font-bold uppercase tracking-widest text-white/20">ID: {sub.id.slice(0, 8)}</span>
                    </div>
                    <h4 className="text-3xl font-display font-black uppercase tracking-tighter group-hover:text-brand-saffron transition-colors text-white">{sub.name}</h4>
                    <div className="flex items-center space-x-2 text-white/40 text-xs font-bold tracking-widest">
                      <Mail size={12} />
                      <span>{sub.email}</span>
                    </div>
                  </div>

                  <div className="space-y-4 text-left">
                    <div className="flex items-center space-x-2 text-brand-saffron font-black uppercase text-[10px] tracking-widest">
                       <Briefcase size={12} />
                       <span>Role & Territory</span>
                    </div>
                    <p className="text-sm font-bold uppercase tracking-tight text-white/60">{sub.job}</p>
                    <div className="flex items-center space-x-2 text-white/30 text-xs font-bold tracking-widest">
                      <MapPin size={12} />
                      <span>{sub.location}</span>
                    </div>
                  </div>

                  <div className="space-y-4 text-left">
                    <div className="flex items-center space-x-2 text-brand-saffron font-black uppercase text-[10px] tracking-widest">
                       <Shield size={12} />
                       <span>Roots & Background</span>
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed font-bold uppercase tracking-tighter">{sub.roots || 'NO_DATA'}</p>
                  </div>

                  <div className="space-y-4 text-left">
                    <div className="flex items-center space-x-2 text-brand-saffron font-black uppercase text-[10px] tracking-widest">
                       <Calendar size={12} />
                       <span>Registration Date</span>
                    </div>
                    <p className="text-xs text-white/30 font-bold uppercase tracking-widest">
                      {sub.subscribedAt?.toDate().toLocaleDateString() || 'PENDING'}
                    </p>
                    <div className="bg-brand-black p-4 border border-white/5">
                       <p className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-2">Operational Scope</p>
                       <p className="text-xs text-white/60 line-clamp-2 italic font-light">"{sub.doing}"</p>
                    </div>
                  </div>
                </div>
                {/* Visual texture */}
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 20px)' }} />
              </div>
            ))}

            {subscribers.length === 0 && (
              <div className="py-40 text-center border-4 border-dashed border-white/5">
                <p className="text-[10px] font-black uppercase tracking-widest text-white/20">The Outer Circle registry is currently vacant.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
