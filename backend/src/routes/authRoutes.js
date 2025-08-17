const express = require('express');
const { registerUser, loginUser, getProfile } = require('../controllers/authController');
const { authenticateUser } = require('../middleware/auth');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', authenticateUser, getProfile);

module.exports = router;