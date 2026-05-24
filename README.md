# ☕ BrewVote — Full-Stack Coffee Rating Application

A beautiful, full-stack community coffee rating platform built with **React + Vite**, **Express.js**, and **MongoDB**.

---

## 📁 Project Structure

```
coffee-app/
│
├── server/                        ← Express.js backend
│   ├── config/
│   │   └── db.js                  ← MongoDB connection
│   ├── controllers/
│   │   └── coffeeController.js    ← Business logic for all routes
│   ├── middleware/
│   │   └── errorHandler.js        ← Global error handler
│   ├── models/
│   │   └── Coffee.js              ← Mongoose schema & model
│   ├── routes/
│   │   └── coffeeRoutes.js        ← API route definitions
│   ├── seed.js                    ← Sample data seeder script
│   ├── index.js                   ← Server entry point
│   ├── .env                       ← Environment variables
│   └── package.json
│
└── client/                        ← React + Vite frontend
    ├── src/
    │   ├── assets/                ← Static assets
    │   ├── components/
    │   │   ├── Navbar.jsx          ← Top navigation + dark mode
    │   │   ├── Hero.jsx            ← Landing hero section
    │   │   ├── SearchBar.jsx       ← Search + filter + sort controls
    │   │   ├── CoffeeCard.jsx      ← Individual coffee card
    │   │   ├── SkeletonCard.jsx    ← Loading placeholder
    │   │   ├── TrendingSection.jsx ← Top 3 trending coffees
    │   │   ├── MostVotedBanner.jsx ← Champion coffee banner
    │   │   ├── AddCoffeeModal.jsx  ← Form modal to add coffee
    │   │   ├── EmptyState.jsx      ← No results UI
    │   │   ├── ErrorState.jsx      ← Connection error UI
    │   │   └── Footer.jsx          ← Page footer
    │   ├── hooks/
    │   │   └── useCoffees.js       ← Custom hook for all coffee state
    │   ├── pages/
    │   │   └── Home.jsx            ← Main page layout
    │   ├── services/
    │   │   └── api.js              ← Axios API service functions
    │   ├── App.jsx                 ← Root component + Toast provider
    │   ├── main.jsx                ← React entry point
    │   └── index.css               ← Global styles + Tailwind
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ installed — [nodejs.org](https://nodejs.org)
- **MongoDB** running locally OR a free [MongoDB Atlas](https://www.mongodb.com/atlas) cloud cluster

---

### Step 1 — Clone / Navigate to Project

```bash
# If you cloned a repo:
cd coffee-app

# OR if you created the files manually, just navigate to the root folder
```

---

### Step 2 — Set Up the Backend

```bash
# Navigate to the server folder
cd server

# Install all backend dependencies
npm install

# Start the development server (with auto-reload)
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running on http://localhost:5000
📊 API available at http://localhost:5000/api/coffees
```

---

### Step 3 — Seed the Database (Optional but Recommended)

```bash
# From the /server directory
node seed.js
```

This populates your database with 6 beautiful sample coffees so you have data to start with.

---

### Step 4 — Set Up the Frontend

Open a **new terminal window** and:

```bash
# Navigate to the client folder
cd client

# Install all frontend dependencies
npm install

# Start the Vite dev server
npm run dev
```

Open your browser at: **http://localhost:5173**

---

## 🌱 Environment Variables

The server `.env` file is already created for you. Edit `server/.env` as needed:

```env
# Your MongoDB connection string
# Option A: Local MongoDB
MONGO_URI=mongodb://localhost:27017/coffeerating

# Option B: MongoDB Atlas (cloud) — paste your connection string here
# MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/coffeerating

# Port for the Express server
PORT=5000

# Your frontend URL (for CORS)
CLIENT_URL=http://localhost:5173
```

---

## 🍃 MongoDB Setup Options

### Option A: Local MongoDB
1. Download and install MongoDB Community Edition: https://www.mongodb.com/try/download/community
2. Start MongoDB: `mongod` (or it runs as a system service automatically)
3. Use the default URI: `mongodb://localhost:27017/coffeerating`

### Option B: MongoDB Atlas (Free Cloud — Recommended for Beginners)
1. Go to https://www.mongodb.com/atlas and create a free account
2. Create a free **M0** cluster (takes ~2 minutes)
3. Under **Database Access** → Add a user with a password
4. Under **Network Access** → Add IP `0.0.0.0/0` (allow all, for development)
5. Click **Connect** → **Drivers** → Copy your connection string
6. Paste into `server/.env` replacing the MONGO_URI value:
   ```
   MONGO_URI=mongodb+srv://youruser:yourpassword@cluster0.abc123.mongodb.net/coffeerating
   ```

---

## 🔌 API Reference

