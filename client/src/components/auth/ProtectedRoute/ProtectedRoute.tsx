import { Navigate, Outlet, useLocation } from "react-router";

import { useCurrentUserQuery } from "../../../hooks/queries/useCurrentUserQuery";
import { paths } from "../../../router/paths";

import AuthRouteStatus from "../AuthRouteStatus/AuthRouteStatus";

const ProtectedRoute = () => {
  const location = useLocation();

  const currentUserQuery = useCurrentUserQuery();

  if (currentUserQuery.isPending) {
    return <AuthRouteStatus message="Checking your account..." />;
  }

  if (currentUserQuery.isError) {
    return <AuthRouteStatus message="Unable to verify your account." isError />;
  }

  if (!currentUserQuery.data) {
    const returnPath = `${location.pathname}${location.search}${location.hash}`;

    return (
      <Navigate
        to={paths.auth.login}
        replace
        state={{
          from: returnPath,
        }}
      />
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
