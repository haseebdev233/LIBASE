import express from 'express';
import { Coupon } from '../models/index.js';

const router = express.Router();

// POST /api/coupons/validate
router.post('/validate', async (req, res) => {
  try {
    const { code, orderTotal } = req.body;
    const coupon = await Coupon.findOne({
      where: { code: code.toUpperCase(), active: true },
    });
    if (!coupon) return res.status(404).json({ error: 'Invalid coupon code' });
    if (coupon.expiry && coupon.expiry < new Date()) return res.status(400).json({ error: 'Coupon has expired' });
    if (coupon.used >= coupon.maxUses) return res.status(400).json({ error: 'Coupon usage limit reached' });
    if (orderTotal < coupon.minOrder) return res.status(400).json({ error: `Minimum order of PKR ${coupon.minOrder} required` });

    const discountAmount = coupon.type === 'percent'
      ? (orderTotal * coupon.discount / 100)
      : Number(coupon.discount);

    res.json({ valid: true, coupon, discountAmount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CRUD for admin
router.get('/', async (req, res) => {
  try {
    const coupons = await Coupon.findAll({ order: [['created_at', 'DESC']] });
    res.json(coupons);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json(coupon);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const coupon = await Coupon.findByPk(req.params.id);
    if (!coupon) return res.status(404).json({ error: 'Coupon not found' });
    await coupon.update(req.body);
    res.json(coupon);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const coupon = await Coupon.findByPk(req.params.id);
    if (!coupon) return res.status(404).json({ error: 'Coupon not found' });
    await coupon.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
