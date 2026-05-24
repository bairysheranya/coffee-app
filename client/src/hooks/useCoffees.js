// src/hooks/useCoffees.js
// Custom React hook that manages all coffee state and API interactions

import { useState, useEffect, useCallback } from "react";
import { fetchCoffees, voteCoffee, deleteCoffee } from "../services/api";
import toast from "react-hot-toast";

const useCoffees = () => {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter/search/sort state
  const [search, setSearch] = useState("");
  const [roastFilter, setRoastFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  // Load coffees from API whenever filters change
  const loadCoffees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCoffees({
        search: search || undefined,
        roastLevel: roastFilter !== "All" ? roastFilter : undefined,
        sort: sortBy,
      });
      setCoffees(data.coffees);
    } catch (err) {
      setError("Failed to load coffees. Is the backend running?");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, roastFilter, sortBy]);

  useEffect(() => {
    // Debounce search to avoid too many requests
    const timer = setTimeout(loadCoffees, 300);
    return () => clearTimeout(timer);
  }, [loadCoffees]);

  /**
   * Handle vote with optimistic UI update
   * Updates the UI instantly, then syncs with server
   */
  const handleVote = async (id, type) => {
    // Optimistic update: change UI before server confirms
    setCoffees((prev) =>
      prev.map((c) => {
        if (c._id !== id) return c;
        if (type === "down" && c.votes <= 0) return c;
        return { ...c, votes: c.votes + (type === "up" ? 1 : -1) };
      })
    );

    try {
      const data = await voteCoffee(id, type);
      // Sync with actual server value (in case of race conditions)
      setCoffees((prev) =>
        prev.map((c) => (c._id === id ? data.coffee : c))
      );
    } catch (err) {
      // Revert optimistic update on failure
      toast.error("Failed to update vote. Please try again.");
      loadCoffees(); // Reload to get accurate state
    }
  };

  /**
   * Handle coffee deletion with confirmation
   */
  const handleDelete = async (id) => {
    try {
      await deleteCoffee(id);
      // Remove from UI immediately
      setCoffees((prev) => prev.filter((c) => c._id !== id));
      toast.success("Coffee removed from the list");
    } catch (err) {
      toast.error("Failed to delete coffee");
    }
  };

  /**
   * Add a newly created coffee to the top of the list
   */
  const handleAdd = (newCoffee) => {
    setCoffees((prev) => [newCoffee, ...prev]);
  };

  // Derived: top 3 coffees by votes (trending section)
  const trendingCoffees = [...coffees]
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 3);

  // Derived: the single most voted coffee
  const mostVoted = coffees.reduce(
    (best, c) => (c.votes > (best?.votes ?? -1) ? c : best),
    null
  );

  return {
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
    reload: loadCoffees,
  };
};

export default useCoffees;
