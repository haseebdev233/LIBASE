import { motion } from 'framer-motion';
import { MapPin, Award, Heart, Sparkles } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import styles from './About.module.css';

const values = [
  { icon: Award, title: 'Heritage Craftsmanship', desc: 'Every piece reflects generations of Faisalabad\'s textile mastery.' },
  { icon: Sparkles, title: 'Modern Innovation', desc: 'We blend traditional techniques with cutting-edge fashion design.' },
  { icon: Heart, title: 'Cultural Pride', desc: 'Proudly Pakistani, designed for the world.' },
  { icon: MapPin, title: 'Made in Faisalabad', desc: 'The textile capital of Pakistan — our home, our identity.' },
];

const timeline = [
  { year: '2023', title: 'The Vision', desc: 'Born from a dream to put Faisalabad fashion on the global luxury map.' },
  { year: '2024', title: 'First Collection', desc: 'Launched with 50 pieces — sold out in 48 hours.' },
  { year: '2025', title: 'Going Digital', desc: 'Launched our eCommerce platform to reach customers nationwide.' },
  { year: '2026', title: 'The Future', desc: 'Expanding globally while keeping our roots firmly in Faisalabad.' },
];

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className={styles.heroSection}>
        <img src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&h=1080&fit=crop" alt="Faisalabad textile" className={styles.heroImage} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <div className={styles.heroContentWrapper}>
            <p className={styles.heroTagline}>Our Story</p>
            <h1 className={styles.heroTitle}>About <span className={styles.heroTitleAccent}>LIBASÉ</span></h1>
            <p className={styles.heroDescription}>Where centuries of Pakistani textile heritage meets contemporary luxury fashion.</p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className={styles.missionSection}>
        <div className={styles.missionContainer}>
          <div className={styles.missionGrid}>
            <div>
              <span className={styles.missionLabel}>Our Mission</span>
              <h2 className={styles.missionTitle}>Redefining Pakistani Fashion for the World</h2>
              <p className={styles.missionText}>Faisalabad — known as the "Manchester of Pakistan" — has been the beating heart of the country's textile industry for over a century. Millions of yards of fabric flow from its looms each year, clothing people across continents.</p>
              <p className={styles.missionText}>Yet, the world rarely associates this heritage with luxury. LIBASÉ exists to change that narrative. We take the finest fabrics born from Faisalabad's looms and transform them into globally competitive luxury fashion that stands shoulder to shoulder with the world's best.</p>
            </div>
            <div className={styles.missionImage}>
              <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&h=800&fit=crop" alt="LIBASÉ studio" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.valuesSection}>
        <div className={styles.valuesContainer}>
          <SectionHeading subtitle="What We Stand For" title="Our Values" light />
          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={styles.valueCard}>
                <v.icon size={32} className={styles.valueIcon} />
                <h4 className={styles.valueTitle}>{v.title}</h4>
                <p className={styles.valueDesc}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.timelineContainer}>
          <SectionHeading subtitle="Our Journey" title="The LIBASÉ Story" light />
          <div className={styles.timelineContent}>
            {timeline.map((t, i) => (
              <motion.div key={t.year} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={styles.timelineItem}>
                <div className={styles.timelineYear}>{t.year}</div>
                <div className={styles.timelineItemContent}>
                  <h4 className={styles.timelineItemTitle}>{t.title}</h4>
                  <p className={styles.timelineItemDesc}>{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
