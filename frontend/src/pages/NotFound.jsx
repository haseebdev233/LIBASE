import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`${styles.container} container-luxury`}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.title}>Page Not Found</p>
      <p className={styles.message}>The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className={`btn-gold ${styles.cta}`}>Return Home</Link>
    </motion.div>
  );
}
