import express from 'express';
import { Review, Product } from '../models/index.js';

const router = express.Router();

// GET /api/reviews/:productId
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { productId: req.params.productId },
      order: [['created_at', 'DESC']],
    });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/reviews
router.post('/', async (req, res) => {
  try {
    // Sequelize model uses productId, map from frontend's "product" field if needed
    const data = { ...req.body };
    if (data.product && !data.productId) {
      data.productId = data.product;
      delete data.product;
    }

    const review = await Review.create(data);

    // Update product rating
    const reviews = await Review.findAll({ where: { productId: data.productId } });
    const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
    await Product.update(
      {
        rating: Math.round(avg * 10) / 10,
        reviewCount: reviews.length,
      },
      { where: { id: data.productId } }
    );

    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
