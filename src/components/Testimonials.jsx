import { ScrollAnimationWrapper } from './ScrollAnimationWrapper';
import styles from './Testimonials.module.css';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Food Critic',
      avatar: 'https://i.pravatar.cc/150?img=1',
      rating: 5,
      text: 'An exceptional dining experience! The attention to detail and quality of ingredients is outstanding.',
    },
    {
      name: 'Michael Chen',
      role: 'Regular Guest',
      avatar: 'https://i.pravatar.cc/150?img=2',
      rating: 5,
      text: 'The ambiance is perfect for both business meetings and romantic dinners. Highly recommended!',
    },
    {
      name: 'Emma Williams',
      role: 'Coffee Enthusiast',
      avatar: 'https://i.pravatar.cc/150?img=3',
      rating: 5,
      text: 'Best coffee in town! The baristas really know their craft and the pastries are divine.',
    },
  ];

  return (
    <section className={styles.testimonials}>
      <div className={styles['testimonials-container']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h2 className="section-title">What Our Guests Say</h2>
          <p className="section-subtitle">
            Real experiences from real people
          </p>
        </ScrollAnimationWrapper>

        <div className={styles['testimonials-grid']}>
          {testimonials.map((testimonial, index) => (
            <ScrollAnimationWrapper
              key={index}
              animation="fadeUp"
              delay={index * 0.15}
            >
              <div className={styles['testimonial-card']}>
                <div className={styles['testimonial-rating']}>
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className={styles['testimonial-text']}>"{testimonial.text}"</p>
                <div className={styles['testimonial-author']}>
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className={styles['author-avatar']}
                  />
                  <div className={styles['author-info']}>
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>

        <ScrollAnimationWrapper animation="fadeUp" delay={0.5}>
          <button className={styles['view-all-btn']}>See All Reviews</button>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
};
