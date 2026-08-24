import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";

import AuthLayout from "../../components/auth/AuthLayout/AuthLayout";

import { useRegisterMutation } from "../../hooks/mutations/useRegisterMutation";

import {
  registerSchema,
  type RegisterFormData,
} from "../../schemas/authSchema";

import { paths } from "../../router/paths";
import { getAuthReturnPath } from "../../utils/getAuthReturnPath";

import styles from "../../styles/auth-form.module.css";

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const registerMutation = useRegisterMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerMutation.mutateAsync(data);

      navigate(getAuthReturnPath(location.state), {
        replace: true,
      });
    } catch {
      // Mutation state displays
      // the API error below.
    }
  };

  const serverError =
    registerMutation.error instanceof Error
      ? registerMutation.error.message
      : null;

  return (
    <AuthLayout
      eyebrow="Join NØRTH"
      title="Create account"
      description="Create an account for a faster checkout, order history and saved pieces."
    >
      <form
        className={styles.form}
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className={styles["name-fields"]}>
          <div className={styles.field}>
            <label htmlFor="first-name">First name</label>

            <input
              id="first-name"
              type="text"
              autoComplete="given-name"
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={
                errors.firstName ? "first-name-error" : undefined
              }
              {...register("firstName")}
            />

            <p className={styles["field-error"]} id="first-name-error">
              {errors.firstName?.message}
            </p>
          </div>

          <div className={styles.field}>
            <label htmlFor="last-name">Last name</label>

            <input
              id="last-name"
              type="text"
              autoComplete="family-name"
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? "last-name-error" : undefined}
              {...register("lastName")}
            />

            <p className={styles["field-error"]} id="last-name-error">
              {errors.lastName?.message}
            </p>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="register-email">Email</label>

          <input
            id="register-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "register-email-error" : undefined}
            {...register("email")}
          />

          <p className={styles["field-error"]} id="register-email-error">
            {errors.email?.message}
          </p>
        </div>

        <div className={styles.field}>
          <label htmlFor="register-password">Password</label>

          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "register-password-error" : undefined
            }
            {...register("password")}
          />

          <p className={styles["field-error"]} id="register-password-error">
            {errors.password?.message}
          </p>
        </div>

        <div className={styles.field}>
          <label htmlFor="confirm-password">Confirm password</label>

          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword ? "confirm-password-error" : undefined
            }
            {...register("confirmPassword")}
          />

          <p className={styles["field-error"]} id="confirm-password-error">
            {errors.confirmPassword?.message}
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
          disabled={isSubmitting || registerMutation.isPending}
        >
          {registerMutation.isPending
            ? "Creating account..."
            : "Create account"}
        </button>
      </form>

      <p className={styles["auth-switch"]}>
        Already have an account?{" "}
        <Link to={paths.auth.login} state={location.state}>
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
