import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown, Grid3X3, LayoutGrid } from 'lucide-react';
import axios from 'axios';
import sampleProducts from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import styles from './Shop.module.css';

const categories = ['All', 'Oversized', 'Polos', 'Tracksuits', 'Gym', 'Streetwear'];
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const filterTag = searchParams.get('filter') || '';
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [sortBy, setSortBy] = useState('newest');
  const [gridCols, setGridCols] = useState(4);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/products?limit=100');
        setProducts(data.products || []);
      } catch (err) {
        console.error('Failed to fetch products', err);
        setProducts(sampleProducts);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const toggleSize = (size) => {
    setSelectedSizes((prev) => prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]);
  };

  const filteredProducts = useMemo(() => {
    let prods = [...products];
    if (searchQuery) prods = prods.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()));
    if (filterTag) prods = prods.filter(p => Array.isArray(p.tags) && p.tags.includes(filterTag));
    if (selectedCategory !== 'All') prods = prods.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    if (selectedSizes.length > 0) prods = prods.filter(p => Array.isArray(p.sizes) && selectedSizes.some(s => p.sizes.includes(s)));
    prods = prods.filter(p => { const price = p.discountPrice || p.price; return price >= priceRange[0] && price <= priceRange[1]; });
    switch (sortBy) {
      case 'price-asc': prods.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price)); break;
      case 'price-desc': prods.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price)); break;
      case 'popular': prods.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0)); break;
    }
    return prods;
  }, [products, selectedCategory, selectedSizes, priceRange, sortBy, searchQuery, filterTag]);

  const clearFilters = () => { setSelectedCategory('All'); setSelectedSizes([]); setPriceRange([0, 15000]); setSortBy('newest'); };
  const hasActiveFilters = selectedCategory !== 'All' || selectedSizes.length > 0 || priceRange[1] < 15000;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.container}>
      <div className={styles.headerSection}>
        <div className={styles.headerContent}>
          <p className={styles.headerSubtitle}>Collection</p>
          <h1 className={styles.headerTitle}>{searchQuery ? `Results for "${searchQuery}"` : 'Shop All'}</h1>
          <p className={styles.headerCount}>{filteredProducts.length} products</p>
        </div>
      </div>
      <div className={styles.controlsContainer}>
        <div className={styles.controlsBar}>
          <div className={styles.controlsLeft}>
            <button onClick={() => setShowFilters(!showFilters)} className={styles.filterButton}>
              <SlidersHorizontal size={16} /> Filters {hasActiveFilters && <span className={styles.filterBadge} />}
            </button>
            {hasActiveFilters && <button onClick={clearFilters} className={styles.clearFiltersButton}>Clear all</button>}
          </div>
          <div className={styles.controlsRight}>
            <div className={styles.gridToggleContainer}>
              <button onClick={() => setGridCols(3)} className={`${styles.gridToggleButton} ${gridCols === 3 ? styles.gridToggleButtonActive : ''}`}><LayoutGrid size={16} /></button>
              <button onClick={() => setGridCols(4)} className={`${styles.gridToggleButton} ${gridCols === 4 ? styles.gridToggleButtonActive : ''}`}><Grid3X3 size={16} /></button>
            </div>
            <div className={styles.sortSelectWrapper}>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={styles.sortSelect}>
                {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{ opt.label}</option>)}
              </select>
              <ChevronDown size={14} className={styles.sortSelectIcon} />
            </div>
          </div>
        </div>
        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className={styles.filtersPanel}>
              <div className={`glass ${styles.filtersPanelContent}`}>
                <div className={styles.filterGroup}>
                  <h4>Category</h4>
                  <div className={styles.categoryButtons}>
                    {categories.map(cat => (
                      <button key={cat} onClick={() => setSelectedCategory(cat)} className={`${styles.categoryButton} ${selectedCategory === cat ? styles.categoryButtonActive : styles.categoryButtonInactive}`}>{cat}</button>
                    ))}
                  </div>
                </div>
                <div className={styles.filterGroup}>
                  <h4>Size</h4>
                  <div className={styles.sizeButtons}>
                    {sizes.map(size => (
                      <button key={size} onClick={() => toggleSize(size)} className={`${styles.sizeButton} ${selectedSizes.includes(size) ? styles.sizeButtonActive : styles.sizeButtonInactive}`}>{size}</button>
                    ))}
                  </div>
                </div>
                <div className={styles.filterGroup}>
                  <h4>Price: up to PKR {priceRange[1].toLocaleString()}</h4>
                  <input type="range" min="0" max="15000" step="500" value={priceRange[1]} onChange={(e) => setPriceRange([0, parseInt(e.target.value)])} className={styles.priceInput} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {filteredProducts.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyStateTitle}>No products found</p>
            <button onClick={clearFilters} className={`btn-outline-gold ${styles.emptyStateButton}`}>Clear Filters</button>
          </div>
        ) : (
          <div className={gridCols === 3 ? styles.productsGridThreeColumns : styles.productsGrid}>
            {filteredProducts.map((product, i) => <ProductCard key={product._id} product={product} index={i} />)}
          </div>
        )}
      </div>
    </motion.div>
  );
}