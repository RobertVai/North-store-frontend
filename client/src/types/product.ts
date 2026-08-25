export type ProductCategory = "Sneakers" | "Clothing" | "Accessories";

export type ProductLine = "Core" | "Transit" | "Field" | "Studio" | "Axis";

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductVariant = {
  id: string;
  sku: string;
  size: string;
  color: ProductColor;
  stock: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  line: ProductLine;

  description: string;

  price: number;
  previousPrice?: number;

  images: string[];

  colors: ProductColor[];
  sizes: string[];
  variants: ProductVariant[];

  stock: number;

  badge?: string;
  isNew?: boolean;

  createdAt: string;
};
