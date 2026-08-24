import styles from "./AuthRouteStatus.module.css";

type AuthRouteStatusProps = {
  message: string;
  isError?: boolean;
};

const AuthRouteStatus = ({
  message,
  isError = false,
}: AuthRouteStatusProps) => {
  return (
    <div
      className={styles["auth-route-status"]}
      role={isError ? "alert" : "status"}
    >
      <p>NØRTH</p>
      <span>{message}</span>
    </div>
  );
};

export default AuthRouteStatus;
