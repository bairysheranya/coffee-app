// src/components/MostVotedBanner.jsx
// Hero-style banner showcasing the single most-voted coffee

import { motion } from "framer-motion";

const PLACEHOLDER = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800";

const MostVotedBanner = ({ coffee }) => {
  if (!coffee || coffee.votes === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden min-h-[220px] flex items-end
                   border border-espresso-700/40 shadow-2xl shadow-espresso-950/60"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={coffee.image || PLACEHOLDER}
            alt={coffee.name}
            onError={(e) => { e.target.src = PLACEHOLDER; }}
            className="w-full h-full object-cover"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-end
                        justify-between gap-4 w-full">
          <div>
            {/* Champion badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/40
                            rounded-full px-3 py-1 mb-3">
              <span>🏆</span>
              <span className="text-yellow-300 text-xs font-body font-bold uppercase tracking-widest">
                Community Champion
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-cream-50 mb-1 italic">
              {coffee.name}
            </h2>
            <p className="text-cream-300 text-sm font-body mb-3">
              📍 {coffee.origin} · {coffee.roastLevel} Roast
            </p>
            <p className="text-cream-400 text-sm font-body max-w-md line-clamp-2">
              {coffee.description}
            </p>
          </div>

          {/* Vote count display */}
          <div className="shrink-0 text-center glass-card rounded-2xl px-6 py-4">
            <motion.div
              key={coffee.votes}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="font-display text-5xl font-bold text-yellow-300"
            >
              {coffee.votes}
            </motion.div>
            <div className="text-cream-400 text-xs font-body uppercase tracking-widest mt-1">
              Total Votes
            </div>
            <div className="text-yellow-400 text-lg mt-1">★★★★★</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default MostVotedBanner;
