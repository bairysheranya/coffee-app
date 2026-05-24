// src/services/api.js
// Centralized API service using Axios
// All backend requests go through this file

import axios from "axios";

// Base URL — uses Vite proxy in dev, or the full URL in production
const BASE_URL = "/api/coffees";

// Create a configured axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Coffee API Functions ─────────────────────────────────────────────────────

/**
 * Fetch all coffees with optional filters
 * @param {Object} params - { search, roastLevel, sort }
 */
export const fetchCoffees = async (params = {}) => {
  const response = await api.get("/", { params });
  return response.data;
};

/**
 * Create a new coffee entry
 * @param {Object} coffeeData - { name, image, description, origin, roastLevel }
 */
export const createCoffee = async (coffeeData) => {
  const response = await api.post("/", coffeeData);
  return response.data;
};

/**
 * Vote on a coffee (up or down)
 * @param {string} id - MongoDB coffee ID
 * @param {string} type - "up" or "down"
 */
export const voteCoffee = async (id, type) => {
  const response = await api.patch(`/${id}/vote`, { type });
  return response.data;
};

/**
 * Delete a coffee entry
 * @param {string} id - MongoDB coffee ID
 */
export const deleteCoffee = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

export default api;
