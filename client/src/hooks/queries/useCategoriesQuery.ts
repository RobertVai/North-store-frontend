import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../../services/categoryService";

export const useCategoriesQuery = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
};
