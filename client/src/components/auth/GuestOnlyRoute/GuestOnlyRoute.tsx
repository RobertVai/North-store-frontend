import { Navigate, Outlet } from "react-router";

import { useCurrentUserQuery } from "../../../hooks/queries/useCurrentUserQuery";
import { paths } from "../../../router/paths";

import AuthRouteStatus from "../AuthRouteStatus/AuthRouteStatus";

const GuestOnlyRoute = () => {
  const currentUserQuery = useCurrentUserQuery();

  if (currentUserQuery.isPending) {
    return <AuthRouteStatus message="Checking your account..." />;
  }

  if (currentUserQuery.isError) {
    return <AuthRouteStatus message="Unable to verify your account." isError />;
  }

  if (currentUserQuery.data) {
    return <Navigate to={paths.account.root} replace />;
  }

  return <Outlet />;
};

export default GuestOnlyRoute;
