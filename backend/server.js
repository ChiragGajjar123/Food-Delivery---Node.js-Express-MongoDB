const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const foodRoutes = require('./routes/foods');
const orderRoutes = require('./routes/orders');
const cartRoutes = require('./routes/cart');
const Food = require('./models/Food');

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect('mongodb://localhost:27017/food_delivery').then(() => {
  console.log('Connected to MongoDB');
  seedFoods();
}).catch(err => {
  console.error('MongoDB connection error', err);
});

// Seed data function
async function seedFoods() {
  const count = await Food.countDocuments();
  if (count === 0) {
    const dummyFoods = [
      { name: 'Classic Burger', description: 'Juicy beef patty with fresh lettuce and tomato', price: 8.99, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80', category: 'Fast Food', rating: 4.5 },
      { name: 'Margherita Pizza', description: 'Fresh mozzarella, tomatoes, and basil', price: 12.50, imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80', category: 'Pizza', rating: 4.8 },
      { name: 'Vegan Salad Bowl', description: 'Quinoa, roasted chickpeas, avocado and mixed greens', price: 10.00, imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80', category: 'Healthy', rating: 4.7 },
      { name: 'Spicy Chicken Tacos', description: 'Three soft tacos with spicy chicken and salsa', price: 9.50, imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=500&q=80', category: 'Mexican', rating: 4.3 },
      { name: 'Sushi Combo Box', description: 'Assortment of nigiri and rolls', price: 18.00, imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80', category: 'Asian', rating: 4.9 },
      { name: 'Chocolate Lava Cake', description: 'Warm gooey chocolate cake', price: 6.50, imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=500&q=80', category: 'Dessert', rating: 4.6 }
    ];
    await Food.insertMany(dummyFoods);
    console.log('Seeded database with dummy foods');
  }
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
