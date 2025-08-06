const express = require('express');
const { registerUser, loginUser, logoutUser } = require('../controllers/user.js'); // ✅ Import handlers

const router = express.Router();

router.post('/register', registerUser);       // POST /api/users/register
router.post('/login', loginUser);     // POST /api/users/login
router.post('/logout', logoutUser);   // POST /api/users/logout

module.exports = router;
