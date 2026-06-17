import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Truck, CheckCircle, Clock } from 'lucide-react';
import styles from './OrderTracking.module.css';

const statusSteps = [
  { key: 'pending', label: 'Order Placed', icon: Package },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle },
];

export default function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [tracked, setTracked] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    // Simulated tracking
    setTracked({
      id: orderId.toUpperCase(),
      status: 'shipped',
      date: '2026-05-15',
      items: [{ name: 'Shadow Noir Oversized Tee', qty: 1, size: 'L' }],
      timeline: [
        { status: 'pending', date: '2026-05-12', time: '10:30 AM' },
        { status: 'confirmed', date: '2026-05-13', time: '02:15 PM' },
        { status: 'shipped', date: '2026-05-15', time: '09:45 AM' },
      ],
    });
  };

  const getStepIndex = (status) => statusSteps.findIndex(s => s.key === status);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.container}>
      <header className={styles.heroHeader}>
        <div className={styles.heroContent}>
          <p className={styles.heroTagline}>Order Status</p>
          <h1 className={styles.heroTitle}>Track Your Order</h1>
        </div>
      </header>

      <div className={styles.content}>
        <form onSubmit={handleTrack} className={styles.form}>
          <div className={styles.inputWrap}>
            <Search size={18} className={styles.searchIcon} />
            <input value={orderId} onChange={e => setOrderId(e.target.value)} placeholder="Enter your Order ID (e.g. LBS-ABC123)" className={`input-luxury ${styles.input}`} />
          </div>
          <button type="submit" className="btn-gold">Track</button>
        </form>

        {tracked && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className={`glass ${styles.trackingCard}`}>
              <div className={styles.headerRow}>
                <div>
                  <p className="text-xs text-gray-600 tracking-luxury uppercase">Order ID</p>
                  <p className="text-gold font-heading text-xl">{tracked.id}</p>
                </div>
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full uppercase tracking-wide">{tracked.status}</span>
              </div>

              <div className={styles.progress}>
                {statusSteps.map((step, i) => {
                  const currentIndex = getStepIndex(tracked.status);
                  const isComplete = i <= currentIndex;
                  const isCurrent = i === currentIndex;
                  return (
                    <div key={step.key} className={styles.step}>
                      {i > 0 && <div className={styles.stepLine} style={{ background: isComplete ? 'var(--color-gold, #C9A84C)' : 'rgba(10,10,10,0.05)' }} />}
                      <div className={`${styles.stepCircle} ${isComplete ? styles.stepComplete : ''} ${isCurrent ? styles.stepCurrent : ''}`}>
                        <step.icon size={18} />
                      </div>
                      <p className={`${styles.stepLabel} ${isComplete ? styles.stepLabelComplete : ''}`}>{step.label}</p>
                    </div>
                  );
                })}
              </div>

              <div className={styles.timeline}>
                {tracked.timeline.map((t, i) => (
                  <div key={i} className={styles.timelineItem}>
                    <Clock size={14} className={styles.timelineIcon} />
                    <div className={styles.timelineMeta}>
                      <p className={styles.timelineStatus}>{t.status}</p>
                      <p className={styles.timelineTime}>{t.date} at {t.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}