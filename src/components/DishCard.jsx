import styles from './DishCard.module.css';

export const DishCard = ({ dish }) => {
  return (
    <div className={styles['dish-card']}>
      <img
        src={dish.image}
        alt={dish.name}
        className={styles['dish-image']}
      />
      <div className={styles['dish-content']}>
        <div className={styles['dish-header']}>
          <h3 className={styles['dish-name']}>{dish.name}</h3>
          <span className={styles['dish-price']}>${dish.price}</span>
        </div>
        <p className={styles['dish-description']}>{dish.description}</p>
        {dish.tags && dish.tags.length > 0 && (
          <div className={styles['dish-tags']}>
            {dish.tags.map((tag, index) => (
              <span key={index} className={styles['dish-tag']}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
