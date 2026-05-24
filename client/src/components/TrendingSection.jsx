// src/components/TrendingSection.jsx
// Highlights the top 3 most-voted coffees in a horizontal strip

import { motion } from "framer-motion";

const MEDALS = ["🥇", "🥈", "🥉"];
const PLACEHOLDER = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600";

const TrendingSection = ({ coffees }) => {
  if (!coffees || coffees.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-espresso-700" />
        <h2 className="font-display text-xl font-bold text-cream-200 flex items-center gap-2">
          🔥 <span className="gradient-text">Trending</span> This Week
        </h2>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-espresso-700" />
      </div>

      {/* Trending Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {coffees.map((coffee, i) => (
          <motion.div
            key={coffee._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-2xl p-4 flex items-center gap-4
                       hover:border-espresso-600/50 transition-all duration-300
                       hover:shadow-lg hover:shadow-espresso-900/40"
          >
            {/* Rank medal */}
            <span className="text-3xl shrink-0">{MEDALS[i]}</span>

            {/* Coffee image thumbnail */}
            <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
              <img
                src={coffee.image || PLACEHOLDER}
                alt={coffee.name}
                onError={(e) => { e.target.src = PLACEHOLDER; }}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-sm font-semibold text-cream-100 truncate">
                {coffee.name}
              </h3>
              <p className="text-espresso-400 text-xs font-body truncate">
                {coffee.origin}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-yellow-400 text-xs">▲</span>
                <span className="text-cream-300 text-xs font-mono font-bold">
                  {coffee.votes}
                </span>
                <span className="text-espresso-500 text-xs">votes</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TrendingSection;
