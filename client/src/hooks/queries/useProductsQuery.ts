import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../services/productService";

export const useProductsQuery = (queryString = "", enabled = true) => {
  return useQuery({
    queryKey: ["products", queryString],

    queryFn: () => getProducts(queryString),

    enabled,
  });
};
