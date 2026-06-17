import express from 'express';
import { BargainOffer, Product } from '../models/index.js';

const router = express.Router();

// POST /api/bargain - Submit offer
router.post('/', async (req, res) => {
  try {
    // Map frontend's "product" field to "productId" if needed
    const data = { ...req.body };
    if (data.product && !data.productId) {
      data.productId = data.product;
      delete data.product;
    }

    const offer = await BargainOffer.create(data);

    // Auto-accept if within 15% of price
    if (offer.offerPrice >= offer.originalPrice * 0.85) {
      offer.status = 'accepted';
      await offer.save();
    } else if (offer.offerPrice >= offer.originalPrice * 0.7) {
      offer.status = 'countered';
      offer.counterPrice = Math.round(offer.originalPrice * 0.9);
      await offer.save();
    } else {
      offer.status = 'rejected';
      await offer.save();
    }

    res.status(201).json(offer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/bargain (admin)
router.get('/', async (req, res) => {
  try {
    const offers = await BargainOffer.findAll({
      include: [{
        model: Product,
        as: 'product',
        attributes: ['name', 'price'],
      }],
      order: [['created_at', 'DESC']],
    });
    res.json(offers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/bargain/:id (admin - accept/reject)
router.put('/:id', async (req, res) => {
  try {
    const offer = await BargainOffer.findByPk(req.params.id);
    if (!offer) return res.status(404).json({ error: 'Offer not found' });
    await offer.update(req.body);
    res.json(offer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
