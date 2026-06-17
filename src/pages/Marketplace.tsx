import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Lock,
  CreditCard,
  Building2,
  Smartphone,
  ChevronDown,
  ChevronUp,
  Gift,
  Globe,
  Target
} from "lucide-react";
import { QuoteSection } from "../components/QuoteSection";
import { AdviceSection } from "../components/AdviceSection";

const products = [
  {
    id: 1,
    name: "The Authority Axis",
    price: "$29.99",
    category: "Books",
    seller: "HarryKrown",
    sales: 4500,
    rating: 5.0,
    stock: 42,
    shipping: "Free Global",
    node: "London Alpha",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
    desc: "A 400-page manifesto on command and influence in the digital age."
  },
  {
    id: 2,
    name: "Dominion Mandate",
    price: "$14.99",
    category: "Sermons",
    seller: "Rev. David Okoro",
    sales: 12000,
    rating: 4.9,
    stock: 156,
    shipping: "Express Digital",
    node: "Lagos Gamma",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
    desc: "A 4-part sermon series on reclaiming your spiritual and social authority."
  },
  {
    id: 3,
    name: "The Lab Podcast: Vol 1",
    price: "Free",
    category: "Podcasts",
    seller: "HarryKrown",
    sales: 85000,
    rating: 4.8,
    stock: "Unlimited",
    shipping: "Instant Access",
    node: "Global CDN",
    image: "https://images.unsplash.com/photo-1478737270239-2fccd2c7fd94?auto=format&fit=crop&q=80&w=800",
    desc: "Unfiltered conversations with the world's most influential minds."
  },
  {
    id: 4,
    name: "Influence Blueprint",
    price: "$199",
    category: "Templates",
    seller: "HarryKrown",
    sales: 1240,
    rating: 4.9,
    stock: 12,
    shipping: "Flash Delivery",
    node: "London Alpha",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800",
    desc: "The definitive guide to building a high-authority personal brand."
  },
  {
    id: 5,
    name: "Kingdom Wealth Protocol",
    price: "$49.99",
    category: "Books",
    seller: "Global Kingdom",
    sales: 5600,
    rating: 5.0,
    stock: 21,
    shipping: "Standard",
    node: "NYC Hub",
    image: "https://images.unsplash.com/photo-1504052434569-70ad58210444?auto=format&fit=crop&q=80&w=800",
    desc: "Strategic wealth accumulation based on biblical dominance principles."
  },
  {
    id: 6,
    name: "Atmosphere Shift: Live",
    price: "$9.99",
    category: "Sermons",
    seller: "Pastor James Lagos",
    sales: 22000,
    rating: 4.7,
    stock: 1200,
    shipping: "Instant Access",
    node: "Lagos Delta",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800",
    desc: "Capture the sound of authority from our Lagos conference."
  },
  {
    id: 7,
    name: "Authority Nodes 1.0",
    price: "$499",
    category: "Hardware",
    seller: "Lab Engineering",
    sales: 320,
    rating: 5.0,
    stock: 5,
    shipping: "FedEx International",
    node: "Global HQ",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    desc: "Physical encryption devices for secure transmission networks."
  },
  {
    id: 8,
    name: "Digital Evangelism Kit",
    price: "$79.99",
    category: "Templates",
    seller: "Media Missions",
    sales: 4100,
    rating: 4.8,
    stock: "Unlimited",
    shipping: "Free Download",
    node: "London Alpha",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    desc: "Complete social media assets for modern outreach projects."
  }
];

