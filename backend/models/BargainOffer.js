import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const BargainOffer = sequelize.define('BargainOffer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'product_id',
    references: {
      model: 'products',
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  offerPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'offer_price',
  },
  originalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'original_price',
  },
  status: {
    type: DataTypes.ENUM('pending', 'accepted', 'rejected', 'countered'),
    defaultValue: 'pending',
  },
  counterPrice: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'counter_price',
  },
  customerName: {
    type: DataTypes.STRING,
    field: 'customer_name',
  },
  customerPhone: {
    type: DataTypes.STRING,
    field: 'customer_phone',
  },
}, {
  tableName: 'bargain_offers',
  timestamps: true,
  underscored: true,
});

export default BargainOffer;
