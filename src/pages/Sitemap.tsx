import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SitemapPage() {
  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Academy", href: "/academy" },
    { name: "Community", href: "/community" },
    { name: "News", href: "/news" },
    { name: "Events", href: "/events" },
    { name: "About", href: "/about" },
    { name: "Book Consultation", href: "/book" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-10 tracking-tighter">
        SITE<span className="text-brand-yellow">MAP</span>
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            className="glass-card p-6 flex items-center justify-between group hover:border-brand-yellow/50 transition-all"
          >
            <span className="text-lg font-display font-bold group-hover:text-brand-yellow transition-colors">
              {link.name}
            </span>
            <ArrowRight size={20} className="text-brand-yellow group-hover:translate-x-2 transition-transform" />
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
