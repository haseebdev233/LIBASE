import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import SearchModal from './SearchModal';
import Toast from '../ui/Toast';

// Pages where hero is fullscreen — they handle their own spacing
const FULLSCREEN_HERO_PAGES = ['/', '/about'];

export default function Layout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isFullscreenHero = FULLSCREEN_HERO_PAGES.includes(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (isAdmin) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-0 left-0 right-0 z-60 h-10 overflow-hidden border-b border-gold/30 bg-linear-to-r from-gold via-[#d8b45a] to-gold backdrop-blur-xl text-cream shadow-[0_10px_30px_rgba(201,168,76,0.18)]">
        <div className="flex h-full items-center justify-center overflow-hidden">
          <motion.div
            className="flex w-max items-center gap-8 whitespace-nowrap px-6 text-[10px] font-semibold uppercase tracking-[0.34em] text-cream/95 sm:text-[11px]"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
          >
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="flex items-center gap-8">
                <span className="rounded-full border border-cream/30 bg-cream/15 px-3 py-1 text-[9px] tracking-[0.35em] text-cream sm:text-[10px]">
                  Luxury Edit
                </span>
                <span className="text-cream/80">•</span>
                <span>Premium AI shopping</span>
                <span className="text-cream/80">•</span>
                <span>New collections live now</span>
                <span className="text-cream/80">•</span>
                <span>Fast delivery, luxe details</span>
                <span className="text-cream/80">•</span>
                <span>Shop the latest edit</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <Navbar topOffsetClass="top-10" />
      <main
        className="flex-1"
        style={!isFullscreenHero ? { paddingTop: '146px' } : {}}
      >
        <AnimatePresence mode="wait">
          <Outlet key={location.pathname} />
        </AnimatePresence>
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
      <Toast />
    </div>
  );
}