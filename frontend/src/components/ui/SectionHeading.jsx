import { motion } from 'framer-motion';
import styles from './SectionHeading.module.css';

export default function SectionHeading({ subtitle, title, description, align = 'center', light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={`${styles.container} ${align === 'center' ? styles.containerCenter : styles.containerLeft}`}
    >
      {subtitle && (
        <p className={styles.subtitle}>
          {subtitle}
        </p>
      )}
      <h2 className={`${styles.title} ${light ? styles.titleLight : styles.titleDark}`}>
        {title}
      </h2>
      {description && (
        <p className={`${styles.description} ${light ? styles.descriptionLight : styles.descriptionDark} ${align === 'center' ? styles.descriptionCentered : ''}`}>
          {description}
        </p>
      )}
      {/* Gold accent line */}
      <div className={`${styles.accentLineContainer} ${align === 'center' ? styles.accentLineCentered : ''}`}>
        <div className={styles.accentLine} />
      </div>
    </motion.div>
  );
}
