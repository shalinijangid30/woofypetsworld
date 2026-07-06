import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';

const PAGE_SIZE = 24;

function formatPrice(value: number) {
  return `${value % 1 === 0 ? value.toFixed(0) : value.toFixed(2)} QR`;
}

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesQuery = q === '' || p.name.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const visible = filtered.slice(0, visibleCount);

  function handleCategoryClick(cat: string) {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <section id="shop" className="bg-white px-4 md:px-12 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif-display text-[#1a3d1a] text-4xl md:text-5xl">Shop</h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            {PRODUCTS.length}+ real products from our Woofy Pets World catalog — food, toys, carriers, health
            supplies and more.
          </p>
        </div>

        <div className="relative max-w-md mx-auto mb-8">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-full border border-gray-300 pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-brand-green"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-brand-green text-white'
                  : 'bg-background text-gray-700 hover:bg-green-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-gray-500 py-16">No products match your search.</p>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {visible.map((product, idx) => (
                <div
                  key={`${product.name}-${idx}`}
                  className="border border-gray-100 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <span className="inline-block text-[11px] font-medium text-brand-green bg-green-50 rounded-full px-2 py-0.5 mb-2">
                      {product.category}
                    </span>
                    <p className="text-sm text-gray-800 leading-snug line-clamp-3">{product.name}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-[#1a3d1a] font-bold text-sm">{formatPrice(product.price)}</p>
                      {product.oldPrice && (
                        <p className="text-gray-400 text-xs line-through">{formatPrice(product.oldPrice)}</p>
                      )}
                    </div>
                    <button
                      aria-label={`Add ${product.name}`}
                      className="w-8 h-8 rounded-full bg-brand-orange hover:bg-brand-orange-hover transition-colors flex items-center justify-center shrink-0"
                    >
                      <Plus size={16} className="text-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="px-6 py-3 rounded-full border border-brand-green text-brand-green font-medium hover:bg-brand-green hover:text-white transition-colors"
                >
                  Show more ({filtered.length - visibleCount} left)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
