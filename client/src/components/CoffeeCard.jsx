// src/components/CoffeeCard.jsx
// Individual coffee card with voting, details, and delete functionality

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

// Map roast levels to colors
const ROAST_COLORS = {
  Light: "bg-amber-200 text-amber-900",
  Medium: "bg-amber-600 text-amber-50",
  "Medium-Dark": "bg-orange-800 text-orange-50",
  Dark: "bg-espresso-900 text-cream-200 border border-espresso-700",
};

// Generate star rating from vote count
const getStars = (votes) => {
  const rating = Math.min(5, Math.max(1, Math.round(votes / 10) + 1));
  return Array.from({ length: 5 }, (_, i) => (i < rating ? "★" : "☆")).join("");
};

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600";

const CoffeeCard = ({ coffee, onVote, onDelete, index = 0 }) => {
  const [imgError, setImgError] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [voting, setVoting] = useState(null); // "up" | "down" | null
  const [copied, setCopied] = useState(false);

  const handleVote = async (type) => {
    setVoting(type);
    await onVote(coffee._id, type);
    setTimeout(() => setVoting(null), 400);
  };

  const handleDelete = async () => {
    setShowDeleteModal(false);
    await onDelete(coffee._id);
  };

  const handleCopy = () => {
    const text = `${coffee.name} | ${coffee.origin} | ${coffee.roastLevel} Roast\n${coffee.description}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Coffee details copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.4, delay: index * 0.07 }}
        whileHover={{ y: -6, transition: { duration: 0.2 } }}
        className="glass-card rounded-2xl overflow-hidden group cursor-default 
                   hover:border-espresso-600/50 transition-all duration-300
                   hover:shadow-2xl hover:shadow-espresso-900/50 flex flex-col"
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={imgError ? PLACEHOLDER_IMAGE : coffee.image}
            alt={coffee.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Vote count badge */}
          <div className="absolute top-3 right-3">
            <motion.div
              key={coffee.votes}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              className="glass-card rounded-full px-3 py-1 flex items-center gap-1"
            >
              <span className="text-cream-300 text-sm font-bold font-mono">
                {coffee.votes}
              </span>
              <span className="text-yellow-400 text-xs">pts</span>
            </motion.div>
          </div>

          {/* Origin tag */}
          <div className="absolute bottom-3 left-3">
            <span className="glass-card text-cream-300 text-xs px-3 py-1 rounded-full font-body">
              📍 {coffee.origin}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 flex flex-col flex-1">
          {/* Header row */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-display text-lg font-semibold text-cream-100 leading-tight">
              {coffee.name}
            </h3>
            <span
              className={`text-xs px-2 py-1 rounded-full font-body font-bold shrink-0 ${
                ROAST_COLORS[coffee.roastLevel] || "bg-gray-700 text-gray-200"
              }`}
            >
              {coffee.roastLevel}
            </span>
          </div>

          {/* Stars */}
          <div className="text-yellow-400 text-sm mb-3 tracking-wider">
            {getStars(coffee.votes)}
          </div>

          {/* Description */}
          <p className="text-espresso-300 text-sm font-body leading-relaxed flex-1 mb-4 line-clamp-3">
            {coffee.description}
          </p>

          {/* Action Row */}
          <div className="flex items-center gap-2 mt-auto">
            {/* Upvote */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => handleVote("up")}
              disabled={voting !== null}
              className={`vote-btn flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                         font-body font-bold text-sm transition-all duration-200
                         ${
                           voting === "up"
                             ? "bg-green-600 text-white"
                             : "bg-green-900/40 hover:bg-green-700/60 text-green-300 border border-green-800/50"
                         }`}
            >
              <motion.span
                key={voting === "up" ? "up-anim" : "up-idle"}
                animate={voting === "up" ? { y: [-4, 0] } : {}}
                transition={{ duration: 0.2 }}
              >
                ▲
              </motion.span>
              Upvote
            </motion.button>

            {/* Downvote */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => handleVote("down")}
              disabled={voting !== null || coffee.votes === 0}
              className={`vote-btn flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                         font-body font-bold text-sm transition-all duration-200
                         ${
                           voting === "down"
                             ? "bg-red-600 text-white"
                             : coffee.votes === 0
                             ? "bg-gray-800/40 text-gray-600 cursor-not-allowed border border-gray-700/30"
                             : "bg-red-900/40 hover:bg-red-700/60 text-red-300 border border-red-800/50"
                         }`}
            >
              <motion.span
                key={voting === "down" ? "down-anim" : "down-idle"}
                animate={voting === "down" ? { y: [4, 0] } : {}}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
              Downvote
            </motion.button>

            {/* Copy button */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleCopy}
              title="Copy details"
              className="w-10 h-10 glass-card rounded-xl flex items-center justify-center
                         text-espresso-400 hover:text-cream-300 hover:bg-white/10 transition-all"
            >
              {copied ? "✓" : "📋"}
            </motion.button>

            {/* Delete button */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => setShowDeleteModal(true)}
              title="Delete coffee"
              className="w-10 h-10 glass-card rounded-xl flex items-center justify-center
                         text-espresso-500 hover:text-red-400 hover:bg-red-900/20 transition-all"
            >
              🗑️
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <DeleteModal
            name={coffee.name}
            onConfirm={handleDelete}
            onCancel={() => setShowDeleteModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

// ─── Delete Confirmation Modal ─────────────────────────────────────────────────
const DeleteModal = ({ name, onConfirm, onCancel }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    onClick={onCancel}
  >
    <motion.div
      initial={{ scale: 0.85, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.85, y: 20 }}
      onClick={(e) => e.stopPropagation()}
      className="glass-card rounded-2xl p-8 max-w-sm w-full text-center border border-red-900/30"
    >
      <div className="text-5xl mb-4">🗑️</div>
      <h3 className="font-display text-xl font-bold text-cream-100 mb-2">
        Delete Coffee?
      </h3>
      <p className="text-espresso-300 font-body text-sm mb-6">
        Are you sure you want to remove{" "}
        <span className="text-cream-200 font-bold">{name}</span> from the list?
        This cannot be undone.
      </p>
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 py-3 rounded-xl glass-card text-cream-300 font-body font-bold
                     hover:bg-white/10 transition-all"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 py-3 rounded-xl bg-red-700 hover:bg-red-600 text-white
                     font-body font-bold transition-all"
        >
          Delete
        </button>
      </div>
    </motion.div>
  </motion.div>
);

export default CoffeeCard;
