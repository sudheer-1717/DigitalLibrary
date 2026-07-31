// controllers/authController.js
const User = require("../models/User");

// Sign Up
exports.signup = async (req, res) => {
	try {
		const { username, email, password } = req.body;
		if (!username || !email || !password) {
			return res.status(400).json({ message: "Please fill in all fields." });
		}

		const existingUser = await User.findOne({ $or: [{ email }, { username }] });
		if (existingUser) {
			return res.status(409).json({ message: "User already exists." });
		}

		const newUser = new User({ username, email, password });
		await newUser.save();
		return res.status(201).json({ message: "Signup successful", user: newUser });
	} catch (err) {
		console.error("Signup Error:", err);
		return res.status(500).json({ message: "Internal server error." });
	}
};

// Login
exports.login = async (req, res) => {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email });
		if (!user || user.password !== password) {
			return res.status(400).json({ message: "Invalid email or password." });
		}

		// Send email directly so frontend can access res.data.email
		return res.status(200).json({ message: "Login successful", email: user.email });
	} catch (err) {
		console.error("Login Error:", err);
		return res.status(500).json({ message: "Server error." });
	}
};
