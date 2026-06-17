import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  discountPrice: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: null,
    field: 'discount_price',
  },
  currency: {
    type: DataTypes.STRING(10),
    defaultValue: 'PKR',
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  collection: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  // Store arrays as JSON in MySQL
  images: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  sizes: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  colors: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  description: {
    type: DataTypes.TEXT,
  },
  features: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  rating: {
    type: DataTypes.DECIMAL(3, 1),
    defaultValue: 0,
  },
  reviewCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'review_count',
  },
  tags: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  badge: {
    type: DataTypes.STRING,
  },
}, {
  tableName: 'products',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      type: 'FULLTEXT',
      fields: ['name', 'description', 'category'],
    },
  ],
});

export default Product;
