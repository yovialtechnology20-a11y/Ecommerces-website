import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react';
import { testimonials } from '../data/store';
import { StarRating } from '../components/StarRating';
import { SectionHeading } from '../components/SectionHeading';

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const next = () => setI((p) => (p + 1) % testimonials.length);
  const prev = () => setI((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Loved by shoppers"
          title="Customer Testimonials"
          subtitle="Real stories from real customers who trust NovaMart for their premium shopping needs."
        />

        <div className="mt-12 max-w-3xl mx-auto">
          <div className="relative card p-8 sm:p-10 overflow-hidden">
            <Quote className="absolute -top-2 -left-2 h-24 w-24 text-royal-100 dark:text-royal-500/10 rotate-180" />
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <StarRating rating={t.rating} size={18} />
                <p className="mt-4 text-lg sm:text-xl text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                  "{t.review}"
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-royal-100 dark:ring-royal-500/20" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-900 dark:text-white">{t.name}</p>
                      <BadgeCheck size={16} className="text-royal-600" />
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t.location}</p>
                    <p className="text-xs text-royal-600 dark:text-royal-400 font-semibold mt-0.5">Purchased: {t.product}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-1.5">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setI(idx)}
                    aria-label={`Testimonial ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${idx === i ? 'w-8 bg-royal-600' : 'w-2 bg-slate-300 dark:bg-slate-600'}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={prev} aria-label="Previous" className="h-10 w-10 grid place-items-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-royal-50 hover:border-royal-400 hover:text-royal-600 dark:hover:bg-royal-500/10 transition">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={next} aria-label="Next" className="h-10 w-10 grid place-items-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-royal-50 hover:border-royal-400 hover:text-royal-600 dark:hover:bg-royal-500/10 transition">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
