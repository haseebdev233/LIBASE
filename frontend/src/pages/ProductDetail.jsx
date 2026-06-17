import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag, Minus, Plus, ArrowLeft, Truck, Shield, RotateCcw, MessageSquare } from 'lucide-react';
import axios from 'axios';
import sampleProducts, { reviews as sampleReviews } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import useCartStore from '../store/cartStore';
import useWishlistStore from '../store/wishlistStore';
import useUIStore from '../store/uiStore';
import styles from './ProductDetail.module.css';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [productReviews, setProductReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showBargain, setShowBargain] = useState(false);
  const [offerPrice, setOfferPrice] = useState('');
  const [bargainStatus, setBargainStatus] = useState(null);
  const [showSizeRec, setShowSizeRec] = useState(false);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [recommendedSize, setRecommendedSize] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/products?limit=100');
        const prods = data.products || [];
        const found = prods.find(p => p.slug === slug);
        if (found) {
          setProduct(found);
          setRelatedProducts(prods.filter(p => p.id !== found.id && p.collection === found.collection).slice(0, 4));
          setSelectedColor(found.colors?.[0]?.name || '');
          setSelectedImage(0);

          // Fetch live reviews
          const reviewsRes = await axios.get(`/api/reviews/${found.id}`);
          setProductReviews(reviewsRes.data || []);
        }
      } catch (err) {
        console.error('Failed to fetch product', err);
        const found = sampleProducts.find(p => p.slug === slug);
        if (found) {
          setProduct(found);
          setRelatedProducts(sampleProducts.filter(p => p._id !== found._id && p.collection === found.collection).slice(0, 4));
          setSelectedColor(found.colors?.[0]?.name || '');
          setProductReviews(sampleReviews.filter(r => r.productId === found._id));
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  const addItem = useCartStore(s => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { addToast, openCart } = useUIStore();

  if (loading) {
    return <div className={styles.container} style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading product...</div>;
  }

  if (!product) {
    return <div className={styles.container} style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Product not found.</div>;
  }

  const wishlisted = isInWishlist(product.id);
  const price = product.discountPrice || product.price;

  const handleAddToCart = () => {
    if (!selectedSize) { addToast('Please select a size', 'error'); return; }
    addItem(product, selectedSize, selectedColor, quantity);
    addToast(`${product.name} added to bag`, 'success');
    openCart();
  };

  const [counterPrice, setCounterPrice] = useState(null);

  const handleBargain = async () => {
    const offer = parseInt(offerPrice);
    if (!offer) return;
    try {
      const res = await axios.post('/api/bargain', {
        productId: product.id,
        offerPrice: offer,
        originalPrice: price,
        customerName: 'Guest',
        customerPhone: 'N/A'
      });
      setBargainStatus(res.data.status === 'countered' ? 'counter' : res.data.status);
      if (res.data.status === 'countered') {
        setCounterPrice(res.data.counterPrice);
      }
    } catch (err) {
      console.error(err);
      addToast('Failed to submit offer', 'error');
    }
  };

  const handleSizeRecommend = () => {
    const h = parseInt(height); const w = parseInt(weight);
    if (!h || !w) return;
    let size;
    if (h < 165 && w < 60) size = 'S';
    else if (h < 175 && w < 75) size = 'M';
    else if (h < 185 && w < 90) size = 'L';
    else if (h < 195 && w < 105) size = 'XL';
    else size = 'XXL';
    setRecommendedSize(size);
    setSelectedSize(size);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.container}>
      <div className={styles.contentWrapper}>
        <Link to="/shop" className={styles.breadcrumb}>
          <ArrowLeft size={16} /> Back to Shop
        </Link>
        <div className={styles.mainGrid}>
          {/* Images */}
          <div className={styles.gallerySection}>
            <div className={styles.mainImage}>
              <motion.img key={selectedImage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} src={product.images?.[selectedImage] || ''} alt={product.name} />
            </div>
            {product.images && product.images.length > 1 && (
              <div className={styles.thumbnailsGrid}>
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`${styles.thumbnail} ${i === selectedImage ? styles.active : ''}`}>
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className={styles.detailsSection}>
            {product.badge && <span className={styles.productBadge}>{product.badge}</span>}
            <h1 className={styles.productTitle}>{product.name}</h1>
            <div className={styles.ratingContainer}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => <Star key={i} size={14} className={`${styles.star} ${i < Math.floor(product.rating || 5) ? 'fill-gold text-gold' : 'text-gray-300'}`} />)}
              </div>
              <span className={styles.ratingText}>{product.rating || 5.0} ({product.reviewCount || 0} reviews)</span>
            </div>
            <div className={styles.priceSection}>
              {product.discountPrice ? (
                <>
                  <span className={styles.priceDisplay}>PKR {Number(product.discountPrice).toLocaleString()}</span>
                  <span className={styles.originalPriceText}>PKR {Number(product.price).toLocaleString()}</span>
                  <span className={styles.discountBadge}>{Math.round((1 - product.discountPrice / product.price) * 100)}% OFF</span>
                </>
              ) : <span className={styles.priceDisplay}>PKR {Number(product.price).toLocaleString()}</span>}
            </div>
            <p className={styles.description}>{product.description}</p>

            {/* Color */}
            {product.colors && product.colors.length > 0 && (
              <div className={styles.colorSelector}>
                <p className={styles.colorLabel}>Color: <span className={styles.selectedColor}>{selectedColor}</span></p>
                <div className={styles.colorGrid}>
                  {product.colors.map(c => (
                    <button key={c.name} onClick={() => setSelectedColor(c.name)} className={`${styles.colorButton} ${selectedColor === c.name ? styles.active : ''}`} style={{ backgroundColor: c.hex || '#000' }} title={c.name} />
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            {product.sizes && product.sizes.length > 0 && (
              <div className={styles.sizeSelector}>
                <div className={styles.sizeHeader}>
                  <p className={styles.sizeLabel}>Size</p>
                  <button onClick={() => setShowSizeRec(!showSizeRec)} className={styles.sizeGuideButton}>AI Size Guide</button>
                </div>
                <div className={styles.sizeGrid}>
                  {product.sizes.map(s => (
                    <button key={s} onClick={() => setSelectedSize(s)} className={`${styles.sizeButton} ${selectedSize === s ? styles.active : ''} ${s === recommendedSize ? styles.recommended : ''}`}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            {/* AI Size Recommendation */}
            {showSizeRec && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className={styles.sizeRecommendation}>
                <span className={styles.sizeRecommendationTitle}>AI Size Recommendation</span>
                <div className={styles.sizeRecommendationInputs}>
                  <input value={height} onChange={e => setHeight(e.target.value)} placeholder="Height (cm)" className={`${styles.recommendationInput} input-luxury`} />
                  <input value={weight} onChange={e => setWeight(e.target.value)} placeholder="Weight (kg)" className={`${styles.recommendationInput} input-luxury`} />
                </div>
                <button onClick={handleSizeRecommend} className={`${styles.sizeRecommendationButton} btn-gold`}>Get Recommendation</button>
                {recommendedSize && <p className={styles.sizeRecommendationResult}>✓ We recommend size <strong>{recommendedSize}</strong> for you</p>}
              </motion.div>
            )}

            {/* Quantity & Add to Cart */}
            <div className={styles.quantitySection}>
              <div className={styles.quantityBox}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className={styles.quantityButton}><Minus size={16} /></button>
                <span className={styles.quantityDisplay}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className={styles.quantityButton}><Plus size={16} /></button>
              </div>
              <button onClick={handleAddToCart} className={`${styles.addToCartButton} btn-gold`}>
                <ShoppingBag size={16} /> Add to Bag
              </button>
              <button onClick={() => { toggleItem(product); addToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', 'info'); }} className={`${styles.wishlistButton} ${wishlisted ? styles.active : ''}`}>
                <Heart size={18} className={styles.wishlistIcon} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Bargaining */}
            <div className={styles.bargainingSection}>
              <button onClick={() => setShowBargain(!showBargain)} className={styles.bargainingButton}>
                <MessageSquare size={16} /> Make an Offer
              </button>
              {showBargain && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className={styles.bargainingForm}>
                  <p className={styles.bargainingText}>Suggest your price for this item</p>
                  <div className={styles.bargainingInputContainer}>
                    <input value={offerPrice} onChange={e => setOfferPrice(e.target.value)} placeholder="Your offer (PKR)" className={`${styles.bargainingInput} input-luxury`} type="number" />
                    <button onClick={handleBargain} className={`${styles.bargainingSubmitButton} btn-gold`}>Submit</button>
                  </div>
                  {bargainStatus === 'accepted' && <p className={`${styles.bargainingStatus} ${styles.bargainingAccepted}`}>✓ Offer accepted! Add to cart at your price.</p>}
                  {bargainStatus === 'rejected' && <p className={`${styles.bargainingStatus} ${styles.bargainingRejected}`}>✗ Sorry, that offer is too low.</p>}
                  {bargainStatus === 'counter' && <p className={`${styles.bargainingStatus} ${styles.bargainingCounter}`}>↔ Counter offer: PKR {Number(counterPrice || Math.round(price * 0.9)).toLocaleString()}</p>}
                </motion.div>
              )}
            </div>

            {/* Trust badges */}
            <div className={styles.trustBadges}>
              <div className={styles.trustBadgeItem}>
                <Truck size={20} className={styles.trustBadgeIcon} />
                <p className={styles.trustBadgeText}>Free Shipping</p>
              </div>
              <div className={styles.trustBadgeItem}>
                <Shield size={20} className={styles.trustBadgeIcon} />
                <p className={styles.trustBadgeText}>Quality Guarantee</p>
              </div>
              <div className={styles.trustBadgeItem}>
                <RotateCcw size={20} className={styles.trustBadgeIcon} />
                <p className={styles.trustBadgeText}>Easy Returns</p>
              </div>
            </div>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className={styles.featuresSection}>
                <span className={styles.featuresTitle}>Features</span>
                <ul className={styles.featuresList}>
                  {product.features.map((f, i) => <li key={i} className={styles.featureItem}><span className={styles.featureBullet} />{f}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className={styles.reviewsSection}>
          <h2 className={styles.reviewsTitle}>Customer Reviews</h2>
          {productReviews.length > 0 ? (
            <div className={styles.reviewsGrid}>
              {productReviews.map(r => (
                <div key={r.id || r._id} className={styles.reviewCard}>
                  <div className={styles.reviewStars}>{[...Array(5)].map((_, i) => <Star key={i} size={12} className={`${styles.reviewStar} ${i < r.rating ? 'fill-gold text-gold' : 'text-gray-300'}`} />)}</div>
                  <p className={styles.reviewComment}>{r.comment}</p>
                  <p className={styles.reviewMeta}>{r.name} · {r.date}</p>
                </div>
              ))}
            </div>
          ) : <p className={styles.noReviewsMessage}>No reviews yet. Be the first to review!</p>}
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className={styles.relatedSection}>
            <h2 className={styles.relatedTitle}>You May Also Like</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}