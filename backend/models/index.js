import Product from './Product.js';
import Order from './Order.js';
import Coupon from './Coupon.js';
import Review from './Review.js';
import BargainOffer from './BargainOffer.js';

// Define associations
Product.hasMany(Review, { foreignKey: 'product_id', as: 'reviews' });
Review.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

Product.hasMany(BargainOffer, { foreignKey: 'product_id', as: 'bargainOffers' });
BargainOffer.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

export { Product, Order, Coupon, Review, BargainOffer };
