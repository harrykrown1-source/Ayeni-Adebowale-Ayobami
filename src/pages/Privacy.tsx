import { motion } from "motion/react";

export default function PrivacyPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-10 tracking-tighter">
        PRIVACY <span className="text-brand-yellow">POLICY</span>
      </h1>
      <div className="prose prose-invert max-w-none space-y-8 text-white/70">
        <section>
          <h2 className="text-2xl font-display font-bold text-white mb-4">1. Introduction</h2>
          <p>
            At Harrykrown Media, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-display font-bold text-white mb-4">2. Data We Collect</h2>
          <p>
            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Identity Data includes first name, last name, username or similar identifier.</li>
            <li>Contact Data includes email address and telephone numbers.</li>
            <li>Technical Data includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-display font-bold text-white mb-4">3. How We Use Your Data</h2>
          <p>
            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
            <li>Where it is necessary for our legitimate interests and your interests and fundamental rights do not override those interests.</li>
            <li>Where we need to comply with a legal obligation.</li>
          </ul>
        </section>
      </div>
    </motion.div>
  );
}
