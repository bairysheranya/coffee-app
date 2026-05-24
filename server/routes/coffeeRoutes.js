// routes/coffeeRoutes.js
// Defines all API routes for coffee operations

const express = require("express");
const router = express.Router();
const {
  getAllCoffees,
  getCoffeeById,
  createCoffee,
  voteCoffee,
  deleteCoffee,
} = require("../controllers/coffeeController");

// GET    /api/coffees          → Get all coffees (supports ?search=&roastLevel=&sort=)
// POST   /api/coffees          → Create a new coffee
router.route("/").get(getAllCoffees).post(createCoffee);

// GET    /api/coffees/:id      → Get single coffee
router.route("/:id").get(getCoffeeById).delete(deleteCoffee);

// PATCH  /api/coffees/:id/vote → Vote on a coffee
router.route("/:id/vote").patch(voteCoffee);

module.exports = router;
