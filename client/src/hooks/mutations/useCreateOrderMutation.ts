import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createOrder } from "../../services/orderService";
import { orderQueryKeys } from "../queries/orderQueryKeys";

export const useCreateOrderMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: (order) => {
      queryClient.setQueryData(orderQueryKeys.detail(order.id), order);
      void queryClient.invalidateQueries({
        queryKey: orderQueryKeys.list,
      });
    },
  });
};
