import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";

import AuthLayout from "../../components/auth/AuthLayout/AuthLayout";

import { useLoginMutation } from "../../hooks/mutations/useLoginMutation";

import { loginSchema, type LoginFormData } from "../../schemas/authSchema";

import { paths } from "../../router/paths";
import { getAuthReturnPath } from "../../utils/getAuthReturnPath";

import styles from "../../styles/auth-form.module.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const loginMutation = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await loginMutation.mutateAsync(data);

      navigate(getAuthReturnPath(location.state), {
        replace: true,
      });
    } catch {
      // The mutation error is displayed below the form.
    }
  };

  const serverError =
    loginMutation.error instanceof Error ? loginMutation.error.message : null;

  return (
    <AuthLayout
      eyebrow="NØRTH account"
      title="Welcome back"
      description="Sign in to manage your account, orders and saved pieces."
    >
      <form
        className={styles.form}
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className={styles.field}>
          <label htmlFor="login-email">Email</label>

          <input
            id="login-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            {...register("email")}
          />

          <p className={styles["field-error"]} id="login-email-error">
            {errors.email?.message}
          </p>
        </div>

        <div className={styles.field}>
          <label htmlFor="login-password">Password</label>

          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            {...register("password")}
          />

          <p className={styles["field-error"]} id="login-password-error">
            {errors.password?.message}
          </p>
        </div>

        {serverError && (
          <p className={styles["server-error"]} role="alert">
            {serverError}
          </p>
        )}

        <button
          className={styles["submit-button"]}
          type="submit"
          disabled={isSubmitting || loginMutation.isPending}
        >
          {loginMutation.isPending ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className={styles["auth-switch"]}>
        New to NØRTH?{" "}
        <Link to={paths.auth.register} state={location.state}>
          Create account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
