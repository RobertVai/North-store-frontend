import { Link } from "react-router";

import Container from "../../components/common/Container/Container";

import { useCurrentUserQuery } from "../../hooks/queries/useCurrentUserQuery";
import { useLogoutMutation } from "../../hooks/mutations/useLogoutMutation";

import { paths } from "../../router/paths";

import styles from "./AccountPage.module.css";

const AccountPage = () => {
  const currentUserQuery = useCurrentUserQuery();

  const logoutMutation = useLogoutMutation();

  if (currentUserQuery.isPending) {
    return (
      <Container>
        <div className={styles["account-state"]} aria-live="polite">
          Loading account...
        </div>
      </Container>
    );
  }

  if (currentUserQuery.isError) {
    return (
      <Container>
        <div className={styles["account-state"]} role="alert">
          Unable to load account.
        </div>
      </Container>
    );
  }

  const user = currentUserQuery.data;

  if (!user) {
    return (
      <Container>
        <div className={styles["account-state"]}>
          <p>NØRTH account</p>

          <h1>Sign in to continue</h1>

          <Link to={paths.auth.login}>Sign in</Link>
        </div>
      </Container>
    );
  }

  return (
    <section className={styles["account-page"]}>
      <Container>
        <header className={styles["account-header"]}>
          <p>NØRTH account</p>

          <h1>Hi, {user.firstName}</h1>
        </header>

        <div className={styles["account-content"]}>
          <div className={styles["account-details"]}>
            <h2>Account details</h2>

            <dl>
              <div>
                <dt>Name</dt>

                <dd>
                  {user.firstName} {user.lastName}
                </dd>
              </div>

              <div>
                <dt>Email</dt>

                <dd>{user.email}</dd>
              </div>
            </dl>

            <Link className={styles["orders-link"]} to={paths.account.orders}>
              View order history
            </Link>
          </div>

          <button
            className={styles["logout-button"]}
            type="button"
            disabled={logoutMutation.isPending}
            onClick={() => logoutMutation.mutate()}
          >
            {logoutMutation.isPending ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </Container>
    </section>
  );
};

export default AccountPage;
