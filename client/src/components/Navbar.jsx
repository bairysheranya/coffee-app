// src/components/Navbar.jsx
// Top navigation bar with logo, title, and dark mode toggle

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = ({ onAddClick }) => {
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Apply/remove dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Add shadow when scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-espresso-950/95 backdrop-blur-md shadow-2xl border-b border-espresso-800/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + Title */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="text-3xl">☕</span>
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-cream-400 rounded-full"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold gradient-text leading-none">
                BrewVote
              </h1>
              <p className="text-espresso-400 text-xs font-body">
                Rate the World's Best Coffees
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Add Coffee Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onAddClick}
              className="flex items-center gap-2 bg-espresso-600 hover:bg-espresso-500 text-cream-100 
                         px-4 py-2 rounded-full text-sm font-body font-bold transition-all duration-200
                         shadow-lg shadow-espresso-900/50"
            >
              <span className="text-base">+</span>
              <span className="hidden sm:block">Add Coffee</span>
            </motion.button>

            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDark(!dark)}
              className="w-9 h-9 rounded-full glass-card flex items-center justify-center 
                         text-lg hover:bg-white/10 transition-colors"
              title={dark ? "Light mode" : "Dark mode"}
            >
              {dark ? "☀️" : "🌙"}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
