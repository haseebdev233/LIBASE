import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const footerLinks = {
  shop: [
    { name: 'New Arrivals', path: '/shop?filter=new' },
    { name: 'Best Sellers', path: '/shop?filter=bestseller' },
    { name: 'Streetwear', path: '/collections/streetwear' },
    { name: 'Gym Wear', path: '/collections/gym' },
    { name: 'Tracksuits', path: '/collections/tracksuits' },
    { name: 'Eid Collection', path: '/collections/eid' },
  ],
  company: [
    { name: 'About LIBASÉ', path: '/about' },
    { name: 'Custom Studio', path: '/custom-studio' },
    { name: 'Influencers', path: '/influencers' },
    { name: 'Track Order', path: '/track-order' },
  ],
  support: [
    { name: 'Size Guide', path: '/size-guide' },
    { name: 'Shipping Policy', path: '/shipping' },
    { name: 'Returns & Exchange', path: '/returns' },
    { name: 'Contact Us', path: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-ivory border-t border-midnight/5">
      {/* Newsletter Section */}
      <div className={styles.newsletterSection}>
        <div className={styles.footerWrapper}>
          <div className={styles.newsletterContent}>
            <p className={styles.newsletterTag}>Premium Updates</p>
            <h3 className={styles.newsletterHeading}>
              Join the <span className="text-gold-gradient">LIBASÉ</span> Circle
            </h3>
            <p className={styles.newsletterDescription}>
              Be the first to discover exclusive collections, insider stories, and special offers reserved for our community.
            </p>
            <div className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your email"
                className="input-luxury flex-1 text-sm placeholder:text-gray-400"
              />
              <button className="btn-gold whitespace-nowrap shadow-lg hover:shadow-xl transition-shadow">
                Subscribe
              </button>
            </div>
            <p className={styles.newsletterTrust}>We'll never share your email. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className={styles.mainContent}>
        <div className={styles.footerWrapper}>
          <div className={styles.linksGrid}>
            {/* Brand Column */}
            <div className={styles.brandColumn}>
              <h2 className={`${styles.brandLogo} text-gold-gradient`}>
                LIBASÉ
              </h2>
              <p className={styles.brandDescription}>
                Wear Your Culture. Premium luxury fashion brand from Faisalabad, Pakistan —
                where centuries of textile heritage meets contemporary global design.
              </p>
              <div className={styles.socialIcons}>
                <a href="#" className={styles.socialIcon} aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="#" className={styles.socialIcon} aria-label="YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                </a>
                <a href="#" className={styles.socialIcon} aria-label="TikTok">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.73a8.19 8.19 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.16z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Shop Links */}
            <div style={{ gridColumn: 'span 1' }} className="md:col-span-2">
              <h4 className={styles.sectionHeader}>Shop</h4>
              <ul className={styles.linksList}>
                {footerLinks.shop.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className={styles.footerLink}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div style={{ gridColumn: 'span 1' }} className="md:col-span-2">
              <h4 className={styles.sectionHeader}>Company</h4>
              <ul className={styles.linksList}>
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className={styles.footerLink}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div style={{ gridColumn: 'span 2' }} className="md:col-span-4 lg:col-span-4">
              <h4 className={styles.sectionHeader}>Contact</h4>
              <ul className={styles.linksList}>
                <li className={styles.contactItem}>
                  <div className={styles.contactIconBox}>
                    <MapPin size={14} className="text-gold" />
                  </div>
                  <span className={styles.contactText}>Faisalabad, Punjab, Pakistan</span>
                </li>
                <li className={`${styles.contactItem} ${styles.phone}`}>
                  <div className={styles.contactIconBox}>
                    <Phone size={14} className="text-gold" />
                  </div>
                  <a href="tel:+923001234567" className={styles.contactLink}>+92 300 1234567</a>
                </li>
                <li className={`${styles.contactItem} ${styles.email}`}>
                  <div className={styles.contactIconBox}>
                    <Mail size={14} className="text-gold" />
                  </div>
                  <a href="mailto:hello@libase.pk" className={styles.contactLink}>hello@libase.pk</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className={styles.bottomBar}>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} LIBASÉ. All rights reserved. Made with pride in Faisalabad.
            </p>
            <div className={styles.bottomInfo}>
              <span className={styles.codBadge}>💳 Cash on Delivery</span>
              <span className={styles.divider}>|</span>
              <span className={styles.proudlyPakistani}>🇵🇰 Proudly Pakistani</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
