const Car = require('../models/Car');

// @route  GET /api/cars
const getAllCars = async (req, res) => {
  try {
    const { brand, fuelType, minPrice, maxPrice, keyword, sort, page = 1, limit = 12 } = req.query;

    const query = {};

    if (brand) query.brand = { $regex: brand, $options: 'i' };
    if (fuelType) query.fuelType = fuelType;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (keyword) {
      query.$or = [
        { brand: { $regex: keyword, $options: 'i' } },
        { model: { $regex: keyword, $options: 'i' } },
        { location: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
      ];
    }

    let sortOption = { createdAt: -1 }; // default: newest
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'newest') sortOption = { createdAt: -1 };

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Car.countDocuments(query);
    const cars = await Car.find(query)
      .populate('userId', 'name email')
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.json({
      cars,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch cars', error: err.message });
  }
};

// @route  GET /api/cars/:id
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id).populate('userId', 'name email');
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json({ car });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch car', error: err.message });
  }
};

// @route  POST /api/cars  (protected)
const createCar = async (req, res) => {
  try {
    const { brand, model, year, price, fuelType, mileage, location, contactNumber, description, imageUrls, isFeatured } = req.body;

    if (!brand || !model || !year || !price || !fuelType || !mileage || !location || !contactNumber || !description) {
      return res.status(400).json({ message: 'Brand, Model, Year, Price, Fuel, Mileage, Location, Contact, and Description are required' });
    }

    const car = await Car.create({
      userId: req.user.id,
      brand,
      model,
      year: Number(year),
      price: Number(price),
      fuelType,
      mileage: Number(mileage),
      location,
      contactNumber,
      description,
      imageUrls: Array.isArray(imageUrls) ? imageUrls : [],
      isFeatured: !!isFeatured,
    });

    res.status(201).json({ message: 'Car listed successfully', car });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create listing', error: err.message });
  }
};

// @route  PUT /api/cars/:id  (protected)
const updateCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });

    if (car.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this listing' });
    }

    const updated = await Car.findByIdAndUpdate(req.params.id, {
      brand: req.body.brand,
      model: req.body.model,
      year: req.body.year,
      price: req.body.price,
      fuelType: req.body.fuelType,
      mileage: req.body.mileage,
      location: req.body.location,
      contactNumber: req.body.contactNumber,
      description: req.body.description,
      imageUrls: req.body.imageUrls,
      isFeatured: req.body.isFeatured,
      isSold: req.body.isSold,
    }, {
      new: true,
      runValidators: true,
    });

    res.json({ message: 'Listing updated successfully', car: updated });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update listing', error: err.message });
  }
};

// @route  DELETE /api/cars/:id  (protected)
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });

    if (car.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this listing' });
    }

    await car.deleteOne();
    res.json({ message: 'Listing deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete listing', error: err.message });
  }
};

// @route  GET /api/cars/my  (protected)
const getMyCars = async (req, res) => {
  try {
    const cars = await Car.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ cars });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch your listings', error: err.message });
  }
};

module.exports = { getAllCars, getCarById, createCar, updateCar, deleteCar, getMyCars };
