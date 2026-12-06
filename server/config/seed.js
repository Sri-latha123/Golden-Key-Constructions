require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('../models/Project');
const Inquiry = require('../models/Inquiry');
const User = require('../models/User');
const seedData = require('../data/defaultSeedData.json');

const seedDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/goldenkey_db';
    console.log(`Connecting to MongoDB at: ${uri}`);
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully for seeding.');

    // Clear existing
    await Project.deleteMany({});
    await Inquiry.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing collections.');

    // Seed Projects
    await Project.insertMany(seedData.projects);
    console.log(`Successfully seeded ${seedData.projects.length} projects.`);

    // Seed Inquiries
    await Inquiry.insertMany(seedData.inquiries);
    console.log(`Successfully seeded ${seedData.inquiries.length} inquiries.`);

    // Seed Admin User
    const adminUser = new User({
      name: 'GoldenKey Administrator',
      email: process.env.ADMIN_EMAIL || 'admin@goldenkey.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin'
    });
    await adminUser.save();
    console.log('Seeded Master Admin User: admin@goldenkey.com / admin123');

    console.log('Database Seeding Complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding Error:', err.message);
    process.exit(1);
  }
};

seedDB();
