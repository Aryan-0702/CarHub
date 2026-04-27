const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Car = require('./models/Car');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for cleaning and seeding admin...');

    // Clear existing
    await Car.deleteMany({});
    await User.deleteMany({});

    // Create a default administrator account
    const adminHashedPassword = await bcrypt.hash('admin123', 12);
    const adminUser = await User.create({
      name: 'CarHub Administrator',
      email: 'admin@carhub.com',
      password: adminHashedPassword,
      role: 'admin'
    });

    // Create a regular user account
    const userHashedPassword = await bcrypt.hash('password123', 12);
    const demoUser = await User.create({
      name: 'Enter Name',
      email: 'Enter Email',
      password: userHashedPassword,
      role: 'user'
    });

    console.log('✅ Database cleared of listings.');
    console.log('✅ Admin user created: admin@carhub.com / admin123');
    console.log('✅ Regular user created: Enter Email / password123');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
