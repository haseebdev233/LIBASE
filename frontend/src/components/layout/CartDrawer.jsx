import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import useUIStore from '../../store/uiStore';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, getTotal, getItemCount } = useCartStore();
  const { isCartOpen, closeCart } = useUIStore();
  const drawerRef = useRef(null);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen]);

  const formatPrice = (price) => `PKR ${price.toLocaleString()}`;

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={styles.backdrop}
        onClick={closeCart}
      />

      {/* Drawer */}
      <motion.div
        ref={drawerRef}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className={styles.drawer}
      >
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h2>Shopping Bag</h2>
            <p>{getItemCount()} items</p>
          </div>
          <button
            onClick={closeCart}
            className={styles.closeButton}
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className={styles.itemsContainer}>
          {items.length === 0 ? (
            <div className={styles.emptyState}>
              <p className={styles.emptyStateText}>Your bag is empty</p>
              <button onClick={closeCart} className={`btn-gold ${styles.emptyStateButton}`}>
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item, index) => (
              <div key={index} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                  />
                </div>
                <div className={styles.itemInfo}>
                  <h4 className={styles.itemName}>{item.product.name}</h4>
                  <p className={styles.itemVariant}>
                    {item.size} / {item.color}
                  </p>
                  <p className={styles.itemPrice}>
                    {formatPrice(item.product.discountPrice || item.product.price)}
                  </p>
                  <div className={styles.itemControls}>
                    <div className={styles.quantityBox}>
                      <button
                        onClick={() => updateQuantity(index, item.quantity - 1)}
                        className={styles.quantityButton}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className={styles.quantity}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(index, item.quantity + 1)}
                        className={styles.quantityButton}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(index)}
                      className={styles.removeButton}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotalRow}>
              <span className={styles.subtotalLabel}>Subtotal</span>
              <span className={styles.subtotalAmount}>{formatPrice(getTotal())}</span>
            </div>
            <p className={styles.shippingNote}>Shipping calculated at checkout</p>
            <Link
              to="/checkout"
              onClick={closeCart}
              className={`btn-gold ${styles.checkoutButton}`}
            >
              Checkout <ArrowRight size={16} />
            </Link>
            <Link
              to="/cart"
              onClick={closeCart}
              className={`btn-outline-gold ${styles.viewBagButton}`}
            >
              View Bag
            </Link>
          </div>
        )}
      </motion.div>
    </>
  );
}
