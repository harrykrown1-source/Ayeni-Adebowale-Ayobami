import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { db, signInWithGoogle, handleFirestoreError, OperationType } from "../firebase";
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, limit } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { Link } from "react-router-dom";
import { Users, Briefcase, Award, Hash, Plus, MessageSquare, Heart, Share2, Search, Zap, Microscope, CheckCircle2, ArrowRight } from "lucide-react";
import { QuoteSection } from "../components/QuoteSection";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function VisibilityLabContent() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [newPost, setNewPost] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("feed");

  useEffect(() => {
    const path = "posts";
    const q = query(collection(db, path), orderBy("timestamp", "desc"), limit(50));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(postsData);
      setLoading(false);
    }, (err) => {
      handleFirestoreError(err, OperationType.GET, path);
    });

    return () => unsubscribe();
  }, []);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    
    if (!user) {
      signInWithGoogle();
      return;
    }
    
    const path = "posts";
    try {
      await addDoc(collection(db, path), {
        authorUid: user.uid,
        authorName: user.displayName || "Anonymous",
        authorPhoto: user.photoURL,
        content: newPost,
        timestamp: serverTimestamp(),
        likes: 0,
        comments: 0,
        group: activeTab === "jobs" ? "Marketplace" : "Insights"
      });
      setNewPost("");
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white min-h-screen"
    >
      {/* Lab Hero */}
      <section className="relative pt-40 pb-20 border-b border-white/10">
        <div className="container-custom">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.8] mb-8 tracking-tighter uppercase text-left">
              Visibility <br />
              <span className="text-brand-yellow">Lab.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-tight font-light mb-8 text-left">
              The research center for influence. Join our elite Telegram & WhatsApp communities for daily strategic intelligence.
            </p>
            <div className="flex flex-wrap gap-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full border border-brand-yellow flex items-center justify-center text-brand-yellow">
                  <Microscope size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-display font-black uppercase">Research</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Data-Driven Insights</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full border border-brand-yellow flex items-center justify-center text-brand-yellow">
                  <Zap size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-display font-black uppercase">Execution</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Strategic Growth</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Packages */}
      <section className="py-32 bg-brand-gray/30 border-b border-white/10">
        <div className="container-custom">
          <div className="mb-20 text-center">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-4">Community Access</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black leading-none uppercase tracking-tighter">Join the Lab.</h3>
            <p className="text-xl text-white/50 mt-6 max-w-2xl mx-auto">
              Get 30 days of exclusive access to our Telegram & WhatsApp strategy groups. Automatic link delivery upon subscription.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Basic Access",
                price: "$5",
                desc: "Perfect for beginners looking for consistent strategic direction.",
                features: ["Telegram Group Access", "Weekly Strategy Tips", "Community Networking", "30 Days Access"]
              },
              {
                name: "Pro Strategist",
                price: "$15",
                desc: "For serious creators who want deeper insights and direct feedback.",
                features: ["WhatsApp & Telegram Access", "Daily Market Intelligence", "Q&A Sessions", "Priority Support", "30 Days Access"],
                featured: true
              },
              {
                name: "Elite Circle",
                price: "$25",
                desc: "The inner circle for high-level leaders and organizations.",
                features: ["All Pro Features", "1-on-1 Strategy Audit", "Exclusive Media Resources", "Direct Access to Harry", "30 Days Access"]
              }
            ].map((pkg) => (
              <div 
                key={pkg.name}
                className={cn(
                  "p-10 border flex flex-col transition-all duration-500",
                  pkg.featured 
                    ? "bg-brand-yellow text-brand-black border-brand-yellow scale-105 z-10 shadow-2xl shadow-brand-yellow/20" 
                    : "bg-brand-black border-white/10 text-brand-white hover:border-brand-yellow/50"
                )}
              >
                <h4 className={cn("text-xs font-bold uppercase tracking-widest mb-4", pkg.featured ? "text-brand-black/60" : "text-brand-yellow")}>
                  {pkg.name}
                </h4>
                <div className="mb-6">
                  <span className="text-4xl font-display font-black tracking-tighter">{pkg.price}</span>
                  <span className={cn("text-sm font-bold uppercase ml-2", pkg.featured ? "text-brand-black/60" : "text-white/40")}>/ 30 Days</span>
                </div>
                <p className={cn("text-sm mb-8 font-medium leading-relaxed", pkg.featured ? "text-brand-black/80" : "text-white/50")}>
                  {pkg.desc}
                </p>
                
                <ul className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-3 text-xs font-bold uppercase tracking-tight">
                      <CheckCircle2 size={14} className={pkg.featured ? "text-brand-black" : "text-brand-yellow"} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={cn(
                  "w-full py-4 font-display font-black uppercase tracking-tighter text-center transition-all flex items-center justify-center space-x-2",
                  pkg.featured 
                    ? "bg-brand-black text-brand-white hover:bg-brand-gray" 
                    : "bg-brand-yellow text-brand-black hover:bg-brand-white"
                )}>
                  <span>Subscribe Now</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection variant="dark" />

      {/* How it Works */}
      <section className="section-padding bg-brand-black">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">The Process</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter mb-10">
                Automated <br />Access.
              </h3>
              <p className="text-xl text-white/50 leading-relaxed mb-12">
                Our community management system ensures that only active subscribers have access to our high-level strategy groups.
              </p>
              
              <div className="space-y-12">
                {[
                  { step: "01", title: "Choose Your Tier", desc: "Select the subscription package that fits your growth goals ($5, $15, or $25)." },
                  { step: "02", title: "Instant Link Delivery", desc: "Once your subscription is confirmed, you'll automatically receive a secure link to join our Telegram or WhatsApp community." },
                  { step: "03", title: "30-Day Access", desc: "Your access is valid for 30 days. Our system automatically manages memberships to ensure the community remains elite and active." }
                ].map((item) => (
                  <div key={item.step} className="flex gap-8">
                    <span className="text-4xl font-display font-black text-brand-yellow/20 shrink-0">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-display font-bold uppercase tracking-tighter mb-2">{item.title}</h4>
                      <p className="text-white/50 leading-relaxed text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-brand-gray border border-white/10 p-1">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
                  alt="Community" 
                  className="w-full h-full object-cover grayscale opacity-40"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-brand-yellow p-10 hidden md:block">
                <p className="text-brand-black font-display font-black text-2xl uppercase leading-tight">
                  Join 500+ <br />Strategists <br />Today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-brand-gray/30">
        <div className="container-custom">
          <div className="mb-20 text-center">
            <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-4">Success Stories</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black leading-none uppercase tracking-tighter">What Members Say.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "The Telegram group is my daily source of truth. The insights here are months ahead of the general market.",
                author: "Tunde O.",
                role: "Digital Marketer"
              },
              {
                text: "Joining the Elite Circle was the best investment for my ministry. The direct access to Harry is invaluable.",
                author: "Pastor James",
                role: "Ministry Leader"
              },
              {
                text: "I've doubled my organic reach just by following the daily mechanics shared in the WhatsApp group.",
                author: "Blessing A.",
                role: "Content Creator"
              }
            ].map((t) => (
              <div key={t.author} className="glass-card p-10 border-white/10">
                <p className="text-lg text-white/70 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-display font-black uppercase tracking-tighter text-brand-yellow">{t.author}</p>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-custom py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Sidebar */}
          <div className="hidden lg:block lg:col-span-3 space-y-12">
            <div className="space-y-8">
              <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest">Navigation</h3>
              <div className="space-y-4">
                {[
                  { id: "feed", name: "Lab Feed", icon: <Hash size={18} /> },
                  { id: "jobs", name: "Marketplace", icon: <Briefcase size={18} /> },
                  { id: "leaderboard", name: "Top Strategists", icon: <Award size={18} /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center space-x-4 px-0 py-2 transition-all text-sm uppercase tracking-widest font-bold",
                      activeTab === tab.id ? "text-brand-yellow" : "text-white/40 hover:text-white"
                    )}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="space-y-8">
              <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest">Trending</h3>
              <div className="space-y-6">
                {["#AttentionEconomy", "#PersonalBranding", "#ContentStrategy", "#MediaSystems"].map((tag) => (
                  <Link key={tag} to="/visibility-lab" className="block group">
                    <p className="text-sm font-bold group-hover:text-brand-yellow transition-colors uppercase tracking-tight">{tag}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">1.2k Analysis</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-6 space-y-12">
            {/* Create Post */}
            <div className="bg-brand-gray/30 border border-white/10 p-8">
              <form onSubmit={handlePost}>
                <div className="flex space-x-6">
                  <div className="w-12 h-12 rounded-none bg-brand-yellow text-brand-black flex items-center justify-center font-black shrink-0 overflow-hidden">
                    {user?.photoURL ? (
                      <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span>{user?.displayName?.charAt(0) || "U"}</span>
                    )}
                  </div>
                  <textarea
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder={user ? "Share a strategic insight..." : "Sign in to contribute to the lab..."}
                    className="flex-grow bg-transparent border-none focus:ring-0 text-white placeholder:text-white/20 resize-none py-2 text-lg font-light"
                    rows={3}
                    disabled={!user && !loading}
                  />
                </div>
                <div className="flex items-center justify-between mt-8 pt-8 border-t border-white/10">
                  <div className="flex space-x-6 text-white/20">
                    <button type="button" className="hover:text-brand-yellow transition-colors"><Plus size={20} /></button>
                    <button type="button" className="hover:text-brand-yellow transition-colors"><Search size={20} /></button>
                  </div>
                  {user ? (
                    <button type="submit" className="btn-primary py-3 px-10 text-xs">
                      Publish Insight
                    </button>
                  ) : (
                    <button type="button" onClick={() => signInWithGoogle()} className="btn-secondary py-3 px-10 text-xs">
                      Sign In
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Posts */}
            <div className="space-y-12">
              {loading ? (
                <div className="text-center py-20 text-white/20 uppercase tracking-widest font-bold text-xs">Initializing Lab Feed...</div>
              ) : posts.length === 0 ? (
                <div className="text-center py-20 text-white/20 uppercase tracking-widest font-bold text-xs">No insights recorded yet.</div>
              ) : (
                posts.map((post) => (
                  <motion.div
                    key={post.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="bg-brand-black border border-white/10 p-10 hover:border-brand-yellow/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-8">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-none bg-white/5 border border-white/10 flex items-center justify-center font-black text-brand-yellow overflow-hidden">
                          {post.authorPhoto ? (
                            <img src={post.authorPhoto} alt="Avatar" className="w-full h-full object-cover" />
                          ) : (
                            <span>{post.authorName?.charAt(0) || "A"}</span>
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm uppercase tracking-widest">{post.authorName}</h4>
                          <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-1">
                            {post.timestamp?.toDate ? post.timestamp.toDate().toLocaleDateString() : "Just now"} // <span className="text-brand-yellow">{post.group || "Insight"}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-white/70 text-lg leading-relaxed mb-10 font-light">
                      {post.content}
                    </p>

                    <div className="flex items-center space-x-8 pt-8 border-t border-white/10">
                      <button className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-brand-yellow transition-colors">
                        <Heart size={16} />
                        <span>{post.likes || 0}</span>
                      </button>
                      <button className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-brand-yellow transition-colors">
                        <MessageSquare size={16} />
                        <span>{post.comments || 0}</span>
                      </button>
                      <button className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-brand-yellow transition-colors ml-auto">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:col-span-3 space-y-12">
            <div className="space-y-8">
              <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest">Active Strategists</h3>
              <div className="space-y-6">
                {[
                  { name: "David Chen", role: "Creative Director" },
                  { name: "Sarah James", role: "Growth Lead" },
                  { name: "Michael K.", role: "Media Architect" }
                ].map((u) => (
                  <div key={u.name} className="flex items-center justify-between group">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-black group-hover:bg-brand-yellow group-hover:text-brand-black transition-colors">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-tight group-hover:text-brand-yellow transition-colors">{u.name}</p>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{u.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-xs font-bold text-brand-yellow uppercase tracking-widest">Lab Sessions</h3>
              <div className="space-y-4">
                <div className="p-6 bg-brand-gray/30 border border-white/10">
                  <p className="text-xs font-black uppercase tracking-widest mb-2">Attention Hacking</p>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Live in 2 Hours</p>
                </div>
                <div className="p-6 bg-brand-gray/30 border border-white/10">
                  <p className="text-xs font-black uppercase tracking-widest mb-2">Viral Systems 2.0</p>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Friday at 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function VisibilityLabPage() {
  return (
    <ErrorBoundary>
      <VisibilityLabContent />
    </ErrorBoundary>
  );
}
