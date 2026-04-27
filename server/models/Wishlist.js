const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    carId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Car',
      required: true,
    },
  },
  { timestamps: true }
);

// Ensure a user can't save the same car twice
wishlistSchema.index({ userId: 1, carId: 1 }, { unique: true });

module.exports = mongoose.model('Wishlist', wishlistSchema);
