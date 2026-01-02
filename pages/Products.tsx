
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Filter, ShoppingCart, Plus, Minus, AlertTriangle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES, LENS_TYPES } from '../constants';
import { LensType, Product } from '../types';

const ProductCard: React.FC<{ product: Product, onAdd: (p: Product, q: number) => void, onNavigate: (id: string) => void, t: any, index: number }> = ({ product, onAdd, onNavigate, t, index }) => {
  const [qty, setQty] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isOutOfStock = product.stock <= 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd(product, qty);
    // RESPON OTOMATIS: Langsung ke keranjang
    window.location.hash = '#/cart';
  };

  return (
    <div 
      ref={cardRef}
      onClick={() => onNavigate(product.id)}
      className={`group flex flex-col gap-4 bg-white dark:bg-zinc-900 p-5 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 hover:shadow-2xl hover:border-blue-500/30 transition-all duration-500 cursor-none relative opacity-0 ${isVisible ? 'animate-fly-up' : ''}`}
      style={{ animationDelay: `${(index % 3) * 100}ms` }}
    >
      <div className="relative h-72 overflow-hidden rounded-[2rem] bg-zinc-50 dark:bg-zinc-800">
        <img 
          src={product.image} 
          className={`w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 ${isOutOfStock ? 'grayscale opacity-50' : ''}`} 
          alt={product.name} 
        />
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
             <span className="bg-red-600 text-white px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">Habis Terjual</span>
          </div>
        )}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2">
           <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 5 ? 'bg-green-500' : 'bg-orange-500 animate-pulse'}`}></div>
           <span className="text-[9px] font-black text-white uppercase tracking-wider">{product.stock} Tersedia</span>
        </div>
      </div>
      
      <div className="flex flex-col gap-1 px-2">
        <div className="flex justify-between items-start gap-2">
          <h4 className="font-black text-xl dark:text-white group-hover:text-blue-600 transition-colors leading-tight">
            {product.name}
          </h4>
          <span className="shrink-0 px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-[8px] font-black uppercase tracking-widest text-zinc-400 border border-zinc-200 dark:border-zinc-700">
            {product.category}
          </span>
        </div>
        <p className="text-zinc-500 text-sm line-clamp-2 font-light leading-relaxed mt-1">
          {product.description}
        </p>
      </div>
      
      {!isOutOfStock && (
        <div className="flex items-center gap-2 px-2 mt-2" onClick={(e) => e.stopPropagation()}>
           <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 rounded-xl p-1 border border-zinc-200 dark:border-zinc-800">
              <button 
                onClick={() => setQty(Math.max(1, qty - 1))} 
                className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <Minus size={12} />
              </button>
              <span className="w-8 text-center text-xs font-black">{qty}</span>
              <button 
                disabled={qty >= product.stock}
                onClick={() => setQty(qty + 1)} 
                className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors disabled:opacity-20"
              >
                <Plus size={12} />
              </button>
           </div>
           <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Qty</span>
        </div>
      )}

      <div className="flex items-center justify-between mt-auto pt-4 px-2">
        <div className="flex flex-col">
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Harga</span>
          <span className="text-2xl font-black dark:text-white">Rp {product.price.toLocaleString('id-ID')}</span>
        </div>
        <button 
          disabled={isOutOfStock}
          onClick={handleBuyNow} 
          className={`p-4 rounded-full transition-all shadow-lg ${
            isOutOfStock 
            ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed' 
            : 'bg-blue-600 text-white hover:scale-110 active:scale-90 shadow-blue-500/20'
          }`}
        >
          <ShoppingCart size={20} />
        </button>
      </div>
    </div>
  );
};

const Products: React.FC = () => {
  const { products, addToCart, t } = useAppContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [lensType, setLensType] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(100000000);

  useEffect(() => {
    const handleHashFilter = () => {
      const hash = window.location.hash;
      if (hash.includes('?')) {
        const params = new URLSearchParams(hash.split('?')[1]);
        const catParam = params.get('category');
        if (catParam) setCategory(catParam);
      }
    };
    handleHashFilter();
    window.addEventListener('hashchange', handleHashFilter);
    return () => window.removeEventListener('hashchange', handleHashFilter);
  }, []);

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category === 'all' || p.category === category;
      const matchesLens = lensType === 'all' || p.lensType.includes(lensType as LensType);
      const matchesPrice = p.price <= maxPrice;
      return matchesSearch && matchesCat && matchesLens && matchesPrice;
    });
  }, [products, search, category, lensType, maxPrice]);

  return (
    <div className="container mx-auto px-4 py-10 bg-white dark:bg-zinc-950 transition-colors min-h-screen">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-72 flex flex-col gap-8 shrink-0">
          <div className="flex flex-col gap-6 p-8 bg-zinc-50 dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <h3 className="font-black text-xl flex items-center gap-2">
              <Filter size={20} className="text-blue-600" /> {t.products.filter}
            </h3>
            
            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">{t.products.category}</label>
              <div className="flex flex-col gap-2">
                {['all', ...CATEGORIES].map(c => (
                  <button 
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`px-4 py-3 rounded-xl text-xs font-bold text-left transition-all ${category === c ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
                  >
                    {c === 'all' ? t.products.allCategories : c}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">{t.products.lensType}</label>
              <select 
                value={lensType} 
                onChange={(e) => setLensType(e.target.value)} 
                className="w-full p-4 rounded-xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-xs"
              >
                <option value="all">{t.products.allLens}</option>
                {LENS_TYPES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">{t.products.maxPrice}</label>
                <span className="text-xs font-black text-blue-600">Rp {maxPrice.toLocaleString('id-ID')}</span>
              </div>
              <input 
                type="range" min="0" max="100000000" step="500000" value={maxPrice} 
                onChange={(e) => setMaxPrice(parseInt(e.target.value))} 
                className="w-full appearance-none h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-lg cursor-pointer accent-blue-600" 
              />
            </div>
            
            <button 
              onClick={() => { setCategory('all'); setLensType('all'); setMaxPrice(100000000); setSearch(''); }}
              className="mt-4 py-3 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-red-500 transition-colors border-t border-zinc-100 dark:border-zinc-800 pt-6"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col gap-8">
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={22} />
            <input 
              type="text" 
              placeholder={t.products.searchPlaceholder} 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="w-full pl-16 pr-6 py-5 rounded-[2rem] border dark:bg-zinc-900 dark:border-zinc-800 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none shadow-sm transition-all text-lg font-medium" 
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={addToCart} 
                onNavigate={(id) => window.location.hash = `#/product/${id}`}
                t={t}
                index={index}
              />
            ))}
            
            {filtered.length === 0 && (
              <div className="col-span-full py-32 text-center flex flex-col items-center gap-6 bg-zinc-50 dark:bg-zinc-900 rounded-[3rem] border border-dashed border-zinc-200 dark:border-zinc-800">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-300">
                  <Search size={48} />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-2xl font-black">{t.products.notFound}</p>
                  <p className="text-zinc-500">Coba gunakan filter atau kata kunci lain.</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Products;
