/* eslint-disable no-unused-vars */
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Lightbox.module.css';

export const Lightbox = ({ images, currentIndex, onClose, onNavigate }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onNavigate]);

  if (currentIndex === null) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={styles.lightbox}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <div className={styles['lightbox-content']} onClick={(e) => e.stopPropagation()}>
          <button
            className={styles['lightbox-close']}
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>

          <motion.img
            key={currentIndex}
            src={images[currentIndex].url}
            alt={images[currentIndex].alt}
            className={styles['lightbox-image']}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          />

          {images.length > 1 && (
            <>
              <button
                className={`${styles['lightbox-nav']} ${styles.prev}`}
                onClick={() => onNavigate('prev')}
                aria-label="Previous"
              >
                ‹
              </button>
              <button
                className={`${styles['lightbox-nav']} ${styles.next}`}
                onClick={() => onNavigate('next')}
                aria-label="Next"
              >
                ›
              </button>
            </>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
