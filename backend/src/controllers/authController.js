const User = require('../models/User');

async function registerUser(req, res) {
	try {
		const { name, email, password } = req.body;
		if (!name || !email || !password) {
			return res.status(400).json({ message: 'Name, email, and password are required' });
		}
		const existing = await User.findOne({ email });
		if (existing) {
			return res.status(409).json({ message: 'Email already in use' });
		}
		const user = await User.create({ name, email, password });
		const token = user.generateJwt();
		return res.status(201).json({
			user: { id: user._id, name: user.name, email: user.email },
			token,
		});
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
}

async function loginUser(req, res) {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({ message: 'Email and password are required' });
		}
		const user = await User.findOne({ email });
		if (!user) {
			return res.status(401).json({ message: 'Invalid credentials' });
		}
		const isMatch = await user.comparePassword(password);
		if (!isMatch) {
			return res.status(401).json({ message: 'Invalid credentials' });
		}
		const token = user.generateJwt();
		return res.json({ user: { id: user._id, name: user.name, email: user.email }, token });
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
}

async function getProfile(req, res) {
	try {
		const user = await User.findById(req.user.id).select('-password');
		if (!user) return res.status(404).json({ message: 'User not found' });
		return res.json({ user });
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
}

module.exports = { registerUser, loginUser, getProfile };