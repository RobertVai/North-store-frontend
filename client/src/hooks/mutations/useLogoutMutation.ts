import { useMutation, useQueryClient } from "@tanstack/react-query";

import { logoutUser } from "../../services/authService";
import { authQueryKeys } from "../queries/authQueryKeys";
import { orderQueryKeys } from "../queries/orderQueryKeys";

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutUser,

    onSuccess: () => {
      queryClient.setQueryData(authQueryKeys.currentUser, null);
      queryClient.removeQueries({
        queryKey: orderQueryKeys.all,
      });
    },
  });
};
