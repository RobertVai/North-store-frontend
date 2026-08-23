import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";

export const useProductsQuery = (queryString = "") => {
  return useQuery({
    queryKey: ["products", queryString],

    queryFn: () => getProducts(queryString),
  });
};
