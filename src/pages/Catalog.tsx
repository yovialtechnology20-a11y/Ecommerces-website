import { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search } from 'lucide-react';
import { products, categories } from '../data/store';
import { ProductCard } from '../components/ProductCard';

export function Catalog() {
  const { categoryId } = useParams();
  const [params] = useSearchParams();
  const q = params.get('q')?.toLowerCase() ?? '';
  const [sort, setSort] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(2000);

  const category = categories.find((c) => c.id === categoryId);
  const title = category ? category.name : q ? `Search: "${q}"` : 'All Products';

  const list = useMemo(() => {
    let r = products.filter((p) => {
      const matchCat = categoryId ? p.category === categoryId : true;
      const matchQ = q ? (p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)) : true;
      return matchCat && matchQ && p.price <= maxPrice;
    });
    if (sort === 'price-asc') r = [...r].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') r = [...r].sort((a, b) => b.price - a.price);
    if (sort === 'rating') r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [categoryId, q, sort, maxPrice]);

  return (
    <div className="py-10">
      <div className="container-x">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white capitalize">{title}</h1>
            <p className="mt-1 text-slate-500 dark:text-slate-400">{list.length} products found</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <SlidersHorizontal size={16} /> Max ${maxPrice}
            </div>
            <input
              type="range"
              min={50}
              max={2000}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-royal-600"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm outline-none focus:border-royal-400"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="py-24 text-center">
            <Search size={48} className="mx-auto text-slate-300 dark:text-slate-600" />
            <p className="mt-4 text-slate-500 dark:text-slate-400">No products match your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
