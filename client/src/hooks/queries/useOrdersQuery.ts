import { useQuery } from "@tanstack/react-query";
import { getOrders } from "../../services/orderService";
import { orderQueryKeys } from "./orderQueryKeys";

export const useOrdersQuery = () => {
  return useQuery({
    queryKey: orderQueryKeys.list,
    queryFn: getOrders,
  });
};
