import type { ReactNode } from "react";

import Container from "../../common/Container/Container";

import styles from "./AuthLayout.module.css";

type AuthLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

const AuthLayout = ({
  eyebrow,
  title,
  description,
  children,
}: AuthLayoutProps) => {
  return (
    <section className={styles["auth-section"]}>
      <Container>
        <div className={styles["auth-layout"]}>
          <div className={styles["auth-intro"]}>
            <p className={styles["auth-eyebrow"]}>{eyebrow}</p>

            <h1 className={styles["auth-title"]}>{title}</h1>

            <p className={styles["auth-description"]}>{description}</p>
          </div>

          <div className={styles["auth-content"]}>{children}</div>
        </div>
      </Container>
    </section>
  );
};

export default AuthLayout;
