import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Apple, ShoppingBag } from 'lucide-react';

const cols = [
  { title: 'Shop', links: ['Electronics', 'Fashion', 'Home & Kitchen', 'Beauty', 'Sports', 'New Arrivals'] },
  { title: 'Customer Service', links: ['Help Center', 'Track Order', 'Returns & Refunds', 'Shipping Info', 'Contact Us', 'FAQs'] },
  { title: 'Company', links: ['About NovaMart', 'Careers', 'Affiliate Program', 'Seller Registration', 'Privacy Policy', 'Terms & Conditions'] },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300">
      {/* Newsletter */}
      <div className="border-b border-slate-800">
        <div className="container-x py-12 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">Subscribe to NovaMart</h3>
            <p className="mt-2 text-slate-400">Get exclusive deals, new arrivals, and insider offers delivered to your inbox.</p>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-3">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-royal-500"
            />
            <button className="btn-gold shrink-0">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Main */}
      <div className="container-x py-14 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-royal-gradient text-white font-display font-bold">N</span>
            <span className="font-display text-xl font-bold text-white">Nova<span className="text-royal-400">Mart</span></span>
          </Link>
          <p className="mt-4 text-sm text-slate-400 max-w-sm leading-relaxed">
            NovaMart is a premium multi-vendor marketplace bringing you millions of authentic products from the world's most trusted brands — delivered fast and secure.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <p className="flex items-center gap-2"><Phone size={15} className="text-royal-400" /> +1 (800) 666-2827</p>
            <p className="flex items-center gap-2"><Mail size={15} className="text-royal-400" /> support@novamart.com</p>
            <p className="flex items-center gap-2"><MapPin size={15} className="text-royal-400" /> 1 Market Street, New York, NY</p>
          </div>
          <div className="mt-5 flex gap-2">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social" className="grid place-items-center h-9 w-9 rounded-xl bg-slate-800 hover:bg-royal-600 transition">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {cols.map((col) => (
          <div key={col.title}>
            <h4 className="font-display font-bold text-white mb-4">{col.title}</h4>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-slate-400 hover:text-royal-400 transition">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* App download + credit */}
      <div className="border-t border-slate-800">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-3">
            <a href="#" className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 hover:bg-slate-700 transition">
              <Apple size={20} />
              <div className="text-left leading-tight">
                <p className="text-[10px] text-slate-400">Download on the</p>
                <p className="text-sm font-semibold text-white">App Store</p>
              </div>
            </a>
            <a href="#" className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 hover:bg-slate-700 transition">
              <ShoppingBag size={20} />
              <div className="text-left leading-tight">
                <p className="text-[10px] text-slate-400">Get it on</p>
                <p className="text-sm font-semibold text-white">Google Play</p>
              </div>
            </a>
          </div>
          <p className="text-sm text-slate-500 text-center">
            Website Designed & Developed by <span className="text-white font-semibold">Yovial Technologies</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
