const express = require("express");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { auth } = require("../middleware/auth");

const router = express.Router();

function signToken(user) {
	return jwt.sign(
		{ id: user._id, role: user.role },
		process.env.JWT_SECRET || "devsecret",
		{ expiresIn: "1d" }
	);
}

// Register
router.post("/auth/register", async (req, res) => {
	try {
		const { name, email, password } = req.body || {};
		if (!email || !password)
			return res.status(400).json({ message: "email and password required" });
		const exists = await User.findOne({ email });
		if (exists) return res.status(409).json({ message: "email already used" });
		const hashed = await bcrypt.hash(password, 10);
		const user = await User.create({
			name: name || "",
			email,
			password: hashed,
			role: "user",
		});
		const token = signToken(user);
		res.status(201).json({
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
		});
	} catch (e) {
		res.status(500).json({ message: "Registration Failed" });
	}
});

// Login
router.post("/auth/login", async (req, res) => {
	try {
		const { email, password } = req.body || {};
		if (!email || !password)
			return res.status(400).json({ message: "email and password required" });
		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ message: "invalid credentials" });
		const ok = await bcrypt.compare(password, user.password);
		if (!ok) return res.status(401).json({ message: "invalid credentials" });
		const token = signToken(user);
		res.json({
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
		});
	} catch (e) {
		res.status(500).json({ message: "login failed" });
	}
});

// Me
router.get("/me", auth, async (req, res) => {
	try {
		const me = await User.findById(req.user.id).select("-password");
		if (!me) return res.status(404).json({ message: "not found" });
		res.json(me);
	} catch (e) {
		res.status(500).json({ message: "failed to fetch details" });
	}
});

module.exports = router;
