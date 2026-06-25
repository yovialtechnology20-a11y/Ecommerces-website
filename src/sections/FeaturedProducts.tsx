import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/store';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';

const tabs = [
  { id: 'all', label: 'All', filter: () => true },
  { id: 'trending', label: 'Trending', filter: (p: typeof products[0]) => !!p.trending },
  { id: 'top', label: 'Top Rated', filter: (p: typeof products[0]) => !!p.topRated },
  { id: 'new', label: 'New Arrivals', filter: (p: typeof products[0]) => !!p.newArrival },
];

export function FeaturedProducts() {
  const [active, setActive] = useState('all');
  const list = products.filter(tabs.find((t) => t.id === active)!.filter);

  return (
    <section id="best-sellers" className="py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Curated for you"
          title="Featured Products"
          subtitle="Hand-picked premium products from the world's most trusted brands."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                active === t.id
                  ? 'bg-royal-gradient text-white shadow-soft'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-royal-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          >
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
