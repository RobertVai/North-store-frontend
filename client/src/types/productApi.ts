import type { ProductCategory, ProductLine } from "./product";

export type ApiProductColor = {
  name: string;
  hex: string;
};

export type ApiProductVariant = {
  id: string;
  sku: string;
  size: string;

  color: ApiProductColor;

  stock: number;
};

export type ApiProduct = {
  id: string;
  name: string;
  slug: string;

  category: ProductCategory;
  line: ProductLine;

  description: string;

  price: number;
  previousPrice: number | null;

  images: string[];

  colors: ApiProductColor[];
  sizes: string[];

  stock: number;

  badge: string | null;
  isNew: boolean;

  variants: ApiProductVariant[];

  createdAt: string;
};

export type ProductsResponse = {
  data: ApiProduct[];

  meta: {
    count: number;
  };
};

export type ProductResponse = {
  data: ApiProduct;
};
