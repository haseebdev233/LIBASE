import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import useWishlistStore from '../store/wishlistStore';
import styles from './Wishlist.module.css';

export default function Wishlist() {
  const { items } = useWishlistStore();

  if (items.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`${styles.empty} container-luxury navbar-offset`}>
        <Heart size={48} className={`${styles.icon} text-gray-400 mb-4`} />
        <h1 className={`${styles.title} font-heading text-midnight mb-4`}>Your Wishlist is Empty</h1>
        <p className={`${styles.subtitle} text-gray-600 mb-8`}>Save your favorite pieces for later</p>
        <Link to="/shop" className="btn-gold">Browse Collection <ArrowRight size={16} /></Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`${styles.container} navbar-offset`}>
      <div className="container-luxury">
        <h1 className={`${styles.heading} font-heading text-midnight mb-10`}>Wishlist</h1>
        <div className={styles.grid}>
          {items.map((product, i) => <ProductCard key={product._id} product={product} index={i} />)}
        </div>
      </div>
    </motion.div>
  );
}