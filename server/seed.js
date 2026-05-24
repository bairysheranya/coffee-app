// seed.js
// Run this file once to populate your MongoDB with sample coffee data
// Usage: node seed.js

require("dotenv").config();
const mongoose = require("mongoose");
const Coffee = require("./models/Coffee");
const connectDB = require("./config/db");

const sampleCoffees = [
  {
    name: "Ethiopian Yirgacheffe",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
    description:
      "A floral, fruity light roast with jasmine and blueberry notes. One of the world's most celebrated single-origin coffees from the birthplace of coffee itself.",
    origin: "Ethiopia",
    roastLevel: "Light",
    votes: 42,
  },
  {
    name: "Colombian Supremo",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
    description:
      "Classic medium roast with a smooth, well-balanced flavor profile featuring notes of caramel, chocolate, and subtle fruit undertones.",
    origin: "Colombia",
    roastLevel: "Medium",
    votes: 38,
  },
  {
    name: "Sumatra Mandheling",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600",
    description:
      "A bold, earthy dark roast with full body and low acidity. Expect complex flavors of dark chocolate, cedar, and a lingering smoky finish.",
    origin: "Indonesia",
    roastLevel: "Dark",
    votes: 29,
  },
  {
    name: "Guatemala Antigua",
    image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=600",
    description:
      "Rich medium-dark roast grown in volcanic soil. Features a full body with dark chocolate and spicy notes with a hint of smokiness.",
    origin: "Guatemala",
    roastLevel: "Medium-Dark",
    votes: 21,
  },
  {
    name: "Costa Rica Tarrazu",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600",
    description:
      "Bright and clean light-medium roast with a crisp acidity. Sweet citrus and honey notes make this a delightfully refreshing morning brew.",
    origin: "Costa Rica",
    roastLevel: "Light",
    votes: 33,
  },
  {
    name: "Kenya AA",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
    description:
      "Vibrant and complex with wine-like acidity. Notes of black currant, tomato, and citrus make this one of Africa's most distinctive coffees.",
    origin: "Kenya",
    roastLevel: "Medium",
    votes: 17,
  },
];

const seedDB = async () => {
  await connectDB();

  try {
    // Clear existing data
    await Coffee.deleteMany({});
    console.log("🗑️  Cleared existing coffees");

    // Insert sample data
    const inserted = await Coffee.insertMany(sampleCoffees);
    console.log(`✅ Seeded ${inserted.length} coffees successfully!`);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
  } finally {
    mongoose.connection.close();
    console.log("🔌 Database connection closed");
  }
};

seedDB();
