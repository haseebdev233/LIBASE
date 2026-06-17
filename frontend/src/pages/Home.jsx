import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Shield, Truck, Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import axios from 'axios';
import 'swiper/css';
import 'swiper/css/effect-fade';
import gsap from 'gsap';

import SectionHeading from '../components/ui/SectionHeading';
import ProductCard from '../components/ui/ProductCard';
import sampleProducts, { collections } from '../data/products';
import styles from './Home.module.css';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop',
    title: 'Wear Your Culture',
    subtitle: 'SS 2026 Collection',
  },
  {
    image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1920&h=1080&fit=crop',
    title: 'Faisalabad Heritage',
    subtitle: 'Luxury Reimagined',
  },
  {
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&h=1080&fit=crop',
    title: 'Born to Stand Out',
    subtitle: 'Streetwear Collection',
  },
];

const features = [
  {
    icon: Sparkles,
    title: 'Premium Quality',
    desc: 'Crafted from Faisalabad\'s finest long-staple cotton and luxury fabrics.',
  },
  {
    icon: Shield,
    title: 'Authentic Heritage',
    desc: 'Every piece tells the story of Pakistan\'s centuries-old textile legacy.',
  },
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    desc: 'Free shipping across Pakistan with Cash on Delivery available.',
  },
  {
    icon: Star,
    title: 'Limited Editions',
    desc: 'Exclusive drops in small batches — once they\'re gone, they\'re gone.',
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const [products, setProducts] = useState([]);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products?limit=50');
        setProducts(data.products || []);
      } catch (err) {
        console.error('Failed to fetch products', err);
        setProducts(sampleProducts);
      }
    };
    fetchProducts();
  }, []);

  const featuredProducts = products.filter((p) => Array.isArray(p.tags) && p.tags.includes('featured'));
  const newArrivals = products.filter((p) => Array.isArray(p.tags) && p.tags.includes('new'));

  useEffect(() => {
    // GSAP scroll-triggered animations for elements with data-gsap
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-gsap="fade-up"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* ═══════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════ */}
      <section ref={heroRef} className={styles.heroSection}>
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            className={styles.heroSwiperContainer}
          >
            {heroSlides.map((slide, i) => (
              <SwiperSlide key={i}>
                <div
                  className={styles.heroSlide}
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  <div className={styles.heroOverlay} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className={styles.heroContent}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={styles.heroSubtitle}
          >
            {heroSlides[0].subtitle}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className={styles.heroTitle}
          >
            Wear Your <br />
            <span className={styles.heroTitleAccent}>Culture</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className={styles.heroDescription}
          >
            Premium luxury fashion born from the heart of Faisalabad. 
            Where centuries of textile mastery meets contemporary global design.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className={styles.heroButtons}
          >
            <Link to="/shop" className="btn-gold">
              Explore Collection <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn-outline-gold">
              Our Story
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className={styles.scrollIndicator}
        >
          <span className={styles.scrollLabel}>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={styles.scrollLine}
          />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURED PRODUCTS
          ═══════════════════════════════════════ */}
      <section className={`${styles.featuredSection} ${styles.featuredBackground}`}>
        <div className={styles.sectionContainer}>
          <SectionHeading
            subtitle="Curated for You"
            title="Featured Pieces"
            description="Hand-selected premium pieces that define the LIBASÉ aesthetic."
            light
          />
          <div className={styles.productsGrid}>
            {featuredProducts.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
          <div className={styles.viewAllContainer}>
            <Link to="/shop" className="btn-outline-gold">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BRAND STORY EDITORIAL
          ═══════════════════════════════════════ */}
      <section className={styles.brandStorySection}>
        <div className={styles.sectionContainer}>
          <div className={styles.brandStoryGrid}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={styles.brandStoryContent}
            >
              <p className={styles.brandStoryContent}>Our Heritage</p>
              <h2 className={styles.brandStoryHeading}>
                Born in the Heart of <br />
                <span className={styles.brandStoryHeadingAccent}>Faisalabad</span>
              </h2>
              <p className={styles.brandStoryParagraph}>
                LIBASÉ emerges from Pakistan's textile capital — a city that has clothed the world for centuries. 
                We channel this rich heritage into modern luxury, creating pieces that honor our roots while 
                speaking a global design language.
              </p>
              <p className={styles.brandStoryParagraph}>
                Every thread, every stitch, every design choice is a tribute to the artisans of Faisalabad 
                who have perfected their craft across generations.
              </p>
              <Link to="/about" className={styles.brandStoryLink}>
                Read Our Story <ArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={styles.brandStoryImage}
            >
              <div className={styles.brandStoryImageContainer}>
                <img
                  src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&h=1000&fit=crop"
                  alt="Faisalabad textile heritage"
                />
              </div>
              <div className={styles.brandStoryCard}>
                <p className={styles.brandStoryCardNumber}>100+</p>
                <p className={styles.brandStoryCardLabel}>Years of Heritage</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          COLLECTIONS
          ═══════════════════════════════════════ */}
      <section className={styles.collectionsSection}>
        <div className={styles.sectionContainer}>
          <SectionHeading
            subtitle="Discover"
            title="Our Collections"
            description="From streetwear to festive elegance — explore worlds of LIBASÉ."
            light
          />
          <div className={styles.collectionsGrid}>
            {collections.slice(0, 3).map((col, i) => (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <Link to={`/collections/${col.id}`} className={styles.collectionCard}>
                  <img
                    src={col.image}
                    alt={col.name}
                    className={styles.collectionCardImage}
                  />
                  <div className={styles.collectionCardOverlay} />
                  <div className={styles.collectionCardContent}>
                    <p className={styles.collectionCardTagline}>{col.tagline}</p>
                    <h3 className={styles.collectionCardTitle}>{col.name}</h3>
                    <p className={styles.collectionCardDescription}>{col.description}</p>
                    <span className={styles.collectionCardLink}>
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className={styles.collectionsGridSecondary}>
            {collections.slice(3).map((col, i) => (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <Link to={`/collections/${col.id}`} className={`${styles.collectionCard} ${styles.collectionCardWide}`}>
                  <img
                    src={col.image}
                    alt={col.name}
                    className={styles.collectionCardImage}
                  />
                  <div className={styles.collectionCardOverlay} />
                  <div className={styles.collectionCardContent}>
                    <p className={styles.collectionCardTagline}>{col.tagline}</p>
                    <h3 className={styles.collectionCardTitle}>{col.name}</h3>
                    <span className={styles.collectionCardLink}>
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NEW ARRIVALS
          ═══════════════════════════════════════ */}
      <section className={`${styles.featuredSection} ${styles.featuredBackground}`}>
        <div className={styles.sectionContainer}>
          <SectionHeading
            subtitle="Just Dropped"
            title="New Arrivals"
            description="The latest additions to the LIBASÉ universe."
            light
          />
          <div className={styles.productsGrid}>
            {newArrivals.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURES / WHY LIBASÉ
          ═══════════════════════════════════════ */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionContainer}>
          <SectionHeading
            subtitle="The Difference"
            title="Why LIBASÉ"
            description="We don't just make clothes — we craft cultural statements."
            light
          />
          <div className={styles.featuresGrid}>
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={styles.featureCard}
              >
                <div className={styles.featureIcon}>
                  <feat.icon size={24} />
                </div>
                <h4 className={styles.featureTitle}>{feat.title}</h4>
                <p className={styles.featureDescription}>{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════ */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaBackground} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&h=800&fit=crop)' }} />
        <div className={styles.ctaOverlay} />
        <div className={styles.ctaContent}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className={styles.ctaSubtitle}>Custom Design Studio</p>
            <h2 className={styles.ctaTitle}>
              Design Your Own <span className={styles.ctaTitleAccent}>Masterpiece</span>
            </h2>
            <p className={styles.ctaDescription}>
              Choose your fabric, colors, and embroidery. Build a one-of-a-kind piece that's uniquely yours.
            </p>
            <Link to="/custom-studio" className={`btn-gold ${styles.ctaButton}`}>
              Start Creating <Sparkles size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
