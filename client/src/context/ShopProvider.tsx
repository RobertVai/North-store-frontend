import { useEffect, useState, type ReactNode } from "react";
import type { Product } from "../types/product";
import type { AddToCartInput, CartItem } from "../types/shop";
import {
  readCartItems,
  readWishlistItems,
  writeCartItems,
  writeWishlistItems,
} from "../utils/shopStorage";
import { ShopContext } from "./ShopContext";

type ShopProviderProps = {
  children: ReactNode;
};

const createCartItemId = (productId: string, color: string, size: string) =>
  `${productId}:${color}:${size}`;

const ShopProvider = ({ children }: ShopProviderProps) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(readCartItems);

  const [wishlistItems, setWishlistItems] =
    useState<Product[]>(readWishlistItems);

  useEffect(() => {
    writeCartItems(cartItems);
  }, [cartItems]);

  useEffect(() => {
    writeWishlistItems(wishlistItems);
  }, [wishlistItems]);

  const addToCart = ({ product, color, size, quantity }: AddToCartInput) => {
    const cartItemId = createCartItemId(product.id, color, size);

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === cartItemId);

      if (!existingItem) {
        return [
          ...currentItems,
          {
            id: cartItemId,
            product,
            color,
            size,
            quantity: Math.min(quantity, product.stock),
          },
        ];
      }

      return currentItems.map((item) => {
        if (item.id !== cartItemId) {
          return item;
        }

        return {
          ...item,
          product,
          quantity: Math.min(item.quantity + quantity, product.stock),
        };
      });
    });
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== cartItemId) {
          return item;
        }

        return {
          ...item,
          quantity: Math.max(1, Math.min(quantity, item.product.stock)),
        };
      }),
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== cartItemId),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleWishlist = (product: Product) => {
    setWishlistItems((currentItems) => {
      const alreadyWishlisted = currentItems.some(
        (item) => item.id === product.id,
      );

      if (alreadyWishlisted) {
        return currentItems.filter((item) => item.id !== product.id);
      }

      return [...currentItems, product];
    });
  };

  const isInWishlist = (productId: string) =>
    wishlistItems.some((product) => product.id === productId);

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const wishlistCount = wishlistItems.length;

  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        wishlistItems,
        cartCount,
        wishlistCount,
        subtotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopProvider;
