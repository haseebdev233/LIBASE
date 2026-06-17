import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Coupon = sequelize.define('Coupon', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  code: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    set(val) {
      this.setDataValue('code', val ? val.toUpperCase() : val);
    },
  },
  discount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('percent', 'fixed'),
    defaultValue: 'percent',
  },
  minOrder: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    field: 'min_order',
  },
  maxUses: {
    type: DataTypes.INTEGER,
    defaultValue: 100,
    field: 'max_uses',
  },
  used: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  expiry: {
    type: DataTypes.DATE,
  },
}, {
  tableName: 'coupons',
  timestamps: true,
  underscored: true,
});

export default Coupon;
