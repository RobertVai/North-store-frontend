import type { Product } from "../types/product";
import type { ApiProduct } from "../types/productApi";

export const mapApiProduct = (product: ApiProduct): Product => {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    category: product.category,
    line: product.line,
    description: product.description,
    price: product.price,

    ...(product.previousPrice !== null && {
      previousPrice: product.previousPrice,
    }),

    images: product.images,
    colors: product.colors,
    sizes: product.sizes,
    variants: product.variants,
    stock: product.stock,

    ...(product.badge !== null && {
      badge: product.badge,
    }),

    isNew: product.isNew,
    createdAt: product.createdAt,
  };
};
