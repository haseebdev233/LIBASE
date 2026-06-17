import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, MapPin, User, Package } from 'lucide-react';
import axios from 'axios';
import useCartStore from '../store/cartStore';
import useUIStore from '../store/uiStore';
import styles from './Checkout.module.css';

export default function Checkout() {
  const { items, getTotal, getFinalTotal, discountAmount, appliedCoupon, clearCart } = useCartStore();
  const addToast = useUIStore(s => s.addToast);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', notes: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const fmt = (p) => `PKR ${p.toLocaleString()}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address || !form.city) {
      addToast('Please fill all required fields', 'error');
      return;
    }
    
    setLoading(true);
    try {
      const orderData = {
        customer: {
          name: form.name,
          phone: form.phone,
          address: form.address,
          city: form.city,
          notes: form.notes || '',
        },
        items: items.map(item => ({
          productId: item.product.id || item.product._id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.discountPrice || item.product.price,
          size: item.size,
          color: item.color
        })),
        subtotal: getTotal(),
        discount: discountAmount,
        total: getFinalTotal(),
        couponCode: appliedCoupon?.code || null,
      };

      const { data } = await axios.post('/api/orders', orderData);
      
      setOrderId(data.order?.id || 'LBS-' + Date.now().toString(36).toUpperCase());
      setOrderPlaced(true);
      clearCart();
      addToast('Order placed successfully!', 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to place order', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={styles.confirmationContainer}
      >
        <div className={styles.confirmationContent}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
            <CheckCircle size={64} className={styles.confirmationIcon} />
          </motion.div>
          <h1 className={styles.confirmationTitle}>Order Confirmed!</h1>
          <p className={styles.confirmationSubtitle}>Thank you for shopping with LIBASÉ</p>
          <p className={styles.orderIdDisplay}>Order ID: {orderId}</p>
          <div className={styles.deliveryDetailsCard}>
            <span className={styles.deliveryDetailsTitle}>Delivery Details</span>
            <p className={styles.deliveryDetailsName}>{form.name}</p>
            <p className={styles.deliveryDetailsPhone}>{form.phone}</p>
            <p className={styles.deliveryDetailsAddress}>{form.address}, {form.city}</p>
            <p className={styles.paymentMethodDisplay}>Payment: Cash on Delivery</p>
          </div>
          <div className={styles.confirmationButtons}>
            <Link to="/shop" className="btn-gold">Continue Shopping</Link>
            <Link to="/track-order" className="btn-outline-gold">Track Order</Link>
          </div>
        </div>
      </motion.div>
    );
  }

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={styles.emptyCheckoutContainer}
      >
        <div>
          <h1 className={styles.emptyCheckoutTitle}>Nothing to Checkout</h1>
          <Link to="/shop" className="btn-gold mt-4 inline-block">Shop Now</Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles.container}
    >
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <Link
            to="/cart"
            className={styles.backLink}
          >
            <ArrowLeft size={14} /> Back to Bag
          </Link>
          <h1 className={styles.pageTitle}>Checkout</h1>
          <p className={styles.paymentMethodBadge}>Cash on Delivery Only</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.contentWrapper}>
        <div className={styles.mainGrid}>

          {/* Left — Form */}
          <form onSubmit={handleSubmit} className={`${styles.form} ${styles.formSection}`}>

            {/* Contact Info */}
            <div className={styles.formCard}>
              <h3 className={styles.formSectionTitle}>
                <User size={14} className={styles.formSectionIcon} /> Contact Information
              </h3>
              <div className={styles.formGridTwoColumns}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={`${styles.input} input-luxury`}
                    placeholder="Muhammad Ahmed"
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number *</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className={`${styles.input} input-luxury`}
                    placeholder="+92 300 1234567"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className={styles.formCard}>
              <h3 className={styles.formSectionTitle}>
                <MapPin size={14} className={styles.formSectionIcon} /> Delivery Address
              </h3>
              <div className={styles.form}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Address *</label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    className={`${styles.input} input-luxury`}
                    placeholder="House #, Street, Area"
                    required
                  />
                </div>
                <div className={styles.formGridTwoColumns}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>City *</label>
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      className={`${styles.input} input-luxury`}
                      placeholder="Faisalabad"
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Order Notes</label>
                    <input
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      className={`${styles.input} input-luxury`}
                      placeholder="Special instructions"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className={styles.formCard}>
              <h3 className={styles.formSectionTitle}>
                <Package size={14} className={styles.formSectionIcon} /> Payment Method
              </h3>
              <div className={styles.paymentMethodContainer}>
                <div className={styles.paymentRadio}>
                  <div className={styles.paymentRadioDot} />
                </div>
                <div className={styles.paymentOptionText}>
                  <span className={styles.paymentOptionName}>Cash on Delivery</span>
                  <span className={styles.paymentOptionDesc}>Pay when you receive your order</span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`${styles.submitButton} btn-gold`}
            >
              Place Order — {fmt(getFinalTotal())}
            </button>
          </form>

          {/* Right — Order Summary */}
          <div className={styles.orderSummarySection}>
            <div className={styles.summaryContainer}>
              <h3 className={styles.summaryTitle}>Order Summary</h3>

              {/* Items */}
              <div className={styles.itemsList}>
                {items.map((item, i) => (
                  <div key={i} className={styles.summaryItem}>
                    <div className={styles.itemImage}>
                      <img src={item.product.images[0]} alt="" />
                    </div>
                    <div className={styles.itemInfo}>
                      <p className={styles.itemTitle}>{item.product.name}</p>
                      <p className={styles.itemVariant}>{item.size} / {item.color} × {item.quantity}</p>
                    </div>
                    <span className={styles.itemPrice}>
                      {fmt((item.product.discountPrice || item.product.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className={styles.divider} />

              {/* Totals */}
              <div className={styles.totalsGrid}>
                <div className={styles.totalRow}>
                  <span className={styles.totalLabel}>Subtotal</span>
                  <span className={styles.totalValue}>{fmt(getTotal())}</span>
                </div>
                <div className={`${styles.totalRow} ${styles.shippingRow}`}>
                  <span className={styles.totalLabel}>Shipping</span>
                  <span className={styles.totalValue}>Free</span>
                </div>
                {discountAmount > 0 && (
                  <div className={`${styles.totalRow} ${styles.discountRow}`}>
                    <span className={styles.totalLabel}>Discount</span>
                    <span className={styles.totalValue}>-{fmt(discountAmount)}</span>
                  </div>
                )}
                <div className={styles.totalDivider} />
                <div className={`${styles.totalRow} ${styles.totalAmount}`}>
                  <span className={styles.totalAmountLabel}>Total</span>
                  <span className={styles.totalAmountValue}>{fmt(getFinalTotal())}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}