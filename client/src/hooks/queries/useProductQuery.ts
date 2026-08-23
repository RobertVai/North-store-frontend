import { useQuery } from "@tanstack/react-query";
import { getProductBySlug } from "../../services/productService";

export const useProductQuery = (slug: string | undefined) => {
  return useQuery({
    queryKey: ["products", "details", slug],

    queryFn: () => getProductBySlug(slug!),

    enabled: Boolean(slug),
  });
};
