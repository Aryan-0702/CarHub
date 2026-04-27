const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { getAllUsers, deleteUser } = require('../controllers/userController');

// All user management routes are protected and restricted to admins only
router.get('/', protect, admin, getAllUsers);
router.delete('/:id', protect, admin, deleteUser);

module.exports = router;
