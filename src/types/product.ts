export type ProductCategory = "Sneakers" | "Clothing" | "Accessories";

export type ProductLine = "Core" | "Transit" | "Field" | "Studio" | "Axis";

export type ProductColor = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  line: ProductLine;

  price: number;
  previousPrice?: number;

  image: string;
  hoverImage?: string;

  colors: ProductColor[];
  sizes: string[];

  badge?: string;
  isNew?: boolean;

  createdAt: string;
};
