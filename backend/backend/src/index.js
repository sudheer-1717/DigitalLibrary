const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const bookRoutes = require("./routes/bookRoutes");
const statusRoutes = require("./routes/statusRoutes");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");

// Use routes
app.use("/api/auth", authRoutes); // Login & Signup
app.use("/api/booking", bookingRoutes); // Pre-booking & booking actions
app.use("/api/books", bookRoutes); // Book search and filters
app.use("/api/status", statusRoutes); // Booking status routes
app.use("/api/admin", adminRoutes); // Admin-only actions
app.use("/api/user", userRoutes); // User profile or user-related routes

// MongoDB Connection
mongoose
	.connect(process.env.MONGO_URI, {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	})
	.then(() => console.log("⬛MongoDB connected"))
	.catch((err) => console.error("+ MongoDB connection error:", err));

// Start Server
const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
	console.log(`¸•.˙7's Server running on port ${PORT}`);
})
;
