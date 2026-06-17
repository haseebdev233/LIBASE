import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Tag, X } from 'lucide-react';
import axios from 'axios';
import adminStyles from './Admin.module.css';

export default function CouponsManager() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [newCoupon, setNewCoupon] = useState({
    code: '', discount: '', type: 'percent', minOrder: '', maxUses: '', expiry: ''
  });

  const fetchCoupons = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/coupons');
      setCoupons(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch coupons:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

  const validateForm = () => {
    const errs = {};
    if (!newCoupon.code.trim()) errs.code = 'Coupon code is required';
    else if (coupons.some(c => c.code === newCoupon.code.toUpperCase())) errs.code = 'Code already exists';
    if (!newCoupon.discount) errs.discount = 'Discount is required';
    else if (parseInt(newCoupon.discount) <= 0) errs.discount = 'Must be greater than 0';
    if (newCoupon.type === 'percent' && parseInt(newCoupon.discount) > 100) errs.discount = 'Cannot exceed 100%';
    if (!newCoupon.expiry) errs.expiry = 'Expiry date is required';
    return errs;
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const errs = validateForm();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSaving(true);
    try {
      await axios.post('/api/coupons', {
        code: newCoupon.code.toUpperCase(),
        discount: parseInt(newCoupon.discount),
        type: newCoupon.type,
        minOrder: parseInt(newCoupon.minOrder) || 0,
        maxUses: parseInt(newCoupon.maxUses) || 999,
        expiry: newCoupon.expiry,
        active: true,
      });
      setNewCoupon({ code: '', discount: '', type: 'percent', minOrder: '', maxUses: '', expiry: '' });
      setShowAdd(false);
      fetchCoupons();
    } catch (err) {
      console.error('Failed to add coupon:', err);
      setErrors({ code: err.response?.data?.error || 'Failed to create coupon' });
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (coupon) => {
    try {
      await axios.put(`/api/coupons/${coupon.id}`, { active: !coupon.active });
      fetchCoupons();
    } catch (err) {
      console.error('Failed to toggle coupon:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this coupon?')) return;
    try {
      await axios.delete(`/api/coupons/${id}`);
      fetchCoupons();
    } catch (err) {
      console.error('Failed to delete coupon:', err);
    }
  };

  return (
    <div className={adminStyles.page}>
      {/* Header */}
      <div className={adminStyles.topBar}>
        <div>
          <h1 className={adminStyles.heading}>Coupons & Offers</h1>
          <p className={adminStyles.subtext}>{coupons.length} coupons</p>
        </div>
        <button
          onClick={() => { setShowAdd(!showAdd); setErrors({}); }}
          className={showAdd ? adminStyles.buttonSecondary : adminStyles.buttonPrimary}
        >
          {showAdd ? <><X size={16} /> Cancel</> : <><Plus size={16} /> Add Coupon</>}
        </button>
      </div>

      {/* Add Form */}
      <AnimatePresence>
        {showAdd && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleAdd}
            className={adminStyles.addFormCard}
          >
            <h3 className={adminStyles.addFormTitle}>New Coupon</h3>
            <div className={adminStyles.formGrid}>
              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Coupon Code</label>
                <input
                  value={newCoupon.code}
                  onChange={e => { setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() }); setErrors({ ...errors, code: '' }); }}
                  placeholder="e.g. SUMMER25"
                  className={adminStyles.formInput}
                />
                {errors.code && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{errors.code}</span>}
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Discount</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="number"
                    value={newCoupon.discount}
                    onChange={e => { setNewCoupon({ ...newCoupon, discount: e.target.value }); setErrors({ ...errors, discount: '' }); }}
                    placeholder="Amount"
                    className={adminStyles.formInput}
                    style={{ flex: 1 }}
                  />
                  <select
                    value={newCoupon.type}
                    onChange={e => setNewCoupon({ ...newCoupon, type: e.target.value })}
                    className={adminStyles.formSelect}
                    style={{ width: '80px' }}
                  >
                    <option value="percent">%</option>
                    <option value="fixed">PKR</option>
                  </select>
                </div>
                {errors.discount && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{errors.discount}</span>}
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Min Order (PKR)</label>
                <input
                  type="number"
                  value={newCoupon.minOrder}
                  onChange={e => setNewCoupon({ ...newCoupon, minOrder: e.target.value })}
                  placeholder="0"
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Max Uses</label>
                <input
                  type="number"
                  value={newCoupon.maxUses}
                  onChange={e => setNewCoupon({ ...newCoupon, maxUses: e.target.value })}
                  placeholder="Unlimited"
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Expiry Date</label>
                <input
                  type="date"
                  value={newCoupon.expiry}
                  onChange={e => { setNewCoupon({ ...newCoupon, expiry: e.target.value }); setErrors({ ...errors, expiry: '' }); }}
                  className={adminStyles.formInput}
                />
                {errors.expiry && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{errors.expiry}</span>}
              </div>

              <div className={adminStyles.addFormActions}>
                <button type="submit" className={adminStyles.buttonPrimary} style={{ flex: 1 }} disabled={saving}>
                  {saving ? 'Creating...' : 'Create Coupon'}
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Loading */}
      {loading ? (
        <div className={adminStyles.emptyState} style={{ padding: '60px 0' }}>
          <div className={adminStyles.emptyStateTitle}>Loading coupons...</div>
        </div>
      ) : (
        /* Coupons Grid */
        <>
          <div className={adminStyles.couponGrid}>
            {coupons.map(coupon => (
              <motion.div
                key={coupon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${adminStyles.couponCard} ${!coupon.active ? adminStyles.couponCardInactive : ''}`}
              >
                <div className={adminStyles.couponHeader}>
                  <div className={adminStyles.couponCode}>
                    <Tag size={16} />
                    <span>{coupon.code}</span>
                  </div>
                  <div className={adminStyles.couponActions}>
                    <button
                      onClick={() => toggleActive(coupon)}
                      className={`${adminStyles.toggleBadge} ${coupon.active ? adminStyles.toggleBadgeActive : adminStyles.toggleBadgeInactive}`}
                    >
                      {coupon.active ? 'Active' : 'Inactive'}
                    </button>
                    <button
                      onClick={() => handleDelete(coupon.id)}
                      className={`${adminStyles.buttonIcon} ${adminStyles.buttonIconDanger}`}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className={adminStyles.couponMeta}>
                  <div className={adminStyles.couponMetaRow}>
                    <span className={adminStyles.couponMetaLabel}>Discount</span>
                    <span className={adminStyles.couponMetaValue}>
                      {Number(coupon.discount)}{coupon.type === 'percent' ? '%' : ' PKR'}
                    </span>
                  </div>
                  <div className={adminStyles.couponMetaRow}>
                    <span className={adminStyles.couponMetaLabel}>Min Order</span>
                    <span className={adminStyles.couponMetaValue}>PKR {Number(coupon.minOrder || 0).toLocaleString()}</span>
                  </div>
                  <div className={adminStyles.couponMetaRow}>
                    <span className={adminStyles.couponMetaLabel}>Usage</span>
                    <span className={adminStyles.couponMetaValue}>{coupon.used || 0} / {coupon.maxUses || '∞'}</span>
                  </div>
                  <div className={adminStyles.couponMetaRow}>
                    <span className={adminStyles.couponMetaLabel}>Expires</span>
                    <span className={adminStyles.couponMetaValue}>
                      {coupon.expiry ? new Date(coupon.expiry).toLocaleDateString() : '—'}
                    </span>
                  </div>
                </div>

                <div className={adminStyles.couponProgress}>
                  <div
                    className={adminStyles.couponProgressBar}
                    style={{ width: `${Math.min(((coupon.used || 0) / (coupon.maxUses || 1)) * 100, 100)}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {coupons.length === 0 && (
            <div className={adminStyles.emptyState}>
              <div className={adminStyles.emptyStateIcon}>🏷️</div>
              <div className={adminStyles.emptyStateTitle}>No coupons yet</div>
              <div className={adminStyles.emptyStateDescription}>Create your first coupon to offer discounts</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
