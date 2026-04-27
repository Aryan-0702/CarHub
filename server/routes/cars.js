const express = require('express');
const router = express.Router();
const {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getMyCars,
} = require('../controllers/carController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getAllCars);
router.get('/my', protect, getMyCars);
router.get('/:id', getCarById);
router.post('/', protect, createCar);
router.put('/:id', protect, updateCar);
router.delete('/:id', protect, deleteCar);

// @route  POST /api/cars/upload (protected)
router.post('/upload', protect, upload.array('images', 10), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please upload at least one image' });
    }

    const imageUrls = req.files.map(file => {
      // Create a URL accessible from the frontend
      // In production, this would be your domain.
      // Here we assume localhost:5000 (which is standard for this project)
      return `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
    });

    res.json({ imageUrls });
  } catch (err) {
    res.status(500).json({ message: 'Upload failed', error: err.message });
  }
});

module.exports = router;