| Method | Endpoint                    | Description                        |
|--------|-----------------------------|------------------------------------|
| GET    | `/api/coffees`              | Get all coffees                    |
| GET    | `/api/coffees?search=keny`  | Search coffees by name/origin      |
| GET    | `/api/coffees?roastLevel=Dark` | Filter by roast level           |
| GET    | `/api/coffees?sort=votes`   | Sort by most votes                 |
| POST   | `/api/coffees`              | Create a new coffee                |
| GET    | `/api/coffees/:id`          | Get a single coffee by ID          |
| PATCH  | `/api/coffees/:id/vote`     | Vote on a coffee (`{ type: "up" }` or `"down"`) |
| DELETE | `/api/coffees/:id`          | Delete a coffee                    |

### Example: Create a Coffee
```bash
curl -X POST http://localhost:5000/api/coffees \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Espresso Roast",
    "image": "https://example.com/coffee.jpg",
    "description": "Rich and bold espresso with dark chocolate and caramel notes.",
    "origin": "Colombia",
    "roastLevel": "Dark"
  }'
```

### Example: Vote
```bash
curl -X PATCH http://localhost:5000/api/coffees/COFFEE_ID/vote \
  -H "Content-Type: application/json" \
  -d '{ "type": "up" }'
```

---

## 🗄️ Mongoose Schema

```js
{
  name:        String   (required, max 100 chars)
  image:       String   (required, URL)
  description: String   (required, min 20 chars)
  origin:      String   (required)
  roastLevel:  String   (required, enum: Light | Medium | Medium-Dark | Dark)
  votes:       Number   (default: 0, min: 0)
  createdAt:   Date     (auto-generated by timestamps)
  updatedAt:   Date     (auto-generated by timestamps)
}
```

---

## ✨ Features Implemented

### Backend
- ✅ RESTful Express API (GET, POST, PATCH, DELETE)
- ✅ MongoDB + Mongoose with full schema validation
- ✅ Search, filter (roastLevel), and sort query params
- ✅ Optimized vote endpoint with `$inc` atomic operator
- ✅ Global error handling middleware
- ✅ CORS configured for frontend
- ✅ Environment variable support with dotenv
- ✅ Database seeder with 6 sample coffees
- ✅ Proper HTTP status codes throughout

### Frontend
- ✅ React + Vite (lightning-fast dev server)
- ✅ Tailwind CSS with custom coffee-themed color palette
- ✅ Framer Motion animations on every card and section
- ✅ Optimistic UI updates (votes feel instant)
- ✅ Skeleton loading cards while data loads
- ✅ Toast notifications for all user actions
- ✅ Search bar with debounce
- ✅ Filter by roast level dropdown
- ✅ Sort by newest / most voted / alphabetical
- ✅ Trending section (top 3 coffees)
- ✅ Most Voted champion banner
- ✅ Add Coffee modal with client + server validation
- ✅ Delete confirmation modal
- ✅ Copy coffee details to clipboard
- ✅ Fallback placeholder image on load errors
- ✅ Empty state UI with clear filters button
- ✅ Error state with retry button and fix instructions
- ✅ Pagination (Load More) for large collections
- ✅ Dark mode toggle
- ✅ Floating action button on mobile
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Custom scrollbar styling
- ✅ Glass morphism card design

---

## 🛠️ Run Commands Cheat Sheet

```bash
# ── Backend ───────────────────────────────────
cd server
npm install          # Install dependencies
npm run dev          # Start with nodemon (auto-reload)
npm start            # Start without auto-reload
node seed.js         # Seed sample data into MongoDB

# ── Frontend ──────────────────────────────────
cd client
npm install          # Install dependencies
npm run dev          # Start Vite dev server → http://localhost:5173
npm run build        # Build for production → dist/
npm run preview      # Preview production build locally
```

---

## 🎨 Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React 18 + Vite         |
| Styling   | Tailwind CSS            |
| Animation | Framer Motion           |
| HTTP      | Axios                   |
| Toasts    | react-hot-toast         |
| Backend   | Node.js + Express.js    |
| Database  | MongoDB + Mongoose      |
| Dev Tools | nodemon, dotenv, cors   |

---

## 💡 How It Works (Architecture)

```
Browser (React)
     │
     │  Axios HTTP requests
     ▼
Express Server (port 5000)
     │
     │  Mongoose ORM
     ▼
MongoDB Database
```

1. **User clicks Upvote** → React optimistically updates the UI instantly
2. **Axios sends** `PATCH /api/coffees/:id/vote` with `{ type: "up" }`
3. **Express controller** uses `$inc: { votes: 1 }` atomic MongoDB operation
4. **MongoDB** updates the document and returns the new value
5. **React syncs** the confirmed value from the server response

This creates a seamless, snappy experience with no perceived lag.

---

Enjoy your coffee! ☕
