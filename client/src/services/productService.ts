import { apiClient } from "./apiClient";
import type { ProductResponse, ProductsResponse } from "../types/productApi";
import type { Product } from "../types/product";
import { mapApiProduct } from "../utils/mapApiProduct";

export const getProducts = async (queryString = ""): Promise<Product[]> => {
  const suffix = queryString ? `?${queryString}` : "";

  const response = await apiClient<ProductsResponse>(`/products${suffix}`);

  return response.data.map(mapApiProduct);
};

export const getProductBySlug = async (slug: string): Promise<Product> => {
  const response = await apiClient<ProductResponse>(
    `/products/${encodeURIComponent(slug)}`,
  );

  return mapApiProduct(response.data);
};
