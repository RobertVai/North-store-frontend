export type ProductCategory = "Sneakers" | "Clothing" | "Accessories";

export type ProductColor = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;

  price: number;
  previousPrice?: number;

  image: string;
  hoverImage?: string;

  colors: ProductColor[];

  badge?: string;
  isNew?: boolean;
};
