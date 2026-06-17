import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import useWishlistStore from '../../store/wishlistStore';
import useUIStore from '../../store/uiStore';
import styles from './Navbar.module.css';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  { name: 'Collections', path: '/collections' },
  { name: 'Custom Studio', path: '/custom-studio' },
  { name: 'About', path: '/about' },
];

export default function Navbar({ topOffsetClass = 'top-0' }) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const cartCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.getCount());
  const { openCart, openSearch, toggleMobileMenu, isMobileMenuOpen, closeMobileMenu } = useUIStore();

  const isTransparentPage = location.pathname === '/' || location.pathname === '/about';
  const isSolid = !isTransparentPage || scrolled;
  const iconClass = `transition-colors duration-300 hover:text-gold ${isSolid ? `${styles.textSolid}` : `${styles.textTransparent}`}`;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    closeMobileMenu();
  }, [location, closeMobileMenu]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed ${topOffsetClass} left-0 right-0 z-50 transition-all duration-500 ${
          isSolid
            ? 'bg-cream/98 backdrop-blur-xl border-b border-gold/20 shadow-[0_4px_30px_rgba(201,168,76,0.12)]'
            : 'bg-linear-to-b from-black/60 via-black/20 to-transparent'
        }`}
      >
        <div className={styles.navWrapper}>
          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className={`lg:hidden transition-colors hover:text-gold ${isSolid ? 'text-midnight' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Navigation Links - Desktop */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.slice(0, 3).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-medium tracking-luxury uppercase transition-colors duration-300 hover:text-gold ${
                  location.pathname === link.path ? 'text-gold' : isSolid ? 'text-midnight/70' : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 lg:mx-auto">
            <h1 className="font-heading text-xl sm:text-2xl md:text-3xl tracking-luxury text-gold-gradient font-semibold whitespace-nowrap">
              LIBASÉ
            </h1>
          </Link>

          {/* Navigation Links - Desktop Right */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-medium tracking-luxury uppercase transition-colors duration-300 hover:text-gold ${
                  location.pathname === link.path ? 'text-gold' : isSolid ? 'text-midnight/70' : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              onClick={openSearch}
              className={iconClass}
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link
              to="/wishlist"
              className={`relative ${iconClass}`}
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold text-midnight text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              className={`relative ${iconClass}`}
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold text-midnight text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-70 bg-cream/98 backdrop-blur-2xl lg:hidden flex flex-col items-center justify-center h-full gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={link.path}
                  className={`text-2xl font-heading tracking-luxury uppercase transition-colors hover:text-gold ${
                    location.pathname === link.path ? 'text-gold' : 'text-midnight'
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link
                to="/track-order"
                className="text-sm tracking-luxury uppercase text-gold/60 hover:text-gold transition-colors"
              >
                Track Order
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
