import { Link } from 'react-router-dom';
import { ScrollAnimationWrapper } from './ScrollAnimationWrapper';
import { useAutoTextContrast } from '../hooks/useAutoTextContrast';
import styles from './FinalCTA.module.css';

export const FinalCTA = ({
  backgroundImage = 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1600',
  backgroundColor = '#2b2b28',
}) => {
  const textColor = useAutoTextContrast(backgroundColor);

  return (
    <section
      className={styles['final-cta']}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className={styles['cta-content']} style={{ color: textColor }}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h2>Ready for an Unforgettable Experience?</h2>
        </ScrollAnimationWrapper>
        <ScrollAnimationWrapper animation="fadeUp" delay={0.2}>
          <p>
            Reserve your table today and let us create a memorable dining
            experience for you and your loved ones.
          </p>
        </ScrollAnimationWrapper>
        <ScrollAnimationWrapper animation="scaleIn" delay={0.4}>
          <Link to="/reservations" className={styles['cta-button']}>
            Make a Reservation
          </Link>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
};
