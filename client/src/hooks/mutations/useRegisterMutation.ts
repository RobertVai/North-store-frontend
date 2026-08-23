import { useMutation, useQueryClient } from "@tanstack/react-query";

import { registerUser } from "../../services/authService";
import { authQueryKeys } from "../queries/authQueryKeys";

export const useRegisterMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registerUser,

    onSuccess: (user) => {
      queryClient.setQueryData(authQueryKeys.currentUser, user);
    },
  });
};
