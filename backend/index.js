import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
// Import models to register associations before routes
import './models/index.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import couponRoutes from './routes/coupons.js';
import reviewRoutes from './routes/reviews.js';
import bargainRoutes from './routes/bargain.js';
import adminRoutes from './routes/admin.js';

/* eslint-disable no-undef */
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/bargain', bargainRoutes);
app.use('/api/admin', adminRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    brand: 'LIBASÉ',
    tagline: 'Wear Your Culture',
    database: 'MySQL',
    endpoints: {
      health: '/api/health',
      products: '/api/products',
      orders: '/api/orders',
      coupons: '/api/coupons',
      reviews: '/api/reviews/:productId',
      bargain: '/api/bargain',
      admin: '/api/admin/dashboard',
    },
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'LIBASÉ', message: 'Wear Your Culture', database: 'MySQL' });
});

// Error handler (must have 4 params for Express to recognize it)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong' });
});

// Start server
const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`\n  ✦ LIBASÉ API Server`);
    console.log(`  ✦ Running on http://localhost:${PORT}`);
    console.log(`  ✦ Database: MySQL`);
    console.log(`  ✦ Wear Your Culture\n`);
  });
};

start();
