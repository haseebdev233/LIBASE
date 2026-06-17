import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  orderId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    field: 'order_id',
  },
  // Customer info stored as JSON object
  customer: {
    type: DataTypes.JSON,
    allowNull: false,
    // Expected shape: { name, phone, address, city, notes }
  },
  // Order items stored as JSON array
  items: {
    type: DataTypes.JSON,
    defaultValue: [],
    // Each item: { productId, name, price, size, color, quantity }
  },
  subtotal: {
    type: DataTypes.DECIMAL(10, 2),
  },
  discount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  total: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  couponCode: {
    type: DataTypes.STRING,
    field: 'coupon_code',
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled'),
    defaultValue: 'pending',
  },
  paymentMethod: {
    type: DataTypes.STRING,
    defaultValue: 'COD',
    field: 'payment_method',
  },
  // Timeline stored as JSON array
  timeline: {
    type: DataTypes.JSON,
    defaultValue: [],
    // Each entry: { status, date, note }
  },
}, {
  tableName: 'orders',
  timestamps: true,
  underscored: true,
});

export default Order;
