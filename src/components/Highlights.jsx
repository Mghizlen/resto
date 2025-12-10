import { ScrollAnimationWrapper } from './ScrollAnimationWrapper';
import styles from './Highlights.module.css';

export const Highlights = () => {
  const highlights = [
    {
      icon: '🍽️',
      title: 'Exquisite Cuisine',
      description: 'Savor dishes crafted with the finest ingredients and culinary artistry.',
    },
    {
      icon: '☕',
      title: 'Artisan Coffee',
      description: 'Experience hand-brewed coffee made by expert baristas.',
    },
    {
      icon: '✨',
      title: 'Warm Ambiance',
      description: 'Relax in our cozy, elegantly designed dining space.',
    },
    {
      icon: '📍',
      title: 'Prime Location',
      description: 'Conveniently located in the heart of downtown.',
    },
  ];

  return (
    <section className={styles.highlights}>
      <div className={styles['highlights-container']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h2 className={styles['section-title']}>Why Choose La Maison</h2>
          <p className={styles['section-subtitle']}>
            Discover what makes us special
          </p>
        </ScrollAnimationWrapper>

        <div className={styles['highlights-grid']}>
          {highlights.map((highlight, index) => (
            <ScrollAnimationWrapper
              key={index}
              animation="scaleIn"
              delay={index * 0.1}
            >
              <div className={styles['highlight-card']}>
                <div className={styles['highlight-icon']}>{highlight.icon}</div>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};
