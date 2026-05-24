// controllers/coffeeController.js
// Contains the business logic for all coffee-related API endpoints

const Coffee = require("../models/Coffee");

// ─────────────────────────────────────────────
// GET /api/coffees
// Returns all coffees, with optional search, filter, and sort
// ─────────────────────────────────────────────
const getAllCoffees = async (req, res) => {
  try {
    const { search, roastLevel, sort } = req.query;

    // Build a dynamic filter object
    let filter = {};

    // Search by name or description (case-insensitive)
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { origin: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by roast level
    if (roastLevel && roastLevel !== "All") {
      filter.roastLevel = roastLevel;
    }

    // Build sort option (default: newest first)
    let sortOption = { createdAt: -1 };
    if (sort === "votes") sortOption = { votes: -1 };
    if (sort === "name") sortOption = { name: 1 };
    if (sort === "newest") sortOption = { createdAt: -1 };

    const coffees = await Coffee.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      count: coffees.length,
      coffees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch coffees",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────
// GET /api/coffees/:id
// Returns a single coffee by ID
// ─────────────────────────────────────────────
const getCoffeeById = async (req, res) => {
  try {
    const coffee = await Coffee.findById(req.params.id);

    if (!coffee) {
      return res.status(404).json({
        success: false,
        message: "Coffee not found",
      });
    }

    res.status(200).json({ success: true, coffee });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch coffee",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────
// POST /api/coffees
// Creates a new coffee item
// ─────────────────────────────────────────────
const createCoffee = async (req, res) => {
  try {
    const { name, image, description, origin, roastLevel } = req.body;

    const coffee = await Coffee.create({
      name,
      image,
      description,
      origin,
      roastLevel,
      votes: 0,
    });

    res.status(201).json({
      success: true,
      message: "Coffee added successfully!",
      coffee,
    });
  } catch (error) {
    // Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: messages,
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create coffee",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────
// PATCH /api/coffees/:id/vote
// Increments or decrements the vote count for a coffee
// Body: { type: "up" | "down" }
// ─────────────────────────────────────────────
const voteCoffee = async (req, res) => {
  try {
    const { type } = req.body;

    if (!type || !["up", "down"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Vote type must be "up" or "down"',
      });
    }

    const coffee = await Coffee.findById(req.params.id);

    if (!coffee) {
      return res.status(404).json({
        success: false,
        message: "Coffee not found",
      });
    }

    // Prevent votes going below 0
    if (type === "down" && coffee.votes <= 0) {
      return res.status(400).json({
        success: false,
        message: "Votes cannot go below zero",
      });
    }

    // Increment or decrement votes
    const increment = type === "up" ? 1 : -1;
    const updatedCoffee = await Coffee.findByIdAndUpdate(
      req.params.id,
      { $inc: { votes: increment } },
      { new: true } // Return the updated document
    );

    res.status(200).json({
      success: true,
      message: `Vote ${type === "up" ? "added" : "removed"} successfully`,
      coffee: updatedCoffee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update vote",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────
// DELETE /api/coffees/:id
// Deletes a coffee item by ID
// ─────────────────────────────────────────────
const deleteCoffee = async (req, res) => {
  try {
    const coffee = await Coffee.findByIdAndDelete(req.params.id);

    if (!coffee) {
      return res.status(404).json({
        success: false,
        message: "Coffee not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Coffee deleted successfully",
      coffee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete coffee",
      error: error.message,
    });
  }
};

module.exports = {
  getAllCoffees,
  getCoffeeById,
  createCoffee,
  voteCoffee,
  deleteCoffee,
};
