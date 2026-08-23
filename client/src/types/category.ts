export type Category = {
  id: string;
  name: string;
  slug: string;
  productCount: number;
};

export type CategoriesResponse = {
  data: Category[];
};
