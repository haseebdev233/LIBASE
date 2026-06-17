import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import styles from './Influencer.module.css';

const influencers = [
  { name: 'Ahmed Raza', handle: '@ahmedraza', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop', followers: '120K' },
  { name: 'Sara Khan', handle: '@sarastyle', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop', followers: '85K' },
  { name: 'Hassan Ali', handle: '@hassanfits', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop', followers: '200K' },
  { name: 'Ayesha Malik', handle: '@ayesham', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop', followers: '150K' },
  { name: 'Usman Sheikh', handle: '@usmanstreetwear', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop', followers: '95K' },
  { name: 'Fatima Noor', handle: '@fatimanoor', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop', followers: '180K' },
];

export default function Influencer() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.container}>
      <header className={styles.heroHeader}>
        <div className={styles.heroContent}>
          <p className={styles.heroTagline}>Community</p>
          <h1 className={styles.heroTitle}>LIBASÉ Ambassadors</h1>
          <p className={styles.heroSubtitle}>The faces of modern Pakistani luxury</p>
        </div>
      </header>

      <main className={styles.grid}>
        {influencers.map((inf, i) => (
          <motion.div key={inf.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <a className={styles.cardLink} href="#" onClick={e => e.preventDefault()}>
              <img src={inf.image} alt={inf.name} className={styles.cardImage} />
              <div className={styles.cardOverlay} />
              <div className={styles.cardContent}>
                <h3 className={styles.cardName}>{inf.name}</h3>
                <p className={styles.cardHandle}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> {inf.handle}</p>
                <p className={styles.cardFollowers}>{inf.followers} followers</p>
              </div>
            </a>
          </motion.div>
        ))}

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={styles.ctaSection}>
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Become a LIBASÉ Ambassador</h2>
            <p className={styles.ctaText}>Join our exclusive influencer program. Get early access to drops, custom pieces, and exclusive commission rates.</p>
            <a href="mailto:influencers@libase.pk" className={`btn-gold ${styles.ctaButton}`}>Apply Now <ExternalLink size={16} /></a>
          </div>
        </motion.div>
      </main>
    </motion.div>
  );
}