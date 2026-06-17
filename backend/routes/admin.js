import express from 'express';
import { Op } from 'sequelize';
import { Order, Product } from '../models/index.js';

const router = express.Router();

// GET /api/admin/dashboard
router.get('/dashboard', async (req, res) => {
  try {
    const totalOrders = await Order.count();
    const totalProducts = await Product.count();
    const orders = await Order.findAll({ attributes: ['total'] });
    const totalRevenue = orders.reduce((s, o) => s + Number(o.total), 0);
    const avgOrder = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

    const lowStock = await Product.findAll({
      where: { stock: { [Op.lte]: 10 } },
      attributes: ['id', 'name', 'stock'],
      order: [['stock', 'ASC']],
    });

    const recentOrders = await Order.findAll({
      order: [['created_at', 'DESC']],
      limit: 10,
      attributes: ['id', 'orderId', 'customer', 'total', 'status', 'createdAt'],
    });

    res.json({
      stats: { totalOrders, totalProducts, totalRevenue, avgOrder },
      lowStock,
      recentOrders,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
