// src/pages/Home.jsx
// The main page — assembles all sections together

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useCoffees from "../hooks/useCoffees";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import MostVotedBanner from "../components/MostVotedBanner";
import TrendingSection from "../components/TrendingSection";
import CoffeeCard from "../components/CoffeeCard";
import SkeletonCard from "../components/SkeletonCard";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import AddCoffeeModal from "../components/AddCoffeeModal";
import Footer from "../components/Footer";

// Number of skeleton cards to show while loading
const SKELETON_COUNT = 6;

// Items per page for pagination
const PAGE_SIZE = 9;

const Home = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(1);

  const {
    coffees,
    loading,
    error,
    search,
    setSearch,
    roastFilter,
    setRoastFilter,
    sortBy,
    setSortBy,
    handleVote,
    handleDelete,
    handleAdd,
    trendingCoffees,
    mostVoted,
    reload,
  } = useCoffees();

  // Reset to page 1 whenever filters change
  const handleSearch = (val) => { setSearch(val); setPage(1); };
  const handleRoast = (val) => { setRoastFilter(val); setPage(1); };
  const handleSort = (val) => { setSortBy(val); setPage(1); };

  // Paginate the coffee list
  const paginatedCoffees = coffees.slice(0, page * PAGE_SIZE);
  const hasMore = coffees.length > paginatedCoffees.length;

  const hasFilters = search || roastFilter !== "All";

  const clearFilters = () => {
    setSearch("");
    setRoastFilter("All");
    setPage(1);
  };

  return (
    <div className="min-h-screen">
      {/* Top Navigation */}
      <Navbar onAddClick={() => setModalOpen(true)} />

      {/* Hero Section */}
      <Hero coffeeCount={coffees.length} mostVoted={mostVoted} />

      {/* Search + Filter Bar */}
      <SearchBar
        search={search}
        setSearch={handleSearch}
        roastFilter={roastFilter}
        setRoastFilter={handleRoast}
        sortBy={sortBy}
        setSortBy={handleSort}
      />

      {/* Most Voted Banner — only when sorted by votes and not searching */}
      {!loading && !error && !search && sortBy === "votes" && mostVoted && (
        <MostVotedBanner coffee={mostVoted} />
      )}

      {/* Trending Section — only when not searching */}
      {!loading && !error && !search && trendingCoffees.length > 0 && (
        <TrendingSection coffees={trendingCoffees} />
      )}

      {/* ── Main Coffee Grid ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Section heading */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-bold text-cream-200">
            {search
              ? `Results for "${search}"`
              : roastFilter !== "All"
              ? `${roastFilter} Roast Coffees`
              : "All Coffees"}
          </h2>
          {!loading && !error && (
            <span className="text-espresso-400 text-sm font-body">
              {coffees.length} {coffees.length === 1 ? "coffee" : "coffees"}
            </span>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Loading Skeletons */}
          {loading &&
            Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}

          {/* Error State */}
          {!loading && error && (
            <ErrorState message={error} onRetry={reload} />
          )}

          {/* Empty State */}
          {!loading && !error && coffees.length === 0 && (
            <EmptyState hasFilters={hasFilters} onClear={clearFilters} />
          )}

          {/* Coffee Cards */}
          <AnimatePresence mode="popLayout">
            {!loading &&
              !error &&
              paginatedCoffees.map((coffee, i) => (
                <CoffeeCard
                  key={coffee._id}
                  coffee={coffee}
                  index={i}
                  onVote={handleVote}
                  onDelete={handleDelete}
                />
              ))}
          </AnimatePresence>
        </div>

        {/* Load More Button (Pagination) */}
        {!loading && !error && hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage((p) => p + 1)}
              className="glass-card border border-espresso-600/50 text-cream-300 font-body font-bold
                         px-10 py-3.5 rounded-full hover:bg-white/10 transition-all duration-200
                         flex items-center gap-2"
            >
              <span>Load More Coffees</span>
              <span className="text-espresso-400">↓</span>
            </motion.button>
          </motion.div>
        )}

        {/* FAB — floating add button for mobile */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setModalOpen(true)}
          className="fixed bottom-8 right-6 sm:hidden z-40 w-14 h-14 rounded-full
                     bg-espresso-600 hover:bg-espresso-500 text-2xl shadow-2xl
                     flex items-center justify-center"
          title="Add Coffee"
        >
          +
        </motion.button>
      </main>

      {/* Footer */}
      <Footer />

      {/* Add Coffee Modal */}
      <AddCoffeeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAdd}
      />
    </div>
  );
};

export default Home;
