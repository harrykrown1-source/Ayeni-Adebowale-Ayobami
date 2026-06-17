import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Calendar, User, ArrowRight, Globe, Zap, Heart, FlaskConical, ChevronDown, Check, Filter, X } from "lucide-react";
import { Link } from "react-router-dom";
import { GoogleGenAI } from "@google/genai";

const categories = ["All", "Strategy", "Media", "Influence", "Tech", "Culture"];
const authors = ["All", "Harry Krown", "Media Team", "Tech Lead"];

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface SearchableSelectProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  icon: React.ReactNode;
}

function SearchableSelect({ label, options, value, onChange, icon }: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative w-full md:w-60" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-white/5 border border-white/10 px-4 py-3 rounded-xl hover:bg-white/10 transition-all group"
      >
        <div className="flex items-center space-x-3">
          <span className="text-brand-yellow group-hover:scale-110 transition-transform">{icon}</span>
          <div className="text-left">
            <span className="block text-[8px] font-black uppercase tracking-widest text-white/40">{label}</span>
            <span className="block text-xs font-bold uppercase tracking-widest text-white truncate">{value}</span>
          </div>
        </div>
        <ChevronDown size={14} className={cn("text-white/40 transition-transform", isOpen ? "rotate-180" : "")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute z-50 top-full left-0 right-0 mt-2 bg-brand-black border border-white/10 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl"
          >
            <div className="p-3 border-b border-white/10">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={12} />
                <input
                  type="text"
                  placeholder={`Search ${label}...`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-lg py-2 pl-8 pr-4 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-brand-yellow/50 transition-colors"
                  autoFocus
                />
              </div>
            </div>
            <div className="max-h-60 overflow-y-auto py-2">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      onChange(opt);
                      setIsOpen(false);
                      setSearch("");
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors text-[10px] font-black uppercase tracking-widest",
                      value === opt ? "text-brand-yellow" : "text-white/60 hover:text-white"
                    )}
                  >
                    <span>{opt}</span>
                    {value === opt && <Check size={12} />}
                  </button>
                ))
              ) : (
                <div className="px-4 py-8 text-center text-[10px] font-black uppercase tracking-widest text-white/20">
                  No results found
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const initialPosts = [
  {
    id: 1,
    title: "The Future of Influence in the Attention Economy",
    excerpt: "How artificial intelligence and social media are reshaping the way brands communicate with their audience.",
    category: "Influence",
    author: "Harry Krown",
    date: "Oct 12, 2026",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Strategic Narrative: Controlling the Brand Story",
    excerpt: "Exploring how organizations are leveraging digital platforms to reach global audiences through storytelling.",
    category: "Strategy",
    author: "Media Team",
    date: "Nov 05, 2026",
    image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Media Systems: Building for Scale and Impact",
    excerpt: "A deep dive into the technical and creative systems that allow brands to scale their message globally.",
    category: "Media",
    author: "Tech Lead",
    date: "Dec 01, 2026",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800"
  }
];

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedAuthor, setSelectedAuthor] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [liveNews, setLiveNews] = useState<any[]>([]);

  useEffect(() => {
    const fetchLiveNews = async () => {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Generate 4 short strategic insights for a media agency sidebar about Tech, PR, Influence, and Strategy. Include a source (e.g. Forbes, HBR, Wired) and a relative time (e.g. 5m ago). Return as JSON array of objects with 'title', 'source', 'time'.",
          config: { responseMimeType: "application/json" }
        });
        const data = JSON.parse(response.text || "[]");
        setLiveNews(data.map((item: any) => ({
          ...item,
          icon: <Zap size={14} />
        })));
      } catch (error) {
        console.error("Error fetching live insights:", error);
        setLiveNews([
          { title: "AI-Driven Personal Branding is the New Standard", source: "Forbes", time: "2m ago", icon: <Zap size={14} /> },
          { title: "The Shift from Content to Community", source: "HBR", time: "15m ago", icon: <Heart size={14} /> },
          { title: "Attention Arbitrage in 2026", source: "Wired", time: "1h ago", icon: <FlaskConical size={14} /> },
          { title: "HarryKrown Lab: New Data on Viral Hooks", source: "Lab Update", time: "3h ago", icon: <Globe size={14} /> },
        ]);
      }
    };
    fetchLiveNews();
    const interval = setInterval(fetchLiveNews, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredPosts = initialPosts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesAuthor = selectedAuthor === "All" || post.author === selectedAuthor;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesAuthor && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white"
    >
      {/* Insights Hero */}
      <section className="relative pt-40 pb-32 border-b border-white/10">
        <div className="container-custom">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase">
              Strategic <br />
              <span className="text-brand-yellow">Insights.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-tight font-light mb-12">
              Intelligence for the modern creator and brand. We analyze the trends, study the data, and provide the strategy.
            </p>
          </div>
        </div>
      </section>

      <div className="container-custom py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-8">
            {/* Search & Refined Filters */}
            <div className="flex flex-col space-y-12 mb-20">
              <div className="relative group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand-yellow transition-colors" size={20} />
                <input 
                  type="text"
                  placeholder="Analyze Intelligence Database..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 pl-16 pr-6 text-xl md:text-2xl font-display font-medium text-white focus:outline-none focus:border-brand-yellow/50 transition-all placeholder:text-white/10"
                />
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                <SearchableSelect 
                  label="Classification"
                  options={categories}
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                  icon={<Filter size={14} />}
                />
                <SearchableSelect 
                  label="Intelligence Source"
                  options={authors}
                  value={selectedAuthor}
                  onChange={setSelectedAuthor}
                  icon={<User size={14} />}
                />
                
                {(selectedCategory !== "All" || selectedAuthor !== "All") && (
                  <button 
                    onClick={() => { setSelectedCategory("All"); setSelectedAuthor("All"); }}
                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-brand-yellow transition-colors px-4"
                  >
                    <X size={12} />
                    <span>Clear Filters</span>
                  </button>
                )}
              </div>
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 gap-24">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                <motion.article
                  key={post.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="group"
                >
                  <Link to="/news" className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                    <div className="md:col-span-5 aspect-[4/3] overflow-hidden relative">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-6 left-6">
                        <span className="bg-brand-yellow text-brand-black text-[10px] font-black uppercase tracking-widest px-3 py-1">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="md:col-span-7 space-y-6">
                      <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest text-white/40">
                        <span className="flex items-center space-x-2">
                          <Calendar size={12} />
                          <span>{post.date}</span>
                        </span>
                        <span className="flex items-center space-x-2">
                          <User size={12} />
                          <span>{post.author}</span>
                        </span>
                      </div>

                      <h3 className="text-3xl md:text-4xl font-display font-black group-hover:text-brand-yellow transition-colors leading-none uppercase tracking-tighter">
                        {post.title}
                      </h3>
                      
                      <p className="text-white/50 text-lg font-light leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-xs font-black uppercase tracking-widest group-hover:translate-x-4 transition-transform">
                        <span>Read Analysis</span>
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))) : (
                <div className="text-center py-32 bg-white/5 border border-white/10 rounded-3xl">
                  <p className="text-xl font-display font-medium text-white/20">No matching intelligence found in current sector.</p>
                  <button 
                    onClick={() => { setSelectedCategory("All"); setSelectedAuthor("All"); setSearchQuery(""); }}
                    className="mt-6 text-brand-yellow hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest"
                  >
                    Reset Search Parameters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-20">
            <div className="space-y-10">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-brand-yellow uppercase tracking-widest">Live Intelligence</h3>
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              </div>
              <div className="space-y-8">
                {liveNews.map((news, i) => (
                  <Link key={i} to="/news" className="group block space-y-3">
                    <div className="flex items-center space-x-3 text-[10px] font-black text-white/40 uppercase tracking-widest">
                      <span className="text-brand-yellow">{news.icon}</span>
                      <span>{news.source}</span>
                      <span>//</span>
                      <span>{news.time}</span>
                    </div>
                    <h4 className="text-sm font-bold group-hover:text-brand-yellow transition-colors leading-tight uppercase tracking-tight">{news.title}</h4>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-10">
              <h3 className="text-xs font-black text-brand-yellow uppercase tracking-widest">Trending Analysis</h3>
              <div className="space-y-6">
                {["#AttentionEconomy", "#PersonalBranding", "#ContentStrategy", "#MediaSystems"].map((tag) => (
                  <Link key={tag} to="/news" className="flex items-center justify-between group cursor-pointer">
                    <span className="text-sm font-bold uppercase tracking-tight group-hover:text-brand-yellow transition-colors">{tag}</span>
                    <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">1.2k Reads</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-brand-gray/30 border border-white/10 p-10 space-y-8">
              <h3 className="text-xs font-black text-brand-yellow uppercase tracking-widest">Contribute</h3>
              <p className="text-sm text-white/50 leading-relaxed font-light">Share your stories, insights, or news with our global audience and build your authority.</p>
              <Link to="/book" className="btn-primary w-full text-center">
                Submit Article
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
