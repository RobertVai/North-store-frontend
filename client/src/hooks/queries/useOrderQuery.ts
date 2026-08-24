import { useQuery } from "@tanstack/react-query";
import { getOrderById } from "../../services/orderService";
import { orderQueryKeys } from "./orderQueryKeys";

export const useOrderQuery = (orderId: string | undefined) => {
  return useQuery({
    queryKey: orderQueryKeys.detail(orderId ?? ""),
    queryFn: () => getOrderById(orderId!),
    enabled: Boolean(orderId),
  });
};
