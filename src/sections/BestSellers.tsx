import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { products } from '../data/store';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';

export function BestSellers() {
  const ref = useRef<HTMLDivElement>(null);
  const list = products.filter((p) => p.trending || p.topRated);

  const scroll = (dir: 'l' | 'r') => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'l' ? -320 : 320, behavior: 'smooth' });
  };

  return (
    <section id="deals" className="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div className="container-x">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            center={false}
            eyebrow="Trending now"
            title="Best Selling Products"
            subtitle="The most-loved picks our customers keep coming back for."
          />
          <div className="flex gap-2">
            <button onClick={() => scroll('l')} aria-label="Previous" className="h-11 w-11 grid place-items-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-royal-50 hover:border-royal-400 hover:text-royal-600 dark:hover:bg-royal-500/10 transition">
              <ArrowLeft size={18} />
            </button>
            <button onClick={() => scroll('r')} aria-label="Next" className="h-11 w-11 grid place-items-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-royal-50 hover:border-royal-400 hover:text-royal-600 dark:hover:bg-royal-500/10 transition">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div ref={ref} className="mt-10 flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {list.map((p) => (
            <div key={p.id} className="snap-start shrink-0 w-64 sm:w-72">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
