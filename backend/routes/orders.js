import express from 'express';
import { Order } from '../models/index.js';

const router = express.Router();

// POST /api/orders - Place a COD order
router.post('/', async (req, res) => {
  try {
    const { customer, items, subtotal, discount, total, couponCode } = req.body;
    const orderId = 'LBS-' + Date.now().toString(36).toUpperCase();
    const order = await Order.create({
      orderId,
      customer,
      items,
      subtotal,
      discount,
      total,
      couponCode,
      paymentMethod: 'COD',
      timeline: [{ status: 'pending', date: new Date().toISOString() }],
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/orders/:orderId - Track order
router.get('/:orderId', async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { orderId: req.params.orderId.toUpperCase() },
    });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders (admin) - List all orders
router.get('/', async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const where = status ? { status } : {};
    const offset = (Number(page) - 1) * Number(limit);

    const { count: total, rows: orders } = await Order.findAndCountAll({
      where,
      order: [['created_at', 'DESC']],
      offset,
      limit: Number(limit),
    });

    res.json({ orders, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/orders/:id/status (admin)
router.put('/:id/status', async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    order.status = req.body.status;
    const currentTimeline = order.timeline || [];
    currentTimeline.push({
      status: req.body.status,
      date: new Date().toISOString(),
      note: req.body.note,
    });
    order.timeline = currentTimeline;
    // Force Sequelize to detect the JSON change
    order.changed('timeline', true);
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
