import { motion } from "motion/react";

export default function TermsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-10 tracking-tighter">
        TERMS OF <span className="text-brand-yellow">SERVICE</span>
      </h1>
      <div className="prose prose-invert max-w-none space-y-8 text-white/70">
        <section>
          <h2 className="text-2xl font-display font-bold text-white mb-4">1. Terms</h2>
          <p>
            By accessing this website, you are agreeing to be bound by these website Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-display font-bold text-white mb-4">2. Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials (information or software) on Harrykrown Media's website for personal, non-commercial transitory viewing only.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-display font-bold text-white mb-4">3. Disclaimer</h2>
          <p>
            The materials on Harrykrown Media's website are provided "as is". Harrykrown Media makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
          </p>
        </section>
      </div>
    </motion.div>
  );
}
