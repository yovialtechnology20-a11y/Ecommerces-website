import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/store';
import { DynamicIcon } from '../components/DynamicIcon';
import { SectionHeading } from '../components/SectionHeading';
import { Stagger, StaggerItem } from '../components/Reveal';

export function Categories() {
  return (
    <section id="categories" className="py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Browse"
          title="Shop by Category"
          subtitle="Explore 16 curated departments spanning electronics, fashion, home, lifestyle, and more."
        />

        <Stagger className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((c) => (
            <StaggerItem key={c.id}>
              <Link to={`/category/${c.id}`}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="group relative card overflow-hidden h-full"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={c.image}
                      alt={c.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                    <div className="absolute top-3 left-3 grid place-items-center h-10 w-10 rounded-xl glass-strong text-royal-600 dark:text-royal-400">
                      <DynamicIcon name={c.icon} className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-royal-600 transition">{c.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-slate-400">{c.count}</span>
                      <ArrowRight size={14} className="text-royal-500 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
