import type { Product } from "../types/product";
import type { CartItem } from "../types/shop";

const CART_STORAGE_KEY = "north-cart";
const WISHLIST_STORAGE_KEY = "north-wishlist";

const readStorageArray = <T>(key: string): T[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(key);

    if (!storedValue) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(storedValue);

    return Array.isArray(parsedValue) ? (parsedValue as T[]) : [];
  } catch {
    return [];
  }
};

const writeStorageArray = <T>(key: string, value: T[]) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
};

export const readCartItems = () => readStorageArray<CartItem>(CART_STORAGE_KEY);

export const writeCartItems = (cartItems: CartItem[]) => {
  writeStorageArray(CART_STORAGE_KEY, cartItems);
};

export const readWishlistItems = () =>
  readStorageArray<Product>(WISHLIST_STORAGE_KEY);

export const writeWishlistItems = (products: Product[]) => {
  writeStorageArray(WISHLIST_STORAGE_KEY, products);
};
