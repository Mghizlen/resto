import { useCounterOnView } from '../hooks/useCounterOnView';
import { ScrollAnimationWrapper } from './ScrollAnimationWrapper';
import styles from './Stats.module.css';

const StatCounter = ({ endValue, label, suffix = '' }) => {
  const [ref, count] = useCounterOnView(endValue);

  return (
    <div ref={ref} className={styles['stat-item']}>
      <span className={styles['stat-number']}>
        {count}{suffix}
      </span>
      <span className={styles['stat-label']}>{label}</span>
    </div>
  );
};

export const Stats = () => {
  const stats = [
    { value: 15, label: 'Years of Experience', suffix: '+' },
    { value: 500, label: 'Daily Visitors', suffix: '+' },
    { value: 50000, label: 'Satisfied Customers', suffix: '+' },
    { value: 1200, label: 'Monthly Reservations', suffix: '+' },
  ];

  return (
    <section className={styles.stats}>
      <div className={styles['stats-container']}>
        <div className={styles['stats-grid']}>
          {stats.map((stat, index) => (
            <ScrollAnimationWrapper
              key={index}
              animation="fadeUp"
              delay={index * 0.1}
            >
              <StatCounter
                endValue={stat.value}
                label={stat.label}
                suffix={stat.suffix}
              />
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};
