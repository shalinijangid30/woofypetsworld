import { useEffect, useState } from 'react';
import { PawPrint, Search, ShoppingCart, Star } from 'lucide-react';
import { ASSETS, NAV_LINKS } from '../constants';

function Badge({ count }: { count: number }) {
  return (
    <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full bg-brand-orange border-2 border-background text-white text-[10px] font-bold">
      {count}
    </span>
  );
}

export default function Header() {
  const [activeHref, setActiveHref] = useState('#home');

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

  return (
    <header className="sticky top-0 z-30 px-4 md:px-12 py-4 bg-background/90 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2 animate-fade-in delay-100 shrink-0"
        >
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

        <div className="flex items-center gap-2 sm:gap-3 animate-fade-in delay-300 shrink-0">
          <button
            aria-label="Search"
            className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-white transition-colors"
          >
            <Search size={18} />
          </button>

          <button
            aria-label="Favorites"
            className="relative w-10 h-10 flex items-center justify-center rounded-full bg-brand-orange hover:bg-brand-orange-hover transition-colors"
          >
            <Star size={18} className="text-white" fill="white" />
            <Badge count={4} />
          </button>

          <button
            aria-label="Cart"
            className="relative w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-white transition-colors"
          >
            <ShoppingCart size={18} />
            <Badge count={1} />
          </button>

          <img
            src={ASSETS.avatar}
            alt="User avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
