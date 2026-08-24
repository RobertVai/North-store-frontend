import type { Product } from "./product";

export type CartItem = {
  id: string;
  product: Product;
  color: string;
  size: string;
  quantity: number;
};

export type AddToCartInput = {
  product: Product;
  color: string;
  size: string;
  quantity: number;
};
