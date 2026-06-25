import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingCart, GitCompare } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../data/store';
import { useShop } from '../context/ShopContext';
import { StarRating } from './StarRating';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const wished = isWishlisted(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group card overflow-hidden flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-700/40">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="chip bg-royal-gradient text-white shadow-soft">{product.badge}</span>
          )}
          {discount > 0 && (
            <span className="chip bg-gold-gradient text-white shadow-gold">-{discount}%</span>
          )}
        </div>

        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full glass-strong text-slate-600 dark:text-slate-200 transition hover:text-rose-500"
        >
          <Heart size={16} className={wished ? 'fill-rose-500 text-rose-500' : ''} />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-royal-gradient text-white text-sm font-semibold shadow-soft hover:shadow-glow transition"
          >
            <ShoppingCart size={15} /> Add
          </button>
          <Link
            to={`/product/${product.id}`}
            aria-label="Quick view"
            className="h-9 w-9 grid place-items-center rounded-xl glass-strong text-slate-700 dark:text-slate-200 hover:text-royal-600 transition"
          >
            <Eye size={16} />
          </Link>
          <button
            aria-label="Compare"
            className="h-9 w-9 grid place-items-center rounded-xl glass-strong text-slate-700 dark:text-slate-200 hover:text-royal-600 transition"
          >
            <GitCompare size={16} />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
          <span className="font-semibold uppercase tracking-wide">{product.brand}</span>
          <span className="flex items-center gap-1">
            <StarRating rating={product.rating} />
            <span className="text-slate-500 dark:text-slate-400">({product.reviews.toLocaleString()})</span>
          </span>
        </div>
        <Link to={`/product/${product.id}`} className="font-semibold text-slate-800 dark:text-slate-100 line-clamp-2 hover:text-royal-600 transition">
          {product.name}
        </Link>
        <div className="mt-auto flex items-end gap-2 pt-2">
          <span className="text-xl font-bold text-slate-900 dark:text-white">${product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-slate-400 line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
