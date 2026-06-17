import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Clock, Search, Filter, X, Zap, Globe, Shield, Radio, ChevronRight, Share2, Info, Heart, Bookmark, SkipForward, Sparkles, Loader2, Twitter, Linkedin, Facebook, Link as LinkIcon, Check } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Video {
  id: string;
  title: string;
  description: string;
  category: "Strategy" | "Intelligence" | "Laboratory" | "Production";
  thumbnail: string;
  duration: string;
  publishedAt: string;
  videoUrl: string;
  isFeatured?: boolean;
}

export const videos: Video[] = [
  {
    id: "1",
    title: "Engineering Global Influence: The 20-Year Roadmap",
    description: "Harry Krown breaks down the psychological frameworks used by world leaders. 00:00 - Introduction. 05:20 - Narrative Architecture. 15:45 - Influence Mechanics. 32:10 - Future Projections.",
    category: "Strategy",
    thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1600",
    duration: "42:15",
    publishedAt: "2 hours ago",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
    isFeatured: true
  },
  {
    id: "2",
    title: "Intelligence Briefing: The Algorithm Shift",
    description: "Analyzing the latest shifts in platform intelligence. 02:30 - Core logic shift. 08:15 - New execution patterns for high-level leaders.",
    category: "Intelligence",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    duration: "15:20",
    publishedAt: "Yesterday",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "3",
    title: "Inside the Visibility Lab: Viral Mechanics",
    description: "A look behind the scenes at how we engineered the last three major campaigns to trend globally within 6 hours.",
    category: "Laboratory",
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
    duration: "28:45",
    publishedAt: "3 days ago",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "4",
    title: "Cinematic Presence: Lighting for Authority",
    description: "Production standards for high-level leaders. How to use visual cues to signal dominance in any medium.",
    category: "Production",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800",
    duration: "12:10",
    publishedAt: "1 week ago",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "5",
    title: "Crisis Management in Public Relations",
    description: "How to turn a negative narrative into a strategic pivot. Real-world case studies from the HK vault.",
    category: "Strategy",
    thumbnail: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
    duration: "35:00",
    publishedAt: "2 weeks ago",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "6",
    title: "AI & The Future of Media Production",
    description: "Exploring the boundary between artificial generation and human authority. The tools you need to stay ahead.",
    category: "Production",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    duration: "22:15",
    publishedAt: "3 weeks ago",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

export default function BroadcastPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "duration" | "alphabetical">("latest");
  const [activeVideo, setActiveVideo] = useState<{ video: Video, start?: number } | null>(null);
  const [likedVideos, setLikedVideos] = useState<Set<string>>(new Set());
  const [savedVideos, setSavedVideos] = useState<Set<string>>(new Set());
  const [sharingVideoId, setSharingVideoId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // AI Description state
  const [aiDescriptions, setAiDescriptions] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState<string | null>(null);

  const generateAIDescription = async (video: Video) => {
    setIsGenerating(video.id);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a unique, high-authority, and engaging video description for a video titled "${video.title}" in the category "${video.category}". 
        The style should be strategic, intellectual, and "next-generation". 
        CRITICAL: You MUST include at least 3 clickable timestamps in the format "MM:SS - Description" (e.g., 00:00 - Introduction) that divide the content logically. 
        Keep the total length under 300 characters. No markdown, just plain text with timestamps.`,
      });

      if (response.text) {
        setAiDescriptions(prev => ({
          ...prev,
          [video.id]: response.text
        }));
      }
    } catch (error) {
      console.error("AI Generation failed:", error);
    } finally {
      setIsGenerating(null);
    }
  };

  // Load from local storage
  useEffect(() => {
    const liked = localStorage.getItem("likedVideos");
    const saved = localStorage.getItem("savedVideos");
    if (liked) setLikedVideos(new Set(JSON.parse(liked)));
    if (saved) setSavedVideos(new Set(JSON.parse(saved)));
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem("likedVideos", JSON.stringify(Array.from(likedVideos)));
  }, [likedVideos]);

  useEffect(() => {
    localStorage.setItem("savedVideos", JSON.stringify(Array.from(savedVideos)));
  }, [savedVideos]);

  const handlePlay = (video: Video, start?: number) => {
    setActiveVideo({ video, start });
  };

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedVideos(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedVideos(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleShare = (video: Video, e: React.MouseEvent) => {
    e.stopPropagation();
    if (sharingVideoId === video.id) {
      setSharingVideoId(null);
    } else {
      setSharingVideoId(video.id);
    }
  };

  const shareToPlatform = (platform: 'twitter' | 'linkedin' | 'facebook' | 'copy', video: Video) => {
    const url = window.location.href;
    const text = `Check out this intelligence briefing: ${video.title}`;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        setCopiedId(video.id);
        setTimeout(() => setCopiedId(null), 2000);
        break;
    }
    setSharingVideoId(null);
  };

  const categories = ["All", "Strategy", "Intelligence", "Laboratory", "Production"];

  const featuredVideo = useMemo(() => videos.find(v => v.isFeatured), []);
  
  const filteredVideos = useMemo(() => {
    let result = videos.filter(video => {
      const matchesCategory = selectedCategory === "All" || video.category === selectedCategory;
      const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            video.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch && !video.isFeatured;
    });

    // Sorting logic
    result = [...result].sort((a, b) => {
      if (sortBy === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "duration") {
        // Simple duration parser for "MM:SS"
        const getSec = (s: string) => s.split(':').reduce((acc, time) => (60 * acc) + +time, 0);
        return getSec(b.duration) - getSec(a.duration);
      }
      return 0; 
    });

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  // Video Modal Player
  const closeModal = () => setActiveVideo(null);

  const skipToNext = () => {
    if (!activeVideo) return;
    
    // Find index in filtered videos
    const currentIndex = filteredVideos.findIndex(v => v.id === activeVideo.video.id);
    
    if (activeVideo.video.isFeatured) {
      // If skip from featured, go to first filtered
      if (filteredVideos.length > 0) handlePlay(filteredVideos[0]);
    } else if (currentIndex !== -1 && currentIndex < filteredVideos.length - 1) {
      // Go to next in list
      handlePlay(filteredVideos[currentIndex + 1]);
    } else if (currentIndex === filteredVideos.length - 1) {
      // Loop back to start or featured
      if (featuredVideo) handlePlay(featuredVideo);
      else if (filteredVideos.length > 0) handlePlay(filteredVideos[0]);
    }
  };

  // Helper to render description with clickable timestamps
  const renderDescription = (description: string, video: Video) => {
    const timestampRegex = /(\d{1,2}:\d{2})/g;
    const parts = description.split(timestampRegex);
    
    return parts.map((part, index) => {
      if (timestampRegex.test(part)) {
        const [mins, secs] = part.split(':').map(Number);
        const totalSeconds = mins * 60 + secs;
        
        return (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              handlePlay(video, totalSeconds);
            }}
            className="text-brand-yellow hover:text-white font-bold transition-colors underline decoration-brand-yellow/30 underline-offset-4 cursor-pointer"
          >
            {part}
          </button>
        );
      }
      return part;
    });
  };

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    if (activeVideo) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => window.removeEventListener("keydown", handleEsc);
  }, [activeVideo]);

  return (
    <div className="min-h-screen pt-20">
      {/* Featured Hero */}
      {featuredVideo && (
        <section className="relative h-[80vh] w-full overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={featuredVideo.thumbnail} 
              alt={featuredVideo.title}
              className="w-full h-full object-cover opacity-60 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-transparent to-transparent" />
          </div>

          <div className="relative h-full container-custom flex flex-col justify-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="flex items-center space-x-2 px-3 py-1 bg-brand-saffron/20 border border-brand-saffron/30 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-brand-saffron">
                  <Radio size={12} className="animate-pulse" />
                  <span>Featured Briefing</span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{featuredVideo.duration} • {featuredVideo.category}</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6 tracking-tighter leading-none">
                {featuredVideo.title}
              </h1>
              
              <p className="text-lg text-white/60 mb-10 leading-relaxed line-clamp-3 md:line-clamp-none">
                {renderDescription(aiDescriptions[featuredVideo.id] || featuredVideo.description, featuredVideo)}
              </p>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => handlePlay(featuredVideo)}
                  className="btn-primary px-10 py-5 flex items-center space-x-3"
                >
                  <Play size={20} fill="currentColor" />
                  <span>Stream Now</span>
                </button>
                <button 
                  onClick={() => generateAIDescription(featuredVideo)}
                  disabled={isGenerating === featuredVideo.id}
                  className="px-8 py-5 bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow font-black uppercase tracking-widest text-[10px] hover:bg-brand-yellow/20 transition-all flex items-center space-x-3 disabled:opacity-50"
                >
                  {isGenerating === featuredVideo.id ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                  <span>{aiDescriptions[featuredVideo.id] ? "Regenerate Intelligence" : "AI Briefing"}</span>
                </button>
                <button 
                  onClick={(e) => toggleLike(featuredVideo.id, e)}
                  className={`p-5 border border-white/10 transition-all flex items-center justify-center ${likedVideos.has(featuredVideo.id) ? "bg-brand-saffron/20 text-brand-saffron border-brand-saffron/50" : "bg-white/5 text-white/40 hover:bg-white/10"}`}
                >
                  <Heart size={20} fill={likedVideos.has(featuredVideo.id) ? "currentColor" : "none"} />
                </button>
                <button 
                  onClick={(e) => toggleSave(featuredVideo.id, e)}
                  className={`p-5 border border-white/10 transition-all flex items-center justify-center ${savedVideos.has(featuredVideo.id) ? "bg-brand-yellow/20 text-brand-yellow border-brand-yellow/50" : "bg-white/5 text-white/40 hover:bg-white/10"}`}
                >
                  <Bookmark size={20} fill={savedVideos.has(featuredVideo.id) ? "currentColor" : "none"} />
                </button>
                <div className="relative">
                  <button 
                    onClick={(e) => handleShare(featuredVideo, e)}
                    className={`p-5 border border-white/10 transition-all flex items-center justify-center ${sharingVideoId === featuredVideo.id ? "bg-brand-blue/20 text-brand-blue border-brand-blue/50" : "bg-white/5 text-white/40 hover:bg-white/10"}`}
                  >
                    <Share2 size={20} />
                  </button>
                  <AnimatePresence>
                    {sharingVideoId === featuredVideo.id && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                        className="absolute bottom-full left-0 mb-4 bg-brand-black border border-white/10 rounded-xl p-2 flex flex-col space-y-1 shadow-2xl z-50 w-48"
                      >
                        <button onClick={() => shareToPlatform('twitter', featuredVideo)} className="flex items-center space-x-3 w-full p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                          <Twitter size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Share on X</span>
                        </button>
                        <button onClick={() => shareToPlatform('linkedin', featuredVideo)} className="flex items-center space-x-3 w-full p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                          <Linkedin size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">LinkedIn</span>
                        </button>
                        <button onClick={() => shareToPlatform('facebook', featuredVideo)} className="flex items-center space-x-3 w-full p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                          <Facebook size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Facebook</span>
                        </button>
                        <button onClick={() => shareToPlatform('copy', featuredVideo)} className="flex items-center justify-between w-full p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white border-t border-white/5 mt-1">
                          <div className="flex items-center space-x-3">
                            <LinkIcon size={14} />
                            <span className="text-[10px] font-black uppercase tracking-widest">Copy Link</span>
                          </div>
                          {copiedId === featuredVideo.id && <Check size={12} className="text-green-500" />}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <button className="px-8 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all flex items-center space-x-3">
                  <Info size={18} />
                  <span>Intelligence Specs</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <section className="sticky top-20 z-40 bg-brand-black/95 backdrop-blur-xl border-b border-white/10 py-6">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap ${
                  selectedCategory === cat 
                    ? "bg-brand-yellow text-brand-black" 
                    : "text-white/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
            <input 
              type="text" 
              placeholder="Query Archive..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-yellow/50 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-24 container-custom">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h2 className="text-2xl font-display font-black text-white uppercase tracking-tight">Intelligence Archive</h2>
            <p className="text-[10px] font-black uppercase tracking-widest text-brand-yellow mt-1">Sourced from the lab nodes</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Sort By:</span>
            <div className="flex bg-white/5 border border-white/10 p-1 rounded-lg">
              <button 
                onClick={() => setSortBy("latest")}
                className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest transition-all rounded ${sortBy === "latest" ? "bg-brand-yellow text-brand-black" : "text-white/40 hover:text-white"}`}
              >
                Latest
              </button>
              <button 
                onClick={() => setSortBy("duration")}
                className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest transition-all rounded ${sortBy === "duration" ? "bg-brand-yellow text-brand-black" : "text-white/40 hover:text-white"}`}
              >
                Duration
              </button>
              <button 
                onClick={() => setSortBy("alphabetical")}
                className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest transition-all rounded ${sortBy === "alphabetical" ? "bg-brand-yellow text-brand-black" : "text-white/40 hover:text-white"}`}
              >
                A-Z
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredVideos.map((video, i) => (
              <motion.div
                key={video.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group cursor-pointer"
                onClick={() => handlePlay(video)}
              >
                <div className="relative aspect-video overflow-hidden border border-white/5 bg-white/5">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors" />
                  
                  <div className="absolute top-4 right-4 flex flex-col space-y-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
                    <button 
                      onClick={(e) => { e.stopPropagation(); generateAIDescription(video); }}
                      disabled={isGenerating === video.id}
                      className="p-2 backdrop-blur-md border border-white/10 rounded-md bg-brand-blue/60 text-white hover:bg-brand-blue hover:text-white transition-all disabled:opacity-50"
                      title="Generate AI Description"
                    >
                      {isGenerating === video.id ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    </button>
                    <button 
                      onClick={(e) => toggleLike(video.id, e)}
                      className={`p-2 backdrop-blur-md border border-white/10 rounded-md transition-all ${likedVideos.has(video.id) ? "bg-brand-saffron text-white" : "bg-brand-black/60 text-white/60 hover:text-white"}`}
                    >
                      <Heart size={14} fill={likedVideos.has(video.id) ? "currentColor" : "none"} />
                    </button>
                    <button 
                      onClick={(e) => toggleSave(video.id, e)}
                      className={`p-2 backdrop-blur-md border border-white/10 rounded-md transition-all ${savedVideos.has(video.id) ? "bg-brand-yellow text-brand-black" : "bg-brand-black/60 text-white/60 hover:text-white"}`}
                    >
                      <Bookmark size={14} fill={savedVideos.has(video.id) ? "currentColor" : "none"} />
                    </button>
                  </div>
                  
                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-brand-yellow text-brand-black rounded-full flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col space-y-2">
                    <span className="px-2 py-1 bg-brand-black/60 backdrop-blur-md rounded-md text-[8px] font-black uppercase tracking-widest text-white">
                      {video.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="px-2 py-1 bg-brand-black/80 backdrop-blur-md rounded-md text-[8px] font-black uppercase tracking-widest text-white/80">
                      {video.duration}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[8px] font-black uppercase tracking-widest text-brand-yellow">{video.publishedAt}</span>
                    <div className="relative">
                      <button 
                        onClick={(e) => handleShare(video, e)}
                        className={`transition-colors ${sharingVideoId === video.id ? "text-brand-blue" : "text-white/20 hover:text-white"}`}
                      >
                        <Share2 size={14} />
                      </button>
                      <AnimatePresence>
                        {sharingVideoId === video.id && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                            className="absolute bottom-full right-0 mb-4 bg-brand-black border border-white/10 rounded-xl p-1 flex flex-col space-y-1 shadow-2xl z-50 w-40"
                          >
                            <button onClick={() => shareToPlatform('twitter', video)} className="flex items-center space-x-2 w-full p-2 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                              <Twitter size={12} />
                              <span className="text-[8px] font-black uppercase tracking-widest">X</span>
                            </button>
                            <button onClick={() => shareToPlatform('linkedin', video)} className="flex items-center space-x-2 w-full p-2 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                              <Linkedin size={12} />
                              <span className="text-[8px] font-black uppercase tracking-widest">LinkedIn</span>
                            </button>
                            <button onClick={() => shareToPlatform('facebook', video)} className="flex items-center space-x-2 w-full p-2 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                              <Facebook size={12} />
                              <span className="text-[8px] font-black uppercase tracking-widest">Facebook</span>
                            </button>
                            <button onClick={() => shareToPlatform('copy', video)} className="flex items-center justify-between w-full p-2 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white border-t border-white/5 mt-1">
                              <div className="flex items-center space-x-2">
                                <LinkIcon size={12} />
                                <span className="text-[8px] font-black uppercase tracking-widest">Copy</span>
                              </div>
                              {copiedId === video.id && <Check size={10} className="text-green-500" />}
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  <div className="flex items-start justify-between mb-4 mt-2">
                    <div className="flex-grow">
                      <h3 className="text-lg font-display font-black text-white leading-tight group-hover:text-brand-yellow transition-colors line-clamp-2 mb-2">
                        {video.title}
                      </h3>
                      <div className="pr-4">
                        <p className="text-[10px] text-white/40 line-clamp-3 leading-relaxed mb-4">
                          {renderDescription(aiDescriptions[video.id] || video.description, video)}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); generateAIDescription(video); }}
                      disabled={isGenerating === video.id}
                      className="flex-shrink-0 p-3 bg-white/5 border border-white/10 rounded-xl text-brand-yellow hover:bg-brand-yellow hover:text-brand-black transition-all disabled:opacity-50 group/ai"
                      title="Generate AI Briefing"
                    >
                      {isGenerating === video.id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Sparkles size={16} className="group-hover/ai:scale-110 transition-transform" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredVideos.length === 0 && (
          <div className="py-32 text-center">
            <Radio size={48} className="text-white/10 mx-auto mb-6" />
            <h3 className="text-xl font-display font-medium text-white/40 italic">No intelligence matching your search parameters.</h3>
            <button 
              onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
              className="mt-6 text-brand-yellow text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors"
            >
              Reset Frequency
            </button>
          </div>
        )}
      </section>

      {/* Newsletter / CTA */}
      <section className="py-32 border-t border-white/5 bg-brand-black">
        <div className="container-custom max-w-4xl text-center">
          <Zap size={48} className="text-brand-yellow mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter uppercase mb-6">
            Access the <span className="text-brand-saffron">Restricted Feed.</span>
          </h2>
          <p className="text-lg text-white/60 mb-12">
            Some intelligence is too volatile for public nodes. Join our primary uplink for exclusive strategies and laboratory updates.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <input 
              type="email" 
              placeholder="ENCRYPTED_EMAIL"
              className="w-full sm:w-80 bg-white/5 border border-white/10 px-8 py-5 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-saffron transition-colors"
            />
            <button className="btn-primary w-full sm:w-auto px-12 py-5 text-xs">Establish Auth</button>
          </div>
        </div>
      </section>

      {/* Video Modal Player */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-black/95 backdrop-blur-2xl cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-video bg-black shadow-2xl rounded-2xl overflow-hidden border border-white/10 cursor-default"
            >
              <button 
                onClick={closeModal}
                className="absolute top-6 right-6 z-10 p-3 bg-brand-black/60 text-white hover:bg-brand-saffron transition-all rounded-full"
              >
                <X size={20} />
              </button>

              <button 
                onClick={(e) => { e.stopPropagation(); skipToNext(); }}
                className="absolute top-6 right-20 z-10 px-4 py-2 bg-brand-black/60 text-white hover:bg-brand-yellow hover:text-brand-black transition-all rounded-full flex items-center space-x-2 border border-white/10 group"
              >
                <span className="text-[9px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Next Signal</span>
                <SkipForward size={18} />
              </button>

              <div className="absolute top-6 right-52 z-10">
                <button 
                  onClick={(e) => handleShare(activeVideo.video, e)}
                  className={`p-3 bg-brand-black/60 backdrop-blur-md border border-white/10 rounded-full transition-all flex items-center justify-center ${sharingVideoId === activeVideo.video.id ? "text-brand-blue" : "text-white/60 hover:text-white"}`}
                >
                  <Share2 size={18} />
                </button>
                <AnimatePresence>
                  {sharingVideoId === activeVideo.video.id && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      className="absolute top-full right-0 mt-3 bg-brand-black border border-white/10 rounded-xl p-2 flex flex-col space-y-1 shadow-2xl z-50 w-48"
                    >
                      <button onClick={() => shareToPlatform('twitter', activeVideo.video)} className="flex items-center space-x-3 w-full p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                        <Twitter size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Share on X</span>
                      </button>
                      <button onClick={() => shareToPlatform('linkedin', activeVideo.video)} className="flex items-center space-x-3 w-full p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                        <Linkedin size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">LinkedIn</span>
                      </button>
                      <button onClick={() => shareToPlatform('facebook', activeVideo.video)} className="flex items-center space-x-3 w-full p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white">
                        <Facebook size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Facebook</span>
                      </button>
                      <button onClick={() => shareToPlatform('copy', activeVideo.video)} className="flex items-center justify-between w-full p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white border-t border-white/5 mt-1">
                        <div className="flex items-center space-x-3">
                          <LinkIcon size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Copy Link</span>
                        </div>
                        {copiedId === activeVideo.video.id && <Check size={12} className="text-green-500" />}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <iframe
                src={`${activeVideo.video.videoUrl}?autoplay=1${activeVideo.start ? `&start=${activeVideo.start}` : ""}`}
                title={activeVideo.video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-brand-black via-brand-black/90 to-transparent">
                <div className="flex items-center justify-between items-end gap-6">
                  <div className="flex-grow">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">{activeVideo.video.category}</span>
                      <span className="text-white/20">•</span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{activeVideo.video.duration}</span>
                    </div>
                    <h3 className="text-2xl font-display font-black text-white mb-3">{activeVideo.video.title}</h3>
                    <p className="text-sm text-white/60 line-clamp-2 max-w-3xl">
                      {renderDescription(aiDescriptions[activeVideo.video.id] || activeVideo.video.description, activeVideo.video)}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <button 
                      onClick={() => generateAIDescription(activeVideo.video)}
                      disabled={isGenerating === activeVideo.video.id}
                      className="p-4 bg-brand-yellow text-brand-black rounded-xl hover:bg-white transition-all shadow-xl disabled:opacity-50"
                      title="AI Regenerate Briefing"
                    >
                      {isGenerating === activeVideo.video.id ? <Loader2 size={24} className="animate-spin" /> : <Sparkles size={24} />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
