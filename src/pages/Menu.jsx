import { useState } from 'react';
import { ScrollAnimationWrapper } from '../components/ScrollAnimationWrapper';
import { DishCard } from '../components/DishCard';
import styles from './Menu.module.css';

export const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Drinks', 'Desserts'];

  const menuItems = [
    {
      category: 'Breakfast',
      name: 'Avocado Toast',
      price: 14,
      description: 'Sourdough with smashed avocado, poached eggs, and microgreens',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800',
      tags: ['V'],
    },
    {
      category: 'Breakfast',
      name: 'French Toast',
      price: 16,
      description: 'Brioche with berry compote, whipped cream, and maple syrup',
      image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800',
      tags: ['V'],
    },
    {
      category: 'Lunch',
      name: 'Club Sandwich',
      price: 18,
      description: 'Triple-decker with turkey, bacon, lettuce, tomato, and mayo',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800',
      tags: [],
    },
    {
      category: 'Lunch',
      name: 'Quinoa Buddha Bowl',
      price: 19,
      description: 'Quinoa, roasted vegetables, chickpeas, tahini dressing',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
      tags: ['VG', 'GF'],
    },
    {
      category: 'Dinner',
      name: 'Filet Mignon',
      price: 48,
      description: '8oz prime beef with truffle mashed potatoes and asparagus',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800',
      tags: ['GF', 'Chef Special'],
    },
    {
      category: 'Dinner',
      name: 'Pan-Seared Sea Bass',
      price: 42,
      description: 'Mediterranean sea bass with saffron risotto',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800',
      tags: ['GF'],
    },
    {
      category: 'Drinks',
      name: 'Artisan Cappuccino',
      price: 6,
      description: 'Double shot espresso with steamed milk foam art',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800',
      tags: ['V'],
    },
    {
      category: 'Drinks',
      name: 'Fresh Fruit Smoothie',
      price: 8,
      description: 'Seasonal fruits blended with coconut milk',
      image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800',
      tags: ['VG', 'GF'],
    },
    {
      category: 'Desserts',
      name: 'Chocolate Lava Cake',
      price: 12,
      description: 'Warm chocolate cake with molten center and vanilla ice cream',
      image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800',
      tags: ['V'],
    },
    {
      category: 'Desserts',
      name: 'Crème Brûlée',
      price: 11,
      description: 'Classic French custard with caramelized sugar crust',
      image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800',
      tags: ['V', 'GF'],
    },
  ];

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className={styles['menu-page']}>
      <div className={styles['menu-header']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h1>Our Menu</h1>
          <p>Discover our culinary masterpieces crafted with passion</p>
        </ScrollAnimationWrapper>
      </div>

      <div className={styles['menu-container']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <div className={styles['category-filters']}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles['category-btn']} ${
                  selectedCategory === category ? styles.active : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollAnimationWrapper>

        <div className={styles['menu-items']}>
          {filteredItems.map((item, index) => (
            <ScrollAnimationWrapper
              key={index}
              animation="scaleIn"
              delay={index * 0.05}
            >
              <DishCard dish={item} />
            </ScrollAnimationWrapper>
          ))}
        </div>

        <ScrollAnimationWrapper animation="fadeUp" delay={0.3}>
          <div className={styles['chef-special-section']}>
            <h2>👨‍🍳 Chef's Suggestions</h2>
            <p>
              Ask your server about today's special creations and seasonal recommendations
            </p>
          </div>
        </ScrollAnimationWrapper>
      </div>
    </div>
  );
};
