// src/components/AddCoffeeModal.jsx
// Modal form to add a new coffee entry

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createCoffee } from "../services/api";
import toast from "react-hot-toast";

const ROAST_LEVELS = ["Light", "Medium", "Medium-Dark", "Dark"];

const INITIAL_FORM = {
  name: "",
  image: "",
  description: "",
  origin: "",
  roastLevel: "Medium",
};

const AddCoffeeModal = ({ isOpen, onClose, onAdd }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Client-side validation
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Coffee name is required";
    if (!form.image.trim()) newErrors.image = "Image URL is required";
    if (!form.origin.trim()) newErrors.origin = "Origin country is required";
    if (form.description.trim().length < 20)
      newErrors.description = "Description must be at least 20 characters";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const data = await createCoffee(form);
      onAdd(data.coffee);
      toast.success(`${data.coffee.name} added to the list!`);
      setForm(INITIAL_FORM);
      onClose();
    } catch (err) {
      const msg =
        err.response?.data?.errors?.join(", ") ||
        err.response?.data?.message ||
        "Failed to add coffee";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full bg-white/5 border rounded-xl px-4 py-3 text-cream-100 placeholder-espresso-500
     font-body text-sm focus:outline-none focus:ring-1 transition-all duration-200
     ${
       errors[field]
         ? "border-red-500 focus:border-red-500 focus:ring-red-500"
         : "border-white/10 focus:border-espresso-500 focus:ring-espresso-500"
     }`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.85, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card rounded-2xl p-8 w-full max-w-lg border border-espresso-700/30
                       max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-cream-100">
                  Add New Coffee
                </h2>
                <p className="text-espresso-400 text-sm font-body mt-1">
                  Share a coffee with the community
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-espresso-400 hover:text-cream-300 text-2xl leading-none transition-colors"
              >
                ×
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-espresso-300 text-xs font-body uppercase tracking-widest mb-2">
                  Coffee Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Ethiopian Yirgacheffe"
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1 font-body">{errors.name}</p>
                )}
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-espresso-300 text-xs font-body uppercase tracking-widest mb-2">
                  Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/coffee.jpg"
                  className={inputClass("image")}
                />
                {errors.image && (
                  <p className="text-red-400 text-xs mt-1 font-body">{errors.image}</p>
                )}
              </div>

              {/* Origin + Roast Level Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-espresso-300 text-xs font-body uppercase tracking-widest mb-2">
                    Origin *
                  </label>
                  <input
                    type="text"
                    name="origin"
                    value={form.origin}
                    onChange={handleChange}
                    placeholder="e.g. Colombia"
                    className={inputClass("origin")}
                  />
                  {errors.origin && (
                    <p className="text-red-400 text-xs mt-1 font-body">{errors.origin}</p>
                  )}
                </div>
                <div>
                  <label className="block text-espresso-300 text-xs font-body uppercase tracking-widest mb-2">
                    Roast Level *
                  </label>
                  <select
                    name="roastLevel"
                    value={form.roastLevel}
                    onChange={handleChange}
                    className={`${inputClass("roastLevel")} cursor-pointer`}
                  >
                    {ROAST_LEVELS.map((r) => (
                      <option key={r} value={r} className="bg-espresso-900">
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-espresso-300 text-xs font-body uppercase tracking-widest mb-2">
                  Description *{" "}
                  <span className="text-espresso-500 normal-case tracking-normal">
                    (min 20 chars — {form.description.length} typed)
                  </span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the flavor profile, aroma, and tasting notes..."
                  rows={4}
                  className={`${inputClass("description")} resize-none`}
                />
                {errors.description && (
                  <p className="text-red-400 text-xs mt-1 font-body">{errors.description}</p>
                )}
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full bg-espresso-600 hover:bg-espresso-500 disabled:opacity-60
                           text-cream-100 font-body font-bold py-3.5 rounded-xl
                           transition-all duration-200 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-cream-300/30 border-t-cream-300 rounded-full animate-spin" />
                    Adding Coffee...
                  </>
                ) : (
                  "☕ Add Coffee"
                )}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddCoffeeModal;
