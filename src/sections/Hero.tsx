import { motion } from 'framer-motion';
import { ArrowRight, Zap, ShieldCheck, Truck } from 'lucide-react';
import { stats } from '../data/store';
import { DynamicIcon } from '../components/DynamicIcon';

const heroImg = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=900&fit=crop`;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-royal-50 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
      <div className="absolute inset-0 bg-hero-grid [background-size:24px_24px] opacity-60 dark:opacity-20" />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-royal-400/20 blur-3xl" />
      <div className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-gold-400/20 blur-3xl" />

      <div className="container-x relative py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="chip bg-white/70 dark:bg-slate-800/60 backdrop-blur border border-royal-100 dark:border-royal-500/20 text-royal-700 dark:text-royal-300 mb-5"
            >
              <Zap size={14} className="text-gold-500" /> Premium Multi-Vendor Marketplace
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.05]"
            >
              Everything You Need,{' '}
              <span className="bg-gradient-to-r from-royal-600 to-gold-500 bg-clip-text text-transparent">
                Delivered to Your Doorstep
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed"
            >
              Discover millions of premium products with unbeatable prices, secure shopping, and fast delivery — all in one elegant destination.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#categories" className="btn-primary">
                Shop Now <ArrowRight size={18} />
              </a>
              <a href="#flash-sale" className="btn-gold">
                Explore Deals
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-500 dark:text-slate-400"
            >
              <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-royal-600" /> Secure Payments</span>
              <span className="flex items-center gap-2"><Truck size={16} className="text-royal-600" /> Fast Delivery</span>
              <span className="flex items-center gap-2"><Zap size={16} className="text-gold-500" /> 24/7 Support</span>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="relative hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.img
                  src={heroImg(3394650)}
                  alt="Premium headphones"
                  className="rounded-3xl shadow-card object-cover h-64 w-full"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.img
                  src={heroImg(2529148)}
                  alt="Running shoes"
                  className="rounded-3xl shadow-card object-cover h-48 w-full"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                />
              </div>
              <div className="space-y-4 pt-8">
                <motion.img
                  src={heroImg(996329)}
                  alt="Fashion"
                  className="rounded-3xl shadow-card object-cover h-48 w-full"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
                <motion.img
                  src={heroImg(4370375)}
                  alt="Smartwatch"
                  className="rounded-3xl shadow-card object-cover h-64 w-full"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                />
              </div>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-strong rounded-2xl px-5 py-3 shadow-card flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 rounded-xl bg-gold-gradient text-white"><Zap size={18} /></span>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Lightning Deals</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Up to 70% off today</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5 text-center">
              <div className="mx-auto mb-3 grid place-items-center h-11 w-11 rounded-xl bg-royal-50 dark:bg-royal-500/10 text-royal-600 dark:text-royal-400">
                <DynamicIcon name={s.icon} className="h-5 w-5" />
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">{s.value}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
