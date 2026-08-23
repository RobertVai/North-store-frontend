import { apiClient } from "./apiClient";
import type { CategoriesResponse, Category } from "../types/category";

export const getCategories = async (): Promise<Category[]> => {
  const response = await apiClient<CategoriesResponse>("/categories");

  return response.data;
};
