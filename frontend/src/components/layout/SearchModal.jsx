import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import axios from 'axios';
import sampleProducts from '../../data/products';
import useUIStore from '../../store/uiStore';
import styles from './SearchModal.module.css';

export default function SearchModal() {
  const { isSearchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
      
      if (allProducts.length === 0) {
        axios.get('/api/products?limit=100').then(res => {
          setAllProducts(res.data.products || []);
        }).catch(err => {
          console.error('Search init err', err);
          setAllProducts(sampleProducts);
        });
      }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!isSearchOpen) setQuery('');
  }, [isSearchOpen]);

  useEffect(() => {
    if (query.length > 1) {
      const filtered = allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.collection.toLowerCase().includes(query.toLowerCase())
      );
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query, allProducts]);

  const handleSelect = (slug) => {
    navigate(`/product/${slug}`);
    closeSearch();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?search=${encodeURIComponent(query)}`);
      closeSearch();
    }
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={styles.backdrop}
        >
          <div className={styles.container}>
            {/* Close button */}
            <button
              onClick={closeSearch}
              className={styles.closeButton}
              aria-label="Close search"
            >
              <X size={28} />
            </button>

            {/* Search Input */}
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputWrapper}>
                <Search size={24} className={styles.searchIcon} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, collections..."
                  className={styles.input}
                />
              </div>
            </form>

            {/* Results */}
            <div className={styles.resultsContainer}>
              {query.length > 1 && results.length === 0 && (
                <p className={styles.noResults}>No products found for "{query}"</p>
              )}
              
              {results.length > 0 && (
                <div>
                  <p className={styles.resultsLabel}>
                    {results.length} result{results.length !== 1 ? 's' : ''}
                  </p>
                  <div className={styles.resultsList}>
                    {results.map((product, i) => (
                      <motion.button
                        key={product._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => handleSelect(product.slug)}
                        className={styles.resultItem}
                      >
                        <div className={styles.resultImage}>
                          <img
                            src={product.images[0]}
                            alt={product.name}
                          />
                        </div>
                        <div className={styles.resultContent}>
                          <h4 className={styles.resultTitle}>
                            {product.name}
                          </h4>
                          <p className={styles.resultCollection}>{product.collection}</p>
                        </div>
                        <span className={styles.resultPrice}>
                          PKR {(product.discountPrice || product.price).toLocaleString()}
                        </span>
                        <ArrowRight size={16} className={styles.resultArrow} />
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Links */}
              {query.length === 0 && (
                <div className={styles.quickLinksSection}>
                  <p className={styles.quickLinksLabel}>Popular Searches</p>
                  <div className={styles.quickLinksList}>
                    {['Oversized', 'Tracksuit', 'Polo', 'Gym Wear', 'Eid Collection', 'Hoodie'].map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className={styles.quickLink}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
