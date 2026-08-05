const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public Routes (যে কেউ এক্সেস করতে পারবে)
router.post('/register', register);
router.post('/login', login);

// Protected Route (টোকেন ছাড়া এক্সেস পাওয়া যাবে না)
router.get('/me', protect, getMe);

module.exports = router;