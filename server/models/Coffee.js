// models/Coffee.js
// Defines the MongoDB schema and model for Coffee items

const mongoose = require("mongoose");

const coffeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Coffee name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    image: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      minlength: [20, "Description must be at least 20 characters"],
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    origin: {
      type: String,
      required: [true, "Origin country is required"],
      trim: true,
    },
    roastLevel: {
      type: String,
      required: [true, "Roast level is required"],
      enum: {
        values: ["Light", "Medium", "Medium-Dark", "Dark"],
        message: "Roast level must be: Light, Medium, Medium-Dark, or Dark",
      },
    },
    votes: {
      type: Number,
      default: 0,
      min: [0, "Votes cannot be negative"],
    },
  },
  {
    // Automatically adds createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Create an index on votes for efficient sorting by popularity
coffeeSchema.index({ votes: -1 });

const Coffee = mongoose.model("Coffee", coffeeSchema);

module.exports = Coffee;
