import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Heart, ShoppingCart, Bell, User, Menu, X, Sun, Moon, Sparkles, Trash2, Plus, Minus,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useTheme } from '../context/ThemeContext';
const navLinks = ['Home', 'Categories', 'Deals', 'New Arrivals', 'Best Sellers', 'Brands', 'About', 'Contact'];

export function Header() {
  const { cartCount, wishlist } = useShop();
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-royal-gradient text-white text-xs sm:text-sm">
        <div className="container-x flex items-center justify-center gap-2 py-2 text-center">
          <Sparkles size={14} className="text-gold-300" />
          <span>Free express shipping on orders over $75 — Shop premium brands at unbeatable prices</span>
        </div>
      </div>

      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong shadow-soft' : 'bg-white/0 dark:bg-transparent'}`}>
        <div className="container-x">
          <div className="flex items-center gap-4 h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-royal-gradient text-white font-display font-bold shadow-soft">N</span>
              <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">Nova<span className="text-royal-600">Mart</span></span>
            </Link>

            {/* Search */}
            <form onSubmit={submitSearch} className="hidden md:flex flex-1 max-w-xl items-center">
              <div className="flex w-full items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-royal-400 focus-within:ring-2 focus-within:ring-royal-100 dark:focus-within:ring-royal-500/20 transition">
                <Search size={18} className="ml-3 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 1M+ premium products..."
                  className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
                />
                <button type="submit" className="m-1 px-4 py-1.5 rounded-lg bg-royal-gradient text-white text-sm font-semibold hover:shadow-glow transition">
                  Search
                </button>
              </div>
            </form>

            {/* Actions */}
            <div className="flex items-center gap-1 ml-auto">
              <button onClick={toggle} aria-label="Toggle theme" className="h-10 w-10 grid place-items-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                {dark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button aria-label="Notifications" className="hidden sm:grid h-10 w-10 place-items-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-gold-500" />
              </button>
              <Link to="/wishlist" aria-label="Wishlist" className="h-10 w-10 grid place-items-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition relative">
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 grid place-items-center rounded-full bg-rose-500 text-white text-[10px] font-bold">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button onClick={() => setCartOpen(true)} aria-label="Cart" className="h-10 w-10 grid place-items-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition relative">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 grid place-items-center rounded-full bg-royal-600 text-white text-[10px] font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
              <button aria-label="Account" className="hidden sm:grid h-10 w-10 place-items-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                <User size={20} />
              </button>
              <button onClick={() => setMobileOpen(true)} aria-label="Menu" className="lg:hidden h-10 w-10 grid place-items-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                <Menu size={22} />
              </button>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden lg:flex items-center gap-1 h-12 -mt-1">
            {navLinks.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 rounded-lg hover:text-royal-600 hover:bg-royal-50 dark:hover:bg-royal-500/10 transition"
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white dark:bg-slate-900 p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-bold text-slate-900 dark:text-white">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="h-9 w-9 grid place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={submitSearch} className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                <Search size={18} className="ml-3 text-slate-400" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none" />
              </form>
              <div className="flex flex-col gap-1">
                {navLinks.map((l) => (
                  <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`} onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-royal-50 dark:hover:bg-royal-500/10 hover:text-royal-600 font-medium">
                    {l}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart } = useShop();
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute right-0 top-0 h-full w-96 max-w-[90vw] bg-white dark:bg-slate-900 flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
              <span className="font-display text-lg font-bold text-slate-900 dark:text-white">Your Cart</span>
              <button onClick={onClose} className="h-9 w-9 grid place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <X size={20} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 grid place-items-center p-8 text-center">
                <div>
                  <ShoppingCart size={48} className="mx-auto text-slate-300 dark:text-slate-600" />
                  <p className="mt-4 text-slate-500 dark:text-slate-400">Your cart is empty</p>
                  <button onClick={onClose} className="btn-primary mt-4">Start Shopping</button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {cart.map(({ product, qty }) => (
                    <div key={product.id} className="flex gap-3">
                      <img src={product.image} alt={product.name} className="h-16 w-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 line-clamp-1">{product.name}</p>
                        <p className="text-xs text-slate-400">{product.brand}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700">
                            <button onClick={() => updateQty(product.id, qty - 1)} className="h-7 w-7 grid place-items-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-l-lg"><Minus size={13} /></button>
                            <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                            <button onClick={() => updateQty(product.id, qty + 1)} className="h-7 w-7 grid place-items-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-r-lg"><Plus size={13} /></button>
                          </div>
                          <span className="text-sm font-bold text-slate-900 dark:text-white">${(product.price * qty).toFixed(0)}</span>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(product.id)} className="h-8 w-8 grid place-items-center text-slate-400 hover:text-rose-500"><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
                <div className="p-5 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
                    <span className="text-xl font-bold text-slate-900 dark:text-white">${cartTotal.toFixed(0)}</span>
                  </div>
                  <button className="btn-primary w-full">Checkout</button>
                  <button onClick={clearCart} className="btn-ghost w-full text-sm">Clear Cart</button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
