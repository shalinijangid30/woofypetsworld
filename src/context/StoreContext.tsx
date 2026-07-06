import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Product } from '../data/products';

interface CartLine {
  product: Product;
  quantity: number;
}

interface StoreContextValue {
  cart: CartLine[];
  favorites: Product[];
  cartCount: number;
  cartTotal: number;
  favoritesCount: number;
  addToCart: (product: Product) => void;
  removeFromCart: (name: string) => void;
  isFavorite: (name: string) => boolean;
  toggleFavorite: (product: Product) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((line) => line.product.name === product.name);
      if (existing) {
        return prev.map((line) =>
          line.product.name === product.name ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function removeFromCart(name: string) {
    setCart((prev) => prev.filter((line) => line.product.name !== name));
  }

  function isFavorite(name: string) {
    return favorites.some((p) => p.name === name);
  }

  function toggleFavorite(product: Product) {
    setFavorites((prev) =>
      prev.some((p) => p.name === product.name)
        ? prev.filter((p) => p.name !== product.name)
        : [...prev, product],
    );
  }

  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.quantity, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    [cart],
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        favorites,
        cartCount,
        cartTotal,
        favoritesCount: favorites.length,
        addToCart,
        removeFromCart,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within a StoreProvider');
  return ctx;
}
