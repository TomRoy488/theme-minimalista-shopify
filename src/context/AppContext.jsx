import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);

const initialCartItems = [
  {
    id: 'all-you-need',
    brand: 'SAPPHIRE',
    name: 'All You Need Is Me',
    size: '15ml',
    unitPrice: 25,
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/image_5.jpg?v=1689599909&width=1600',
    quantity: 1,
  },
  {
    id: 'face-it-serum',
    brand: 'SAPPHIRE',
    name: 'Face It Organic Face Serum',
    size: '15ml',
    unitPrice: 48,
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Frame81_2.jpg?v=1689599923&width=1600',
    quantity: 1,
  },
];

const STORAGE_KEY = 'minimalista-cart-items-v1';

function getInitialCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialCartItems;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : initialCartItems;
  } catch (_error) {
    return initialCartItems;
  }
}

export function AppProvider({ children }) {
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');
  const [cartItems, setCartItems] = useState(getInitialCart);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const navigate = (path) => {
    if (!path || path === currentPath) return;
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const addToCart = (item, quantity = 1) => {
    const safeQuantity = Math.max(1, Number(quantity) || 1);
    setCartItems((current) => {
      const existingIndex = current.findIndex(
        (cartItem) => cartItem.id === item.id && cartItem.size === item.size
      );

      if (existingIndex === -1) {
        return [
          ...current,
          {
            ...item,
            quantity: safeQuantity,
          },
        ];
      }

      return current.map((cartItem, index) =>
        index === existingIndex
          ? { ...cartItem, quantity: cartItem.quantity + safeQuantity }
          : cartItem
      );
    });
  };

  const updateCartItemQuantity = (itemId, quantity) => {
    setCartItems((current) =>
      current.map((item) =>
        item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  const removeFromCart = (itemId) => {
    setCartItems((current) => current.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const value = {
    currentPath,
    navigate,
    cartItems,
    cartCount,
    addToCart,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return context;
}
