import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import useWishlistStore from '../../store/wishlistStore';
import useUIStore from '../../store/uiStore';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const addToast = useUIStore((s) => s.addToast);
  const wishlisted = isInWishlist(product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.sizes[1] || product.sizes[0], product.colors[0]?.name || 'Default');
    addToast(`${product.name} added to bag`, 'success');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
    addToast(
      wishlisted ? 'Removed from wishlist' : 'Added to wishlist',
      wishlisted ? 'info' : 'success'
    );
  };

  const formatPrice = (price) => `PKR ${price.toLocaleString()}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.slug}`} className={styles.cardLink}>
        <div className={styles.cardImageContainer}>
          {/* Image */}
          <img
            src={product.images[0]}
            alt={product.name}
            className={styles.cardImage}
            loading="lazy"
          />

          {/* Overlay gradient */}
          <div className={styles.overlay} />

          {/* Badge */}
          {product.badge && (
            <span className={styles.badge}>
              {product.badge}
            </span>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={styles.wishlistButton}
            aria-label="Toggle wishlist"
          >
            <Heart
              size={16}
              className={`${styles.wishlistIcon} ${wishlisted ? styles.wishlisted : ''}`}
            />
          </button>

          {/* Quick Add */}
          <motion.button
            onClick={handleAddToCart}
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ scale: 1.02 }}
            className={styles.quickAddButton}
          >
            <ShoppingBag size={14} />
            Quick Add
          </motion.button>
        </div>

        {/* Product Info */}
        <div className={styles.productInfo}>
          <div className={styles.ratingContainer}>
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) ? `${styles.star} ${styles.starFilled}` : `${styles.star} ${styles.starEmpty}`}
              />
            ))}
            <span className={styles.reviewCount}>({product.reviewCount})</span>
          </div>
          <h3 className={styles.productName}>
            {product.name}
          </h3>
          <div className={styles.priceContainer}>
            {product.discountPrice ? (
              <>
                <span className={styles.price}>
                  {formatPrice(product.discountPrice)}
                </span>
                <span className={styles.originalPrice}>
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className={styles.price}>
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
