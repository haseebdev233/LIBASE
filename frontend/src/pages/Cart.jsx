import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ArrowRight, Tag } from 'lucide-react';
import axios from 'axios';
import { useState } from 'react';
import useCartStore from '../store/cartStore';
import useUIStore from '../store/uiStore';
import styles from './Cart.module.css';

export default function Cart() {
  const { items, removeItem, updateQuantity, getTotal, appliedCoupon, discountAmount, getFinalTotal, applyCoupon, removeCoupon } = useCartStore();
  const addToast = useUIStore(s => s.addToast);
  const [validating, setValidating] = useState(false);

  const handleCoupon = async (e) => {
    e.preventDefault();
    const code = e.target.coupon.value.trim().toUpperCase();
    if (!code) return;
    
    setValidating(true);
    try {
      const res = await axios.post('/api/coupons/validate', { code, orderTotal: getTotal() });
      if (res.data.valid) {
        applyCoupon(res.data.coupon, res.data.discountAmount);
        addToast('Coupon applied!', 'success');
      }
    } catch (err) {
      addToast(err.response?.data?.error || 'Invalid coupon code', 'error');
    } finally {
      setValidating(false);
      e.target.reset();
    }
  };

  const fmt = (p) => `PKR ${p.toLocaleString()}`;

  if (items.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`${styles.container} ${styles.emptyState}`}>
        <h1 className={styles.emptyStateTitle}>Your Bag is Empty</h1>
        <p className={styles.emptyStateDescription}>Discover our premium collections</p>
        <Link to="/shop" className={`btn-gold ${styles.addToBagButton}`}>Add to Bag <ArrowRight size={16} /></Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.container}>
      <div className="max-w-1400px mx-auto px-5 md:px-8">
        <h1 className={styles.pageTitle}>Shopping Bag</h1>
        <div className={styles.mainGrid}>
          <div className={styles.cartItemsList}>
            {items.map((item, i) => (
              <div key={i} className={`glass ${styles.cartItem}`}>
                <div className={styles.cartItemImage}>
                  <img src={item.product.images[0]} alt={item.product.name} />
                </div>
                <div className={styles.cartItemContent}>
                  <div className={styles.cartItemHeader}>
                    <div>
                      <h3 className={styles.cartItemTitle}>{item.product.name}</h3>
                      <p className={styles.cartItemVariant}>{item.size} / {item.color}</p>
                    </div>
                    <button onClick={() => removeItem(i)} className={styles.cartItemRemoveButton} aria-label="Remove item"><Trash2 size={16} /></button>
                  </div>
                  <div className={styles.cartItemControls}>
                    <div className={styles.quantityBox}>
                      <button onClick={() => updateQuantity(i, item.quantity - 1)} className={styles.quantityButton} aria-label="Decrease quantity"><Minus size={14} /></button>
                      <span className={styles.quantity}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(i, item.quantity + 1)} className={styles.quantityButton} aria-label="Increase quantity"><Plus size={14} /></button>
                    </div>
                    <span className={styles.itemPrice}>{fmt((item.product.discountPrice || item.product.price) * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div className={`glass ${styles.summaryPanel}`}>
              <h3 className={styles.summaryTitle}>Order Summary</h3>
              <div className={styles.summaryItems}>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Subtotal</span>
                  <span className={styles.summaryValue}>{fmt(getTotal())}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Shipping</span>
                  <span className={styles.summaryDiscount}>Free</span>
                </div>
                {discountAmount > 0 && <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Discount</span>
                  <span className={styles.summaryDiscount}>-{fmt(discountAmount)}</span>
                </div>}
                <div className={styles.summaryDivider}>
                  <span className={styles.summaryTotalLabel}>Total</span>
                  <span className={styles.summaryTotalAmount}>{fmt(getFinalTotal())}</span>
                </div>
              </div>
              {/* Coupon */}
              <form onSubmit={handleCoupon} className={styles.couponSection}>
                {appliedCoupon ? (
                  <div className={styles.couponApplied}>
                    <span className={styles.couponAppliedCode}><Tag size={14} />{appliedCoupon.code}</span>
                    <button type="button" onClick={removeCoupon} className={styles.couponRemoveButton}>Remove</button>
                  </div>
                ) : (
                  <div className={styles.couponForm}>
                    <input name="coupon" placeholder="Coupon code" className="input-luxury" disabled={validating} />
                    <button type="submit" className="btn-outline-gold px-4! py-2!" disabled={validating}>
                      {validating ? '...' : 'Apply'}
                    </button>
                  </div>
                )}
              </form>
              <p className={styles.couponHint}>Add coupons from Admin panel.</p>
              <div className={styles.summaryActions}>
                <Link to="/shop" className={`btn-outline-gold ${styles.addToBagButton}`}>
                  Add to Bag
                </Link>
                <Link to="/checkout" className={`btn-gold ${styles.checkoutButton}`}>
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}