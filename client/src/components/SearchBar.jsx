// src/components/SearchBar.jsx
// Search, filter, and sort controls

import { motion } from "framer-motion";

const ROAST_LEVELS = ["All", "Light", "Medium", "Medium-Dark", "Dark"];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "votes", label: "Most Voted" },
  { value: "name", label: "A–Z" },
];

const SearchBar = ({ search, setSearch, roastFilter, setRoastFilter, sortBy, setSortBy }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10"
    >
      <div className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-espresso-400 text-lg">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search by name, origin, or flavor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3
                       text-cream-100 placeholder-espresso-500 font-body text-sm
                       focus:outline-none focus:border-espresso-500 focus:ring-1 focus:ring-espresso-500
                       transition-all duration-200"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso-400 hover:text-cream-300
                         text-sm transition-colors"
            >
              ✕
            </button>
          )}
        </div>

        {/* Roast Level Filter */}
        <div className="relative">
          <select
            value={roastFilter}
            onChange={(e) => setRoastFilter(e.target.value)}
            className="appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-10
                       text-cream-100 font-body text-sm cursor-pointer
                       focus:outline-none focus:border-espresso-500 transition-all duration-200
                       min-w-[160px]"
          >
            {ROAST_LEVELS.map((level) => (
              <option key={level} value={level} className="bg-espresso-900 text-cream-100">
                {level === "All" ? "🔥 All Roasts" : `${level} Roast`}
              </option>
            ))}
          </select>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso-400 pointer-events-none">
            ▾
          </span>
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-10
                       text-cream-100 font-body text-sm cursor-pointer
                       focus:outline-none focus:border-espresso-500 transition-all duration-200
                       min-w-[150px]"
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value} className="bg-espresso-900 text-cream-100">
                {label}
              </option>
            ))}
          </select>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso-400 pointer-events-none">
            ▾
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default SearchBar;
