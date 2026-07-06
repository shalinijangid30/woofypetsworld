import { useEffect, useRef, useState } from 'react';
import { PawPrint, Search, ShoppingCart, Star, Trash2, User } from 'lucide-react';
import { ASSETS, NAV_LINKS } from '../constants';
import { useStore } from '../context/StoreContext';

function Badge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full bg-brand-orange border-2 border-background text-white text-[10px] font-bold">
      {count}
    </span>
  );
}

function formatPrice(value: number) {
  return `${value % 1 === 0 ? value.toFixed(0) : value.toFixed(2)} QR`;
}

type Panel = 'search' | 'favorites' | 'cart' | 'avatar' | null;

export default function Header() {
  const [activeHref, setActiveHref] = useState('#home');
  const [openPanel, setOpenPanel] = useState<Panel>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { favorites, favoritesCount, cart, cartCount, cartTotal, removeFromCart, toggleFavorite } = useStore();

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          const topMost = visible.reduce((a, b) => (a.intersectionRatio > b.intersectionRatio ? a : b));
          setActiveHref(`#${topMost.target.id}`);
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenPanel(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function togglePanel(panel: Panel) {
    setOpenPanel((current) => (current === panel ? null : panel));
  }

  function handleSearchClick() {
    togglePanel('search');
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => document.getElementById('shop-search')?.focus(), 400);
  }

  return (
    <header className="sticky top-0 z-30 px-4 md:px-12 py-4 bg-background/90 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 animate-fade-in delay-100 shrink-0">
          <PawPrint className="text-brand-orange w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 shrink-0" fill="currentColor" />
          <span className="font-serif-display text-[#1a3d1a] text-lg md:text-xl lg:text-2xl leading-none whitespace-nowrap">
            Woofy Pets World
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-4 lg:gap-8 animate-fade-in delay-200">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap ${
                activeHref === link.href ? 'text-gray-900' : 'text-gray-600'
              } hover:text-gray-900 transition-colors`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div ref={containerRef} className="relative flex items-center gap-2 sm:gap-3 animate-fade-in delay-300 shrink-0">
          <button
            aria-label="Search"
            onClick={handleSearchClick}
            className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-white transition-colors"
          >
            <Search size={18} />
          </button>

          <button
            aria-label="Favorites"
            onClick={() => togglePanel('favorites')}
            className="relative w-10 h-10 flex items-center justify-center rounded-full bg-brand-orange hover:bg-brand-orange-hover transition-colors"
          >
            <Star size={18} className="text-white" fill="white" />
            <Badge count={favoritesCount} />
          </button>

          <button
            aria-label="Cart"
            onClick={() => togglePanel('cart')}
            className="relative w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-white transition-colors"
          >
            <ShoppingCart size={18} />
            <Badge count={cartCount} />
          </button>

          <button aria-label="Account" onClick={() => togglePanel('avatar')} className="shrink-0">
            <img src={ASSETS.avatar} alt="User avatar" className="w-10 h-10 rounded-full object-cover" />
          </button>

          {openPanel === 'favorites' && (
            <div className="absolute right-0 top-12 w-80 max-h-96 overflow-y-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-40">
              <p className="font-semibold text-[#1a3d1a] mb-3">Favorites ({favoritesCount})</p>
              {favorites.length === 0 ? (
                <p className="text-sm text-gray-500">No favorites yet. Tap the heart on any product in the Shop.</p>
              ) : (
                <ul className="space-y-3">
                  {favorites.map((product) => (
                    <li key={product.name} className="flex items-center justify-between gap-3">
                      <span className="text-sm text-gray-700 line-clamp-2">{product.name}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-sm font-semibold text-[#1a3d1a]">{formatPrice(product.price)}</span>
                        <button
                          aria-label={`Remove ${product.name} from favorites`}
                          onClick={() => toggleFavorite(product)}
                          className="text-gray-400 hover:text-brand-orange transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {openPanel === 'cart' && (
            <div className="absolute right-0 top-12 w-80 max-h-96 overflow-y-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-40">
              <p className="font-semibold text-[#1a3d1a] mb-3">Cart ({cartCount})</p>
              {cart.length === 0 ? (
                <p className="text-sm text-gray-500">Your cart is empty. Tap the + on any product in the Shop.</p>
              ) : (
                <>
                  <ul className="space-y-3 mb-4">
                    {cart.map((line) => (
                      <li key={line.product.name} className="flex items-center justify-between gap-3">
                        <span className="text-sm text-gray-700 line-clamp-2">
                          {line.quantity}× {line.product.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-semibold text-[#1a3d1a]">
                            {formatPrice(line.product.price * line.quantity)}
                          </span>
                          <button
                            aria-label={`Remove ${line.product.name} from cart`}
                            onClick={() => removeFromCart(line.product.name)}
                            className="text-gray-400 hover:text-brand-orange transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <span className="text-sm font-medium text-gray-700">Total</span>
                    <span className="font-bold text-[#1a3d1a]">{formatPrice(cartTotal)}</span>
                  </div>
                </>
              )}
            </div>
          )}

          {openPanel === 'avatar' && (
            <div className="absolute right-0 top-12 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-40">
              {['My Profile', 'My Orders', 'Sign out'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-background transition-colors"
                >
                  <User size={14} />
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
