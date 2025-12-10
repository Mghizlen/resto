import { ScrollAnimationWrapper } from './ScrollAnimationWrapper';
import { DishCard } from './DishCard';
import styles from './FeaturedDishes.module.css';

export const FeaturedDishes = () => {
  const dishes = [
    {
      name: 'Truffle Risotto',
      price: 28,
      description: 'Creamy Italian risotto infused with black truffle essence',
      image: 'https://images.unsplash.com/photo-1476124369491-a4ef163eb6e8?w=800',
      tags: ['V', 'Chef Special'],
    },
    {
      name: 'Grilled Salmon',
      price: 32,
      description: 'Atlantic salmon with lemon butter and seasonal vegetables',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800',
      tags: ['GF'],
    },
    {
      name: 'Beef Wellington',
      price: 42,
      description: 'Premium beef wrapped in puff pastry with mushroom duxelles',
      image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800',
      tags: ['Chef Special'],
    },
    {
      name: 'Caesar Salad',
      price: 16,
      description: 'Crisp romaine with house-made dressing and parmesan',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800',
      tags: ['V'],
    },
    {
      name: 'Lobster Linguine',
      price: 38,
      description: 'Fresh lobster meat with garlic butter linguine',
      image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800',
      tags: ['Chef Special'],
    },
  ];

  return (
    <section className={styles['featured-dishes']}>
      <div className={styles['featured-container']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h2 className="section-title">Featured Dishes</h2>
          <p className="section-subtitle">
            Discover our chef's signature creations
          </p>
        </ScrollAnimationWrapper>

        <div className={styles['dishes-scroll']}>
          {dishes.map((dish, index) => (
            <ScrollAnimationWrapper
              key={index}
              animation="slideInRight"
              delay={index * 0.1}
              className={styles['dish-item']}
            >
              <DishCard dish={dish} />
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};
