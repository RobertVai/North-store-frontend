import { createContext } from "react";
import type { Product } from "../types/product";
import type { AddToCartInput, CartItem } from "../types/shop";

export type ShopContextValue = {
  cartItems: CartItem[];
  wishlistItems: Product[];

  cartCount: number;
  wishlistCount: number;
  subtotal: number;

  addToCart: (item: AddToCartInput) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;

  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
};

export const ShopContext = createContext<ShopContextValue | null>(null);
