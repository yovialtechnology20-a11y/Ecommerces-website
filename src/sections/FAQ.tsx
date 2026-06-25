import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../data/store';
import { SectionHeading } from '../components/SectionHeading';

export function FAQ() {
  const [open, setOpen] = useState<string | null>('0-0');

  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div className="container-x max-w-3xl">
        <SectionHeading
          eyebrow="Help center"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about shopping, shipping, returns, and payments at NovaMart."
        />

        <div className="mt-12 space-y-8">
          {faqs.map((group, gi) => (
            <div key={group.category}>
              <h3 className="font-display text-lg font-bold text-royal-700 dark:text-royal-400 mb-3">{group.category}</h3>
              <div className="space-y-3">
                {group.items.map((item, ii) => {
                  const key = `${gi}-${ii}`;
                  const isOpen = open === key;
                  return (
                    <div key={key} className="card overflow-hidden">
                      <button
                        onClick={() => setOpen(isOpen ? null : key)}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left"
                      >
                        <span className="font-semibold text-slate-800 dark:text-slate-100">{item.q}</span>
                        <span className={`shrink-0 grid place-items-center h-7 w-7 rounded-full ${isOpen ? 'bg-royal-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300'}`}>
                          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                          >
                            <p className="px-5 pb-5 text-slate-500 dark:text-slate-400 leading-relaxed">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
