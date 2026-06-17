import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, Bookmark, Heart, Play, Share2, Trash2, Clock, Zap, Settings, LogOut, ChevronRight, X, SkipForward } from "lucide-react";
import { Video, videos } from "./Broadcast";

export default function ProfilePage() {
  const [savedVideoIds, setSavedVideoIds] = useState<Set<string>>(new Set());
  const [likedVideoIds, setLikedVideoIds] = useState<Set<string>>(new Set());
  const [activeVideo, setActiveVideo] = useState<{ video: Video, start?: number } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("savedVideos");
    const liked = localStorage.getItem("likedVideos");
    if (saved) setSavedVideoIds(new Set(JSON.parse(saved)));
    if (liked) setLikedVideoIds(new Set(JSON.parse(liked)));
  }, []);

  const savedVideos = useMemo(() => {
    return videos.filter(v => savedVideoIds.has(v.id));
  }, [savedVideoIds]);

  const likedVideosList = useMemo(() => {
    return videos.filter(v => likedVideoIds.has(v.id));
  }, [likedVideoIds]);

  const removeSavedVideo = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = new Set(savedVideoIds);
    next.delete(id);
    setSavedVideoIds(next);
    localStorage.setItem("savedVideos", JSON.stringify(Array.from(next)));
  };

  const handlePlay = (video: Video, start?: number) => {
    setActiveVideo({ video, start });
  };

  const closeModal = () => setActiveVideo(null);

  const skipToNext = () => {
    if (!activeVideo) return;
    const currentIndex = savedVideos.findIndex(v => v.id === activeVideo.video.id);
    if (currentIndex !== -1 && currentIndex < savedVideos.length - 1) {
      handlePlay(savedVideos[currentIndex + 1]);
    } else if (savedVideos.length > 0) {
      handlePlay(savedVideos[0]);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-black">
      <div className="container-custom max-w-6xl">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16 pb-12 border-b border-white/5">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center border-4 border-white/10 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-black text-white tracking-tighter uppercase mb-1">
                Strategic <span className="text-brand-yellow">Operator</span>
              </h1>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-4">Node ID: 587585540651</p>
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[8px] font-black uppercase tracking-widest text-brand-yellow">Elite Member</span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[8px] font-black uppercase tracking-widest text-white/40">Lab Status: Active</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="p-4 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all">
              <Settings size={20} />
            </button>
            <button className="p-4 bg-white/5 border border-white/10 rounded-xl text-red-500/60 hover:text-red-500 hover:bg-red-500/10 transition-all">
              <LogOut size={20} />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { label: "Signals Saved", value: savedVideos.length, icon: Bookmark },
            { label: "Interactions", value: likedVideoIds.size, icon: Heart },
            { label: "Lab Hours", value: "124.5", icon: Clock },
            { label: "Intelligence Rank", value: "Tier 1", icon: Zap },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <stat.icon size={20} className="text-brand-yellow" />
                <span className="text-[8px] font-black uppercase tracking-widest text-white/20">Metric_{i+1}</span>
              </div>
              <p className="text-3xl font-display font-black text-white">{stat.value}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Section: Watch Later */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center space-x-4">
              <Bookmark className="text-brand-yellow" size={24} />
              <h2 className="text-2xl font-display font-black text-white uppercase tracking-tight">Watch Later Archive</h2>
            </div>
            <div className="h-px flex-grow bg-white/10 mx-12 hidden md:block" />
            <div className="text-[10px] font-black uppercase tracking-widest text-white/40">
              {savedVideos.length} Saved Signals
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {savedVideos.map((video, i) => (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => handlePlay(video)}
                >
                  <div className="relative aspect-video overflow-hidden border border-white/5 bg-white/5 rounded-xl">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-brand-yellow text-brand-black rounded-full flex items-center justify-center shadow-2xl">
                        <Play size={20} fill="currentColor" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <button 
                        onClick={(e) => removeSavedVideo(video.id, e)}
                        className="p-2 bg-brand-black/60 backdrop-blur-md text-white/60 hover:text-red-500 hover:bg-white transition-all rounded-lg"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <span className="px-2 py-1 bg-brand-black/80 backdrop-blur-md rounded-md text-[8px] font-black uppercase tracking-widest text-white/80">
                        {video.duration}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[8px] font-black uppercase tracking-widest text-brand-yellow">{video.category}</span>
                      <span className="text-[8px] font-black uppercase tracking-widest text-white/40">{video.publishedAt}</span>
                    </div>
                    <h3 className="text-lg font-display font-black text-white leading-tight group-hover:text-brand-yellow transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {savedVideos.length === 0 && (
            <div className="py-24 text-center bg-white/2 border border-dashed border-white/10 rounded-3xl">
              <Bookmark size={48} className="text-white/10 mx-auto mb-6" />
              <h3 className="text-xl font-display font-medium text-white/40 italic">No signals currently queued in archive.</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/20 mt-2 italic">Capture data from the broadcast feed.</p>
            </div>
          )}
        </section>
      </div>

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

              <iframe
                src={`${activeVideo.video.videoUrl}?autoplay=1${activeVideo.start ? `&start=${activeVideo.start}` : ""}`}
                title={activeVideo.video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent pointer-events-none">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">{activeVideo.video.category}</span>
                  <span className="text-white/20">•</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{activeVideo.video.duration}</span>
                </div>
                <h3 className="text-2xl font-display font-black text-white">{activeVideo.video.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
