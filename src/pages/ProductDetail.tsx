import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart, ShoppingCart, Zap, Truck, ShieldCheck, RefreshCw, ChevronRight, Minus, Plus, Check,
} from 'lucide-react';
import { products } from '../data/store';
import { useShop } from '../context/ShopContext';
import { StarRating } from '../components/StarRating';
import { ProductCard } from '../components/ProductCard';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container-x py-32 text-center">
        <p className="text-slate-500">Product not found.</p>
        <Link to="/" className="btn-primary mt-4">Back to Home</Link>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wished = isWishlisted(product.id);

  return (
    <div className="py-10">
      <div className="container-x">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-slate-400 mb-6">
          <Link to="/" className="hover:text-royal-600">Home</Link>
          <ChevronRight size={14} />
          <span className="capitalize hover:text-royal-600">{product.category.replace('-', ' ')}</span>
          <ChevronRight size={14} />
          <span className="text-slate-600 dark:text-slate-300 line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <motion.div
              key={activeImg}
              initial={{ opacity: 0.5, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative card overflow-hidden aspect-square group"
            >
              <img src={product.gallery[activeImg]} alt={product.name} className="h-full w-full object-cover" />
              {discount > 0 && <span className="absolute top-4 left-4 chip bg-gold-gradient text-white shadow-gold">-{discount}%</span>}
            </motion.div>
            {product.gallery.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`h-20 w-20 rounded-xl overflow-hidden border-2 transition ${i === activeImg ? 'border-royal-500' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={g} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-royal-600 dark:text-royal-400">{product.brand}</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white">{product.name}</h1>
            <div className="mt-3 flex items-center gap-3">
              <StarRating rating={product.rating} size={16} />
              <span className="text-sm text-slate-500 dark:text-slate-400">{product.rating} · {product.reviews.toLocaleString()} reviews</span>
            </div>

            <div className="mt-5 flex items-end gap-3">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-slate-400 line-through mb-1">${product.originalPrice}</span>
              )}
              {discount > 0 && <span className="mb-1.5 chip bg-rose-50 text-rose-600 dark:bg-rose-500/10">Save {discount}%</span>}
            </div>

            <p className="mt-5 text-slate-600 dark:text-slate-300 leading-relaxed">{product.description}</p>

            {/* Specs */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {product.specs.map((s) => (
                <div key={s.label} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="text-xs text-slate-400">{s.label}</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Stock + qty */}
            <div className="mt-6 flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                <Check size={16} /> In Stock
              </span>
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-10 w-10 grid place-items-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-l-xl"><Minus size={16} /></button>
                <span className="w-12 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="h-10 w-10 grid place-items-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-r-xl"><Plus size={16} /></button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => addToCart(product, qty)} className="btn-primary flex-1 min-w-[160px]">
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button onClick={() => { addToCart(product, qty); navigate('/'); }} className="btn-gold flex-1 min-w-[160px]">
                <Zap size={18} /> Buy Now
              </button>
              <button onClick={() => toggleWishlist(product.id)} className={`h-12 w-12 grid place-items-center rounded-xl border transition ${wished ? 'border-rose-300 bg-rose-50 text-rose-500' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-300 hover:text-rose-500'}`}>
                <Heart size={20} className={wished ? 'fill-rose-500' : ''} />
              </button>
            </div>

            {/* Assurances */}
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: Truck, label: 'Free Delivery' },
                { icon: ShieldCheck, label: '2-Year Warranty' },
                { icon: RefreshCw, label: '30-Day Returns' },
              ].map((a) => (
                <div key={a.label} className="card p-3 flex flex-col items-center gap-1.5">
                  <a.icon size={20} className="text-royal-600" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">Related Products</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
