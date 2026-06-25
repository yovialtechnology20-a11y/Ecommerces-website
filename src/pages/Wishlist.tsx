import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { products } from '../data/store';
import { ProductCard } from '../components/ProductCard';

export function Wishlist() {
  const { wishlist } = useShop();
  const list = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="py-10">
      <div className="container-x">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-2">Your Wishlist</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">{list.length} saved items</p>

        {list.length === 0 ? (
          <div className="py-24 text-center">
            <Heart size={48} className="mx-auto text-slate-300 dark:text-slate-600" />
            <p className="mt-4 text-slate-500 dark:text-slate-400">Your wishlist is empty.</p>
            <Link to="/" className="btn-primary mt-4">Discover Products</Link>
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
