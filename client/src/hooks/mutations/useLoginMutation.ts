import { useMutation, useQueryClient } from "@tanstack/react-query";

import { loginUser } from "../../services/authService";
import { authQueryKeys } from "../queries/authQueryKeys";

export const useLoginMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginUser,

    onSuccess: (user) => {
      queryClient.setQueryData(authQueryKeys.currentUser, user);
    },
  });
};
