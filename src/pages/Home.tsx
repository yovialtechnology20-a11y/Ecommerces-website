import { Hero } from '../sections/Hero';
import { Categories } from '../sections/Categories';
import { FlashSale } from '../sections/FlashSale';
import { FeaturedProducts } from '../sections/FeaturedProducts';
import { BestSellers } from '../sections/BestSellers';
import { BrandShowcase } from '../sections/BrandShowcase';
import { WhyChoose } from '../sections/WhyChoose';
import { Testimonials } from '../sections/Testimonials';
import { FAQ } from '../sections/FAQ';
import { Contact } from '../sections/Contact';

export function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FlashSale />
      <FeaturedProducts />
      <BestSellers />
      <BrandShowcase />
      <WhyChoose />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
