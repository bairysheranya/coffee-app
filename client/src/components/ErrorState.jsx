// src/components/ErrorState.jsx
// Shown when the API fails to load coffees

import { motion } from "framer-motion";

const ErrorState = ({ message, onRetry }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="col-span-full flex flex-col items-center justify-center py-24 text-center"
    >
      <div className="text-6xl mb-4">⚠️</div>
      <h3 className="font-display text-2xl font-bold text-red-400 mb-2">
        Connection Error
      </h3>
      <p className="text-espresso-400 font-body text-sm max-w-sm mb-6">
        {message || "Could not connect to the server. Make sure your backend is running on port 5000."}
      </p>
      <div className="glass-card rounded-xl p-4 text-left mb-6 max-w-xs w-full">
        <p className="text-espresso-400 text-xs font-mono mb-2 uppercase tracking-widest">Quick Fix:</p>
        <p className="text-cream-300 text-xs font-mono">cd server</p>
        <p className="text-cream-300 text-xs font-mono">npm run dev</p>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRetry}
        className="bg-espresso-600 hover:bg-espresso-500 text-cream-100 font-body font-bold
                   px-6 py-3 rounded-xl transition-all"
      >
        🔄 Retry Connection
      </motion.button>
    </motion.div>
  );
};

export default ErrorState;
