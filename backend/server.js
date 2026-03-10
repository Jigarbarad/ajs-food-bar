require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/orders');

const app = express();

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    const allowed = [
      'http://localhost:3000',
      'http://localhost:3001',
      process.env.CLIENT_URL,
    ].filter(Boolean);
    if (allowed.includes(origin)) return callback(null, true);
    callback(null, true); // Allow all origins in dev — restrict in production via CLIENT_URL
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.options('*', cors()); // Handle preflight for all routes
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'AJ\'s Food Bar Van API is running 🌭' }));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ajs-food-bar')
  .then(() => {
    console.log('✅ MongoDB connected');
    seedAdmin();
    seedMenu();
  })
  .catch(err => console.error('MongoDB error:', err));

// Seed default admin
async function seedAdmin() {
  const User = require('./models/User');
  const bcrypt = require('bcryptjs');
  const exists = await User.findOne({ email: 'admin@ajsfoodbar.com' });
  if (!exists) {
    const hashed = await bcrypt.hash('admin123', 10);
    await User.create({ name: 'AJ Admin', email: 'admin@ajsfoodbar.com', password: hashed, role: 'admin' });
    console.log('✅ Admin seeded: admin@ajsfoodbar.com / admin123');
  }
}

// Seed default menu
async function seedMenu() {
  const MenuItem = require('./models/MenuItem');
  const count = await MenuItem.countDocuments();
  if (count === 0) {
    await MenuItem.insertMany([
      { name: 'Hot Dog', description: 'Classic grilled hot dog in a soft bun with mustard & ketchup', price: 3.50, category: 'Hot Dogs', image: '🌭', available: true, popular: true },
      { name: 'Hamburger', description: 'Juicy beef patty with lettuce, tomato, onion & special sauce', price: 5.00, category: 'Burgers', image: '🍔', available: true, popular: true },
      { name: 'Donner Meat & Chips', description: 'Tender donner meat on a bed of crispy chips with extra cheese & special sauce', price: 7.50, category: 'Kebabs', image: '🥙', available: true, popular: true },
      { name: 'Chili Cheese', description: 'Hot chili loaded with melted cheese — a street food classic', price: 6.00, category: 'Specials', image: '🧀', available: true, popular: false },
      { name: 'Spicy Wings', description: '6 crispy wings tossed in AJ\'s signature spicy sauce', price: 5.50, category: 'Sides', image: '🍗', available: true, popular: true },
      { name: 'Chips', description: 'Golden crispy fries, salted to perfection', price: 2.50, category: 'Sides', image: '🍟', available: true, popular: false },
    ]);
    console.log('✅ Menu seeded');
  }
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
