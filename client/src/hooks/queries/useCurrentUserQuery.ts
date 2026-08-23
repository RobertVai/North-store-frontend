import { useQuery } from "@tanstack/react-query";

import { getCurrentUser } from "../../services/authService";
import { authQueryKeys } from "./authQueryKeys";

export const useCurrentUserQuery = () => {
  return useQuery({
    queryKey: authQueryKeys.currentUser,

    queryFn: getCurrentUser,

    staleTime: 5 * 60 * 1000,
  });
};