const broadcasts = [
  { id: 1, title: "Authority Live: Lagos Session", views: "12K", img: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800" },
  { id: 2, title: "The 20-Year Horizon: London Panel", views: "85K", img: "https://images.unsplash.com/photo-1478737270239-2fccd2c7fd94?auto=format&fit=crop&q=80&w=800" },
  { id: 3, title: "Kingdom Commerce 2026", views: "45K", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800" },
  { id: 4, title: "Extraction Protocols Explained", views: "200K", img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800" },
  { id: 5, title: "The Mastermind: Unfiltered", views: "30K", img: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800" }
];

const categories = ["All", "Books", "Sermons", "Podcasts", "Templates", "Hardware"];

const faqs = [
  {
    q: "HOW SOON WILL I GET ACCESS?",
    a: "Instantly. Once your payment is confirmed, you'll receive an email with your secure access link."
  },
  {
    q: "IS THERE A REFUND POLICY?",
    a: "Due to the digital nature of these assets, we don't offer refunds. We stand by the value of our work."
  },
  {
    q: "DO YOU SHIP INTERNATIONALLY?",
    a: "Yes. Physical products ship from our nearest hub (London, Lagos, or NYC) within 48 hours."
  }
];

export default function MarketplacePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-black text-brand-white"
    >
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 border-b border-white/10 overflow-hidden">
         <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-yellow/5 skew-x-12 translate-x-20" />
        <div className="container-custom relative z-10 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
            <div className="max-w-4xl">
              <h1 className="text-6xl md:text-8xl lg:text-11xl font-display font-black leading-[0.8] mb-8 tracking-tighter uppercase whitespace-pre-line">
                The <br />
                <span className="text-brand-yellow">Market.</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-tight font-light mb-8">
                Global commerce for people of authority. Books, sermons, and architecture for influence.
              </p>
              <div className="flex space-x-8">
                 <div className="flex flex-col">
                    <span className="text-3xl font-display font-black">2.4M</span>
                    <span className="text-[8px] font-black uppercase tracking-widest text-white/20">Daily Users</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-3xl font-display font-black">150+</span>
                    <span className="text-[8px] font-black uppercase tracking-widest text-white/20">Distributors Active</span>
                 </div>
              </div>
            </div>
            <div className="flex flex-col items-start lg:items-end space-y-6">
               <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 max-w-sm text-left">
                  <h3 className="text-2xl font-display font-black uppercase mb-4">Open Your Storefront</h3>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-8 leading-relaxed">Join the world's most elite marketplace. Promote and sell your products to our global audience.</p>
                  <button className="w-full bg-brand-yellow text-brand-black py-4 font-display font-black uppercase tracking-tighter hover:bg-white transition-colors">Apply for Store</button>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Broadcasting Scroll */}
      <section className="bg-brand-black border-b border-white/10 py-12">
        <div className="container-custom">
           <div className="flex items-center justify-between mb-8 px-4">
              <div className="flex items-center space-x-4">
                 <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-white/40">On Air: Worldwide Broadcasts</span>
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-brand-yellow hover:underline cursor-pointer">View All Feeds</span>
           </div>
           <div className="flex space-x-6 overflow-x-auto no-scrollbar pb-8 px-4">
              {broadcasts.map((b) => (
                <div key={b.id} className="min-w-[300px] group cursor-pointer">
                   <div className="aspect-video relative overflow-hidden mb-4 border border-white/10">
                      <img src={b.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                      <div className="absolute inset-0 bg-brand-black/20" />
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-2 py-1 text-[8px] font-black uppercase tracking-widest">
                         YouTube Feed
                      </div>
                      <div className="absolute bottom-4 right-4 bg-brand-yellow text-brand-black px-2 py-1 text-[8px] font-black uppercase tracking-widest flex items-center space-x-2">
                         <Globe size={10} />
                         <span>Live Now</span>
                      </div>
                   </div>
                   <h4 className="text-xs font-black uppercase tracking-widest group-hover:text-brand-yellow transition-colors mb-2">{b.title}</h4>
                   <p className="text-[8px] font-black uppercase tracking-widest text-white/20">{b.views} Global Listeners</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="bg-brand-black border-b border-white/10 sticky top-20 z-40 backdrop-blur-md bg-brand-black/80">
        <div className="container-custom">
          <div className="flex items-center space-x-12 overflow-x-auto py-6 no-scrollbar">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[8px] font-black uppercase tracking-[0.4em] transition-all whitespace-nowrap ${
                  activeCategory === cat ? "text-brand-yellow border-b-2 border-brand-yellow pb-2" : "text-white/30 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Assets Marquee */}
      <section className="bg-brand-yellow/10 border-y border-white/5 py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-infinite-scroll">
           {[...Array(10)].map((_, i) => (
             <div key={i} className="flex items-center space-x-12 mx-12">
                {products.map(p => (
                   <div key={p.id} className="flex items-center space-x-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/60">ACQUIRE:</span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">{p.name} — {p.price}</span>
                      <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full" />
                   </div>
                ))}
             </div>
           ))}
        </div>
      </section>

      <QuoteSection variant="dark" />

      {/* High-Traffic Grid */}
      <section className="py-20 lg:py-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-white/5 border border-white/5">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-brand-black group hover:bg-white transition-all duration-300 p-8 flex flex-col border border-white/5">
                <div className="aspect-[3/4] overflow-hidden mb-6 relative bg-brand-gray">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 flex flex-col space-y-2">
                    <span className="bg-brand-yellow text-brand-black text-[8px] font-black uppercase tracking-widest px-2 py-1 flex items-center gap-1">
                      <Zap size={8} /> {product.category}
                    </span>
                    <span className="bg-black/80 text-white text-[8px] font-black uppercase tracking-widest px-2 py-1 backdrop-blur-md">
                      Origin: {(product as any).node}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-brand-saffron text-white text-[8px] font-black uppercase tracking-widest px-2 py-1">
                     {(product as any).shipping}
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-brand-yellow group-hover:text-brand-black">
                    <Star size={10} className="fill-current" />
                    <span className="text-[10px] font-black">{product.rating}</span>
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-white/20 group-hover:text-brand-black/20">Stock: {(product as any).stock}</span>
                </div>

                <h3 className="text-2xl font-display font-black mb-3 transition-colors leading-none uppercase tracking-tighter text-white group-hover:text-brand-black text-left">
                  {product.name}
                </h3>
                
                <p className="text-[10px] uppercase font-bold tracking-widest text-white/40 group-hover:text-brand-black/40 mb-2 flex items-center justify-between text-left">
                   <span>BY {product.seller}</span>
                   {product.seller === "HarryKrown" && <ShieldCheck size={12} className="text-brand-yellow" />}
                </p>

                <p className="text-[10px] text-white/50 group-hover:text-brand-black/60 leading-relaxed mb-6 font-light line-clamp-3 uppercase tracking-tighter text-left">
                  {product.desc}
                </p>

                <div className="pt-6 border-t border-white/10 group-hover:border-brand-black/10 flex items-center justify-between mt-auto">
                  <div className="flex flex-col text-left">
                    <span className="text-2xl font-display font-black text-white group-hover:text-brand-black">{product.price}</span>
                    <span className="text-[8px] font-black text-brand-yellow uppercase">Verified Asset</span>
                  </div>
                  <button className="bg-brand-yellow/10 group-hover:bg-brand-black p-3 text-brand-yellow group-hover:text-white transition-colors">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion / "The Shelf" */}
      <section className="bg-white/5 border-y border-white/10 py-32 overflow-hidden">
        <div className="container-custom">
           <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="flex-1">
                 <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">The Global Shelf</h2>
                 <h3 className="text-5xl md:text-8xl font-display font-black leading-none uppercase tracking-tighter mb-8">Promote Your <br />Content.</h3>
                 <p className="text-xl text-white/60 mb-12 max-w-lg">Our marketplace handles thousands of daily transactions. List your books, sermons, or podcasts here to reach the Outer Circle.</p>
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
                 {[
                   { 
                     title: "Social Blitz", 
                     price: "$499", 
                     features: ["5 Strategic Posts", "3 High-End Videos", "Full Video Editing", "24hr Turnaround"],
                     icon: <Zap size={24} />
                   },
                   { 
                     title: "Authority PR", 
                     price: "$1,499", 
                     features: ["Global Distribution", "Podcast Placement", "10 Video Assets", "Brand Audit"],
                     icon: <Target size={24} />
                   }
                 ].map(plan => (
                   <div key={plan.title} className="bg-brand-black border border-white/10 p-10 hover:border-brand-yellow transition-all group">
                      <div className="text-brand-yellow mb-8">{plan.icon}</div>
                      <h4 className="text-3xl font-display font-black uppercase mb-2">{plan.title}</h4>
                      <p className="text-4xl font-display font-black text-brand-yellow mb-8">{plan.price}</p>
                      <ul className="space-y-4 mb-10">
                         {plan.features.map(f => (
                           <li key={f} className="text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors flex items-center space-x-3">
                              <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full" />
                              <span>{f}</span>
                           </li>
                         ))}
                      </ul>
                      <button className="w-full border border-white/20 py-4 text-[10px] font-black uppercase tracking-widest hover:border-brand-yellow hover:text-brand-yellow transition-all">Book Promotion</button>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      <AdviceSection 
        title="Asset Strategy"
        subtitle="How to Use Digital Tools"
        items={[
          {
            title: "Clarity First",
            tip: "Before you buy a tool, make sure you know exactly what problem it solves. Tools don't fix bad strategy.",
            icon: <Target size={32} />
          },
          {
            title: "Implementation",
            tip: "An asset is only valuable if it's used. Set aside time to integrate new templates into your workflow immediately.",
            icon: <Zap size={32} />
          },
          {
            title: "Iterate Fast",
            tip: "Use templates as a starting point, not a final destination. Customize them to fit your unique brand voice.",
            icon: <ShieldCheck size={32} />
          },
          {
            title: "Scale Quality",
            tip: "Digital assets allow you to maintain high quality while scaling your output. Use them to buy back your time.",
            icon: <Globe size={32} />
          }
        ]}
      />

      {/* Features */}
      <section className="bg-brand-gray/50 section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            {[
              { title: "Global Access", desc: "Our assets are used by creators and brands in over 50 countries.", icon: <Globe size={32} /> },
              { title: "Instant Delivery", desc: "Get immediate access to your assets the moment you complete your order.", icon: <Zap size={32} /> },
              { title: "Strategic Value", desc: "Every asset is designed to provide immediate, actionable value to your brand.", icon: <ShieldCheck size={32} /> }
            ].map((feature) => (
              <div key={feature.title} className="space-y-6">
                <div className="text-brand-yellow">{feature.icon}</div>
                <h4 className="text-2xl font-display font-bold uppercase tracking-tighter">{feature.title}</h4>
                <p className="text-white/50 leading-relaxed font-light">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout Simulation */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto bg-brand-gray/30 border border-white/10 p-16 md:p-24">
            <div className="flex items-center justify-between mb-16">
              <h3 className="text-4xl font-display font-black uppercase tracking-tighter">Secure Checkout</h3>
              <div className="flex items-center space-x-3 text-white/20">
                <Lock size={20} />
                <span className="text-[10px] font-black uppercase tracking-widest">Encrypted</span>
              </div>
            </div>

            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40">Full Name</label>
                  <input type="text" placeholder="IDENTITY" className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-brand-yellow transition-colors text-sm font-bold uppercase tracking-widest" />
                </div>
                <div className="space-y-4">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40">Email Address</label>
                  <input type="email" placeholder="COMMUNICATION" className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-brand-yellow transition-colors text-sm font-bold uppercase tracking-widest" />
                </div>
              </div>

              <div className="space-y-8">
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/40">Payment Method</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: "Card", icon: <CreditCard size={20} /> },
                    { name: "Transfer", icon: <Building2 size={20} /> },
                    { name: "Paystack", icon: <Zap size={20} /> },
                    { name: "Mobile", icon: <Smartphone size={20} /> }
                  ].map((m) => (
                    <button key={m.name} className="flex flex-col items-center justify-center p-8 border border-white/10 hover:border-brand-yellow hover:bg-brand-yellow/5 transition-all group">
                      <span className="text-white/20 group-hover:text-brand-yellow mb-4">{m.icon}</span>
                      <span className="text-[10px] font-black uppercase tracking-widest">{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-12">
                <button className="w-full bg-brand-yellow text-brand-black py-8 text-xl font-display font-black uppercase tracking-tighter hover:bg-white transition-colors flex items-center justify-center space-x-4">
                  <span>Complete Acquisition</span>
                  <ArrowRight size={24} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-gray/50 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-24">
              <h2 className="text-brand-yellow font-display font-bold uppercase tracking-widest text-sm mb-6">Support</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black leading-none uppercase tracking-tighter">Common Questions.</h3>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-white/10 overflow-hidden">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-10 py-8 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="text-lg font-bold uppercase tracking-tight">{faq.q}</span>
                    {openFaq === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-10 pb-8 text-white/50 leading-relaxed font-light"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-yellow text-brand-black section-padding">
        <div className="container-custom text-center">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-6xl md:text-8xl font-display font-black leading-[0.85] mb-12 tracking-tighter uppercase">
              Start Your <br />Digital <br />Empire.
            </h2>
            <a href="#explore" className="inline-block bg-brand-black text-brand-white text-2xl font-display font-black px-16 py-8 hover:bg-brand-gray transition-all uppercase tracking-tighter">
              Explore All Assets
            </a>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
