import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Flame } from 'lucide-react';
import { products } from '../data/store';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

function useCountdown(hours: number) {
  const [target] = useState(() => Date.now() + hours * 3600 * 1000);
  const [left, setLeft] = useState(target - Date.now());
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(t);
  }, [target]);
  const h = Math.floor(left / 3600000);
  const m = Math.floor((left % 3600000) / 60000);
  const s = Math.floor((left % 60000) / 1000);
  return { h, m, s };
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="grid place-items-center h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-display text-2xl sm:text-3xl font-bold tabular-nums shadow-card">
        {String(value).padStart(2, '0')}
      </div>
      <span className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</span>
    </div>
  );
}

export function FlashSale() {
  const { h, m, s } = useCountdown(8);
  const deals = products.filter((p) => p.badge === 'Flash Deal' || p.originalPrice - p.price > 100).slice(0, 4);

  return (
    <section id="flash-sale" className="py-20 bg-gradient-to-br from-royal-600 to-royal-800 dark:from-royal-800 dark:to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid [background-size:20px_20px] opacity-10" />
      <div className="absolute -top-20 right-10 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />

      <div className="container-x relative">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="chip bg-gold-gradient text-white shadow-gold mb-4">
                <Flame size={14} /> Limited Time
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">Flash Sale</h2>
              <p className="mt-2 text-royal-100 max-w-md">Grab these lightning deals before the timer runs out. Up to 70% off premium products.</p>
            </div>
            <div className="flex items-center gap-3">
              <Zap size={20} className="text-gold-300 animate-pulse" />
              <TimeBox value={h} label="Hrs" />
              <span className="text-2xl font-bold text-white/40">:</span>
              <TimeBox value={m} label="Min" />
              <span className="text-2xl font-bold text-white/40">:</span>
              <TimeBox value={s} label="Sec" />
            </div>
          </div>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {deals.map((p) => (
            <motion.div key={p.id} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
