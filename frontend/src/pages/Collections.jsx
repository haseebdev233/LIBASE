import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import sampleProducts, { collections } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import styles from './Collections.module.css';

export default function Collections() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchProducts = async () => {
        try {
          setLoading(true);
          const { data } = await axios.get(`/api/products?limit=100`);
          setProducts((data.products || []).filter(p => p.collection === id));
        } catch (err) {
          console.error('Failed to fetch collection products', err);
          setProducts(sampleProducts.filter(p => p.collection === id));
        } finally {
          setLoading(false);
        }
      };
      fetchProducts();
    }
  }, [id]);

  if (id) {
    const col = collections.find(c => c.id === id);
    if (!col) return <div className={styles.notFoundContainer}>Collection not found</div>;
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.container}>
        <div className={styles.heroSection}>
          <img src={col.image} alt={col.name} className={styles.heroImage} />
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <div className={styles.heroContentWrapper}>
              <p className={styles.heroTagline}>{col.tagline}</p>
              <h1 className={styles.heroTitle}>{col.name}</h1>
              <p className={styles.heroDescription}>{col.description}</p>
            </div>
          </div>
        </div>
        <div className={styles.productsSection}>
          <p className={styles.productsCount}>{products.length} products</p>
          {loading ? (
            <p className={styles.emptyMessage}>Loading products...</p>
          ) : products.length > 0 ? (
            <div className={styles.productsGrid}>
              {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          ) : <p className={styles.emptyMessage}>Coming soon — stay tuned.</p>}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.container}>
      <div className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <p className={styles.pageHeaderTagline}>Explore</p>
          <h1 className={styles.pageHeaderTitle}>Collections</h1>
        </div>
      </div>
      <div className={styles.collectionsContainer}>
        <div className={styles.collectionsGrid}>
          {collections.map((col, i) => (
            <motion.div key={col.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Link to={`/collections/${col.id}`} className={styles.collectionCardLink}>
                <img src={col.image} alt={col.name} className={styles.collectionCardImage} />
                <div className={styles.collectionCardOverlay} />
                <div className={styles.collectionCardContent}>
                  <p className={styles.collectionCardTagline}>{col.tagline}</p>
                  <h3 className={styles.collectionCardTitle}>{col.name}</h3>
                  <span className={styles.collectionCardArrow}><ArrowRight size={14} className={styles.arrowIcon} /></span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}