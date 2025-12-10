import { Hero } from '../components/Hero';
import { Highlights } from '../components/Highlights';
import { FeaturedDishes } from '../components/FeaturedDishes';
import { Stats } from '../components/Stats';
import { Testimonials } from '../components/Testimonials';
import { FinalCTA } from '../components/FinalCTA';

export const Home = () => {
  return (
    <>
      <Hero />
      <Highlights />
      <FeaturedDishes />
      <Stats />
      <Testimonials />
      <FinalCTA />
    </>
  );
};
