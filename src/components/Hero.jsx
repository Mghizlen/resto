/* eslint-disable no-unused-vars */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAutoTextContrast } from '../hooks/useAutoTextContrast';
import styles from './Hero.module.css';

export const Hero = ({ 
  backgroundImage = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600',
  title = 'La Maison',
  subtitle = 'Where Every Meal is a Masterpiece',
  backgroundColor = '#2b2b28'
}) => {
  const textColor = useAutoTextContrast(backgroundColor);

  return (
    <section 
      className={styles.hero}
      style={{ 
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className={styles['hero-content']} style={{ color: textColor }}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {subtitle}
        </motion.p>
        <motion.div
          className={styles['hero-buttons']}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link to="/reservations" className={`${styles['hero-btn']} ${styles.primary}`}>
            Reserve a Table
          </Link>
          <Link to="/menu" className={`${styles['hero-btn']} ${styles.secondary}`} style={{ color: textColor, borderColor: textColor }}>
            View Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
