const User = require('../models/User');
const Car = require('../models/Car');

// @route  GET /api/users
// @desc   Get all users (Admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
};

// @route  DELETE /api/users/:id
// @desc   Delete a user and their listings (Admin only)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete an administrator account' });
    }

    // Delete all cars by this user
    await Car.deleteMany({ userId: req.params.id });
    
    // Delete the user
    await user.deleteOne();

    res.json({ message: 'User and all associated listings deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete user', error: err.message });
  }
};

module.exports = { getAllUsers, deleteUser };
