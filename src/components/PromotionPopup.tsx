import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Zap, Bell, ArrowRight, Gift, Users, Newspaper, Camera, Layout, Briefcase, Star } from "lucide-react";
import { Link } from "react-router-dom";

const ADS = [
  {
    title: "Membership is Coming",
    desc: "The Visibility Lab is evolving. Get early bird access to our elite community.",
    cta: "Join Waitlist",
    link: "/visibility-lab",
    icon: <Users className="text-brand-yellow" size={24} />
  },
  {
    title: "Free Strategy Tip",
    desc: "Stop selling features. Start selling transformations. Your clients buy the 'after' state.",
    cta: "Read Insights",
    link: "/visibility-lab",
    icon: <Zap className="text-brand-yellow" size={24} />
  },
  {
    title: "Upcoming Masterclass",
    desc: "Learn the 'Viral Mechanics' of high-authority personal brands. Limited seats.",
    cta: "Secure Spot",
    link: "/academy",
    icon: <Bell className="text-brand-yellow" size={24} />
  },
  {
    title: "New Digital Asset",
    desc: "The 'Influence Blueprint' is now available in the marketplace. Scale your brand.",
    cta: "Shop Now",
    link: "/marketplace",
    icon: <Gift className="text-brand-yellow" size={24} />
  },
  {
    title: "Latest News",
    desc: "Harry Krown Media expands to global markets. Read about our new strategic partnerships.",
    cta: "Read News",
    link: "/news",
    icon: <Newspaper className="text-brand-yellow" size={24} />
  },
  {
    title: "Marketplace: Sell With Us",
    desc: "Have a high-value digital asset? Partner with us to reach a global audience of strategists.",
    cta: "Partner Now",
    link: "/marketplace",
    icon: <Briefcase className="text-brand-yellow" size={24} />
  },
  {
    title: "Get Featured",
    desc: "Want to be seen by thousands? Apply to get featured on our high-authority ground page.",
    cta: "Apply Now",
    link: "/services/pr",
    icon: <Star className="text-brand-yellow" size={24} />
  },
  {
    title: "Build Your Team",
    desc: "Let us help you recruit and train a world-class media team for your organization.",
    cta: "Learn More",
    link: "/services",
    icon: <Users className="text-brand-yellow" size={24} />
  },
  {
    title: "Social Media Growth",
    desc: "Stop posting randomly. Let us build your high-conversion social media ecosystem.",
    cta: "Get Started",
    link: "/services/social-media",
    icon: <Layout className="text-brand-yellow" size={24} />
  },
  {
    title: "Professional Video Editing",
    desc: "Cinematic, high-retention video editing that turns viewers into loyal followers from $1,800/mo.",
    cta: "View Promotions",
    link: "/promotions",
    icon: <Camera className="text-brand-yellow" size={24} />
  }
];

export const PromotionPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  useEffect(() => {
    // Show initial popup after 3 seconds
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    // Rotate ads every 10 seconds
    const rotationInterval = setInterval(() => {
      setCurrentAdIndex((prev) => (prev + 1) % ADS.length);
    }, 10000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(rotationInterval);
    };
  }, []);

  if (!isVisible) return null;

  const currentAd = ADS[currentAdIndex];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentAdIndex}
        initial={{ y: 100, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 100, opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.5 }}
        className="fixed bottom-8 right-8 z-50 max-w-sm w-full"
      >
        <div className="bg-brand-gray border border-brand-yellow/30 p-8 shadow-2xl relative overflow-hidden group">
          {/* Background Accent */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-yellow/5 rounded-full blur-3xl group-hover:bg-brand-yellow/10 transition-all duration-500" />
          
          <button 
            onClick={() => setIsVisible(false)}
            className="absolute top-4 right-4 text-white/20 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex items-start gap-6">
            <div className="p-3 bg-brand-black border border-white/10 shrink-0">
              {currentAd.icon}
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-display font-black uppercase tracking-tighter text-brand-yellow">
                {currentAd.title}
              </h4>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                {currentAd.desc}
              </p>
              <Link 
                to={currentAd.link}
                onClick={() => setIsVisible(false)}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-brand-yellow transition-colors group/link"
              >
                <span>{currentAd.cta}</span>
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
