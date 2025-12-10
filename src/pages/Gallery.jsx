import { useState } from 'react';
import { ScrollAnimationWrapper } from '../components/ScrollAnimationWrapper';
import { Lightbox } from '../components/Lightbox';
import styles from './Gallery.module.css';

export const Gallery = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = ['All', 'Interior', 'Dishes', 'Coffee', 'Events'];

  const images = [
    { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200', category: 'Interior', alt: 'Restaurant interior', size: 'tall' },
    { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200', category: 'Interior', alt: 'Cozy dining area' },
    { url: 'https://images.unsplash.com/photo-1476124369491-a4ef163eb6e8?w=1200', category: 'Dishes', alt: 'Truffle risotto' },
    { url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200', category: 'Dishes', alt: 'Filet mignon', size: 'wide' },
    { url: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=1200', category: 'Coffee', alt: 'Cappuccino' },
    { url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200', category: 'Coffee', alt: 'Latte art' },
    { url: 'https://images.unsplash.com/photo-1558030006-450675393462?w=1200', category: 'Dishes', alt: 'Beef wellington' },
    { url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200', category: 'Events', alt: 'Private dining', size: 'wide' },
    { url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1200', category: 'Dishes', alt: 'Grilled salmon' },
    { url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200', category: 'Interior', alt: 'Bar area' },
    { url: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=1200', category: 'Dishes', alt: 'Chocolate lava cake' },
    { url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200', category: 'Coffee', alt: 'Pour over coffee', size: 'tall' },
    { url: 'https://images.unsplash.com/photo-1530062845289-9109b2c9c868?w=1200', category: 'Events', alt: 'Celebration dinner' },
    { url: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=1200', category: 'Dishes', alt: 'Crème brûlée' },
  ];

  const filteredImages = selectedFilter === 'All'
    ? images
    : images.filter(img => img.category === selectedFilter);

  const handleImageClick = (index) => {
    const actualIndex = images.findIndex(img => img === filteredImages[index]);
    setLightboxIndex(actualIndex);
  };

  const handleNavigate = (direction) => {
    if (direction === 'next') {
      setLightboxIndex((prev) => (prev + 1) % images.length);
    } else {
      setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <div className={styles['gallery-page']}>
      <div className={styles['gallery-header']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h1>Our Gallery</h1>
          <p>A visual journey through La Maison</p>
        </ScrollAnimationWrapper>
      </div>

      <div className={styles['gallery-container']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <div className={styles['gallery-filters']}>
            {filters.map((filter) => (
              <button
                key={filter}
                className={`${styles['filter-btn']} ${
                  selectedFilter === filter ? styles.active : ''
                }`}
                onClick={() => setSelectedFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </ScrollAnimationWrapper>

        <div className={styles['gallery-grid']}>
          {filteredImages.map((image, index) => (
            <ScrollAnimationWrapper
              key={index}
              animation="scaleIn"
              delay={index * 0.05}
              className={`${styles['gallery-item']} ${image.size ? styles[image.size] : ''}`}
            >
              <div onClick={() => handleImageClick(index)}>
                <img
                  src={image.url}
                  alt={image.alt}
                  className={styles['gallery-image']}
                  loading="lazy"
                />
                <div className={styles['gallery-overlay']}>
                  <h3>{image.alt}</h3>
                </div>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
};
