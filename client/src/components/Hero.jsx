// src/components/Hero.jsx
// Eye-catching hero section at the top of the page

import { motion } from "framer-motion";

const Hero = ({ coffeeCount, mostVoted }) => {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      {/* Decorative background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-espresso-700/20 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-cream-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full 
                     text-espresso-300 text-sm font-body mb-6"
        >
          <span>✨</span>
          <span>Community-driven coffee ratings</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
        >
          Discover &amp; Rate
          <br />
          <span className="gradient-text italic">Fine Coffees</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-espresso-300 text-lg sm:text-xl font-body font-light max-w-2xl mx-auto mb-10"
        >
          Vote for your favorites, discover new origins, and help the community
          find the perfect brew.
        </motion.p>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-8 sm:gap-16"
        >
          <Stat value={coffeeCount} label="Coffees Listed" emoji="☕" />
          <div className="w-px h-10 bg-espresso-700" />
          <Stat value={mostVoted?.votes ?? 0} label="Top Vote Count" emoji="🏆" />
          <div className="w-px h-10 bg-espresso-700" />
          <Stat value="4" label="Roast Levels" emoji="🔥" />
        </motion.div>
      </div>
    </section>
  );
};

// Small stat display component
const Stat = ({ value, label, emoji }) => (
  <div className="text-center">
    <div className="font-display text-3xl font-bold text-cream-200 flex items-center gap-2 justify-center">
      <span>{emoji}</span>
      <span>{value}</span>
    </div>
    <div className="text-espresso-400 text-xs font-body mt-1 uppercase tracking-widest">
      {label}
    </div>
  </div>
);

export default Hero;
