// src/components/EmptyState.jsx
// Shown when no coffees match the current search/filter

import { motion } from "framer-motion";

const EmptyState = ({ onClear, hasFilters }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-24 text-center"
    >
      {/* Animated coffee cup */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="text-7xl mb-6"
      >
        ☕
      </motion.div>

      <h3 className="font-display text-2xl font-bold text-cream-300 mb-2">
        No Coffees Found
      </h3>

      <p className="text-espresso-400 font-body text-sm max-w-xs mb-6">
        {hasFilters
          ? "Your search or filter didn't match any coffees. Try adjusting your criteria."
          : "No coffees have been added yet. Be the first to add one!"}
      </p>

      {hasFilters && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClear}
          className="glass-card border border-espresso-600/50 text-cream-300 font-body font-bold
                     px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
        >
          Clear Filters
        </motion.button>
      )}
    </motion.div>
  );
};

export default EmptyState;
