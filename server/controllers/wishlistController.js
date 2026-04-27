const Wishlist = require('../models/Wishlist');
const Car = require('../models/Car');

// @route  GET /api/wishlist  (protected)
const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ userId: req.user.id })
      .populate({
        path: 'carId',
        populate: { path: 'userId', select: 'name email' },
      })
      .sort({ createdAt: -1 });

    // Filter out entries where car was deleted
    const validItems = wishlist.filter((item) => item.carId !== null);

    res.json({ wishlist: validItems });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch wishlist', error: err.message });
  }
};

// @route  POST /api/wishlist  (protected)
const addToWishlist = async (req, res) => {
  try {
    const { carId } = req.body;

    if (!carId) return res.status(400).json({ message: 'Car ID is required' });

    const car = await Car.findById(carId);
    if (!car) return res.status(404).json({ message: 'Car not found' });

    const existing = await Wishlist.findOne({ userId: req.user.id, carId });
    if (existing) {
      return res.status(409).json({ message: 'Already in wishlist' });
    }

    const item = await Wishlist.create({ userId: req.user.id, carId });
    res.status(201).json({ message: 'Added to wishlist', item });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add to wishlist', error: err.message });
  }
};

// @route  DELETE /api/wishlist/:carId  (protected)
const removeFromWishlist = async (req, res) => {
  try {
    const { carId } = req.params;
    const item = await Wishlist.findOneAndDelete({ userId: req.user.id, carId });
    if (!item) return res.status(404).json({ message: 'Not found in wishlist' });
    res.json({ message: 'Removed from wishlist' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to remove from wishlist', error: err.message });
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
