import { ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin, LogIn, LogOut, User as UserIcon } from "lucide-react";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useAuth } from "../contexts/AuthContext";
import { signInWithGoogle, logout } from "../firebase";
import { DynamicBackground } from "./DynamicBackground";

import { db, handleFirestoreError, OperationType } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Academy", href: "/academy" },
    { name: "Marketplace", href: "/marketplace" },
    { name: "Speaking", href: "/speaking" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex flex-col items-start group py-1">
            <motion.div
              className="flex flex-col items-start"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-xl font-display font-black text-white tracking-tighter uppercase leading-none">
                HarryKrown<span className="text-brand-saffron">.</span>
              </span>
              <span className="text-[10px] font-sans font-extrabold uppercase tracking-[0.1em] text-brand-yellow leading-none mt-1 group-hover:text-white transition-colors">
                LAB OF AUTHORITY
              </span>
            </motion.div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center lg:space-x-4 xl:space-x-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    "text-[9px] font-black uppercase lg:tracking-[0.1em] xl:tracking-[0.3em] transition-all hover:text-brand-yellow whitespace-nowrap",
                    isActive ? "text-brand-yellow border-b border-brand-yellow pb-1" : "text-white/40"
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="h-4 w-px bg-white/10 hidden xl:block" />

            {/* Social Links */}
            <div className="hidden xl:flex items-center space-x-4 px-2">
              <a href="https://instagram.com/harrykrown" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-saffron transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://twitter.com/harrykrown" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-saffron transition-colors">
                <Twitter size={16} />
              </a>
              <a href="https://facebook.com/harrykrown" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-saffron transition-colors">
                <Facebook size={16} />
              </a>
            </div>

            <div className="h-4 w-px bg-white/10 hidden xl:block" />
            
            {user ? (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => logout()}
                  className="text-white/40 hover:text-brand-saffron transition-colors"
                >
                  <LogOut size={18} />
                </button>
                <Link to="/profile" className="w-8 h-8 flex items-center justify-center bg-brand-yellow text-brand-black font-bold text-xs ring-1 ring-white/10 hover:scale-110 transition-transform">
                  {user.displayName?.charAt(0) || "U"}
                </Link>
              </div>
            ) : (
              <button 
                onClick={() => signInWithGoogle()}
                className="text-white/40 hover:text-brand-saffron transition-colors flex items-center space-x-2"
              >
                <LogIn size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">Login</span>
              </button>
            )}

            <Link to="/book" className="btn-primary py-3 px-8 text-xs">
              Book Audit
            </Link>
          </div>

          {/* Mobile Menu Button & CTA */}
          <div className="flex lg:hidden items-center space-x-4">
            <Link to="/book" className="btn-primary py-2 px-4 text-[10px]">
              Book Audit
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-brand-black/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-12 space-y-8">
              <div className="flex flex-col space-y-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "block py-3 text-2xl font-display font-black uppercase tracking-tighter transition-all",
                          isActive ? "text-brand-yellow" : "text-white/60 hover:text-white"
                        )
                      }
                    >
                      {link.name}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
              
              {/* Mobile Auth */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-8 border-t border-white/10"
              >
                {user ? (
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 flex items-center justify-center bg-brand-yellow text-brand-black font-black text-sm rounded-xl">
                        {user.displayName?.charAt(0) || "U"}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white text-sm font-display font-black uppercase tracking-tighter leading-none mb-1">{user.displayName}</span>
                        <span className="text-[8px] text-white/40 uppercase tracking-[0.2em] font-black">Authorized Member</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => { logout(); setIsOpen(false); }}
                      className="p-3 text-white/40 hover:text-brand-saffron transition-colors"
                    >
                      <LogOut size={20} />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => { signInWithGoogle(); setIsOpen(false); }}
                    className="w-full flex items-center justify-center space-x-4 py-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
                  >
                    <LogIn size={20} className="text-brand-yellow" />
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-white">Login to Authority Hub</span>
                  </button>
                )}
              </motion.div>

              <div className="flex flex-col space-y-8 pt-8 border-t border-white/10">
                <div className="flex justify-center space-x-12">
                  <a href="https://instagram.com/harrykrown" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-saffron transition-colors">
                    <Instagram size={24} />
                  </a>
                  <a href="https://twitter.com/harrykrown" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-saffron transition-colors">
                    <Twitter size={24} />
                  </a>
                  <a href="https://facebook.com/harrykrown" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-saffron transition-colors">
                    <Facebook size={24} />
                  </a>
                </div>

                <Link
                  to="/book"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full py-5 text-sm"
                >
                  Book Priority Audit
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  const { user } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setSubscribed(true);
        setEmail("");
      } else {
        throw new Error(data.message || "Failed to subscribe");
      }
    } catch (error) {
      console.error("Newsletter error:", error);
      alert(error instanceof Error ? error.message : "Subscription failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-brand-black border-t border-white/10 pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="mb-24 border-b border-white/5 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-display font-black uppercase tracking-tighter text-white mb-4">
                Sync with the <span className="text-brand-saffron">Outer Circle.</span>
              </h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40 max-w-sm">
                Register your encrypted channel to receive high-level strategic intelligence and laboratory updates.
              </p>
            </div>
            <div>
              {subscribed ? (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center space-x-4 text-brand-yellow"
                >
                  <Mail size={24} />
                  <span className="text-sm font-black uppercase tracking-widest">Uplink Established. Check your channel.</span>
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ENCRYPTED_EMAIL"
                    className="flex-grow bg-white/5 border border-white/10 px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-saffron transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary px-12 py-4 h-auto text-xs whitespace-nowrap"
                  >
                    {loading ? "CALIBRATING..." : "INITIATE UPLINK"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1">
            <Link to="/" className="flex flex-col items-start mb-8 group pl-1">
              <motion.div
                className="flex flex-col items-start"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-2xl font-display font-black text-white tracking-tighter uppercase leading-none">
                  HarryKrown<span className="text-brand-saffron">.</span>
                </span>
                <span className="text-xs font-sans font-extrabold uppercase tracking-[0.1em] text-brand-yellow transition-colors group-hover:text-white mt-1.5 flex items-center">
                  LAB OF AUTHORITY
                </span>
              </motion.div>
            </Link>
            <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-8 leading-[1.8] max-w-[200px]">
              ENGINEERING THE NEXT 20 YEARS OF GLOBAL INFLUENCE.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 border border-white/10 flex items-center justify-center hover:bg-brand-saffron hover:text-white transition-all">
                <Instagram size={14} />
              </a>
              <a href="#" className="w-8 h-8 border border-white/10 flex items-center justify-center hover:bg-brand-saffron hover:text-white transition-all">
                <Twitter size={14} />
              </a>
              <a href="#" className="w-8 h-8 border border-white/10 flex items-center justify-center hover:bg-brand-saffron hover:text-white transition-all">
                <Youtube size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-8 text-left">Services</h4>
            <ul className="space-y-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/60 text-left">
              <li><Link to="/services/pr" className="hover:text-brand-saffron transition-colors">Strategic PR</Link></li>
              <li><Link to="/services/social-media" className="hover:text-brand-saffron transition-colors">Social Systems</Link></li>
              <li><Link to="/services/video" className="hover:text-brand-saffron transition-colors">Video Assets</Link></li>
              <li><Link to="/services/event-coverage" className="hover:text-brand-saffron transition-colors text-brand-yellow">Event Coverage</Link></li>
              <li><Link to="/promotions" className="hover:text-brand-saffron transition-colors text-brand-saffron">Promotions</Link></li>
              <li><Link to="/marketplace" className="hover:text-brand-saffron transition-colors">Marketplace</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-8 text-left">Academy & Intel</h4>
            <ul className="space-y-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/60 text-left">
              <li><Link to="/academy" className="hover:text-brand-saffron transition-colors text-brand-yellow">Lab Academy</Link></li>
              <li><Link to="/academy" className="hover:text-brand-saffron transition-colors">Team Training</Link></li>
              <li><Link to="/broadcast" className="hover:text-brand-saffron transition-colors">Broadcast</Link></li>
              <li><Link to="/profile" className="hover:text-brand-saffron transition-colors">Personal Archive</Link></li>
              <li><Link to="/onboarding" className="hover:text-brand-saffron transition-colors">Onboarding</Link></li>
              <li><Link to="/news" className="hover:text-brand-saffron transition-colors">Insights</Link></li>
              <li><Link to="/registry" className="hover:text-brand-saffron transition-colors">Registry</Link></li>
              <li><Link to="/visibility-lab" className="hover:text-brand-saffron transition-colors">Lab Access</Link></li>
              {(user?.email === "harrykrownmedia@gmail.com" || user?.email === "admin@harrykrown.com") && (
                <li><Link to="/registry" className="pt-4 mt-4 border-t border-white/10 block text-brand-saffron">Admin Panel</Link></li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-8">Contact</h4>
            <ul className="space-y-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/60">
              <li className="flex items-start space-x-3">
                <MapPin size={12} className="text-brand-saffron shrink-0" />
                <span>Locations: London / Lagos</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={12} className="text-brand-saffron shrink-0" />
                <span>hq@harrykrown.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={12} className="text-brand-saffron shrink-0" />
                <span>By Referral Only</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/20">
          <p>© {new Date().getFullYear()} LAB OF AUTHORITY. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-12 mt-6 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col relative bg-brand-black">
      <DynamicBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
