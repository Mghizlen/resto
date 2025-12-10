import { useEffect, useState } from 'react';
import { useInViewAnimation } from './useInViewAnimation';

export const useCounterOnView = (endValue, duration = 2000) => {
  const [ref, isInView] = useInViewAnimation({ threshold: 0.3 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      // Start counting up
      let startTime = null;
      const startValue = 0;

      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);

        const currentCount = Math.floor(progress * (endValue - startValue) + startValue);
        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    } else {
      // Reset to 0 when out of view
      setCount(0);
    }
  }, [isInView, endValue, duration]);

  return [ref, count];
};
