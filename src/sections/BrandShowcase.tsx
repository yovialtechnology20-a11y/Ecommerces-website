import { motion } from 'framer-motion';
import { brands } from '../data/store';
import { SectionHeading } from '../components/SectionHeading';

export function BrandShowcase() {
  const row = [...brands, ...brands];
  return (
    <section id="brands" className="py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Trusted partners"
          title="Brand Showcase"
          subtitle="We partner with 500+ world-renowned brands to bring you authentic, premium products."
        />
      </div>

      <div className="relative mt-12 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />
        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {row.map((b, i) => (
            <div
              key={`${b.id}-${i}`}
              className="shrink-0 h-28 w-44 rounded-2xl glass flex items-center justify-center"
            >
              <span className="font-display text-2xl font-bold text-slate-700 dark:text-slate-200 tracking-tight">
                {b.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
