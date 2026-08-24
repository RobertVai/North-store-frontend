import { paths } from "../router/paths";

type AuthNavigationState = {
  from?: unknown;
};

export const getAuthReturnPath = (state: unknown) => {
  if (typeof state !== "object" || state === null || !("from" in state)) {
    return paths.account.root;
  }

  const { from } = state as AuthNavigationState;

  if (
    typeof from !== "string" ||
    !from.startsWith("/") ||
    from.startsWith("//")
  ) {
    return paths.account.root;
  }

  return from;
};
