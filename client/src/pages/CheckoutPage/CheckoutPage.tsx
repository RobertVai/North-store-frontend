import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";

import Container from "../../components/common/Container/Container";
import { useCreateOrderMutation } from "../../hooks/mutations/useCreateOrderMutation";
import { useCurrentUserQuery } from "../../hooks/queries/useCurrentUserQuery";
import { useShop } from "../../hooks/useShop";
import {
  checkoutSchema,
  type CheckoutFormData,
} from "../../schemas/checkoutSchema";
import { paths } from "../../router/paths";
import { formatPrice } from "../../utils/formatPrice";

import styles from "./CheckoutPage.module.css";

type FieldErrorProps = {
  id: string;
  message?: string;
};

const FieldError = ({ id, message }: FieldErrorProps) => {
  return (
    <p className={styles["field-error"]} id={id}>
      {message}
    </p>
  );
};

const CheckoutPage = () => {
  const navigate = useNavigate();

  const { cartItems, subtotal, clearCart } = useShop();
  const currentUserQuery = useCurrentUserQuery();
  const createOrderMutation = useCreateOrderMutation();

  const user = currentUserQuery.data;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: user?.firstName ?? "",
      lastName: user?.lastName ?? "",
      email: user?.email ?? "",
      phone: "",
      address: "",
      city: "",
      postalCode: "",
      country: "",
    },
  });

  if (cartItems.length === 0) {
    return (
      <section className={styles["checkout-page"]}>
        <Container>
          <div className={styles["empty-state"]}>
            <p>Checkout</p>

            <h1>Your cart is empty</h1>

            <span>Add a piece to your cart before starting checkout.</span>

            <Link to={paths.shop.root}>Return to shop</Link>
          </div>
        </Container>
      </section>
    );
  }

  const shipping = subtotal >= 150 ? 0 : 9.9;
  const total = subtotal + shipping;

  const onSubmit = async (data: CheckoutFormData) => {
    try {
      const order = await createOrderMutation.mutateAsync({
        ...data,
        items: cartItems.map((item) => ({
          productId: item.product.id,
          color: item.color,
          size: item.size,
          quantity: item.quantity,
        })),
      });

      clearCart();

      navigate(paths.account.orderDetails(order.id), {
        replace: true,
      });
    } catch {
      // The mutation error is displayed below the form.
    }
  };

  const serverError =
    createOrderMutation.error instanceof Error
      ? createOrderMutation.error.message
      : null;

  return (
    <section className={styles["checkout-page"]}>
      <Container>
        <header className={styles["page-header"]}>
          <p>Secure demo checkout</p>

          <h1>Checkout</h1>
        </header>

        <div className={styles["checkout-layout"]}>
          <form
            className={styles["checkout-form"]}
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            <section
              className={styles["form-section"]}
              aria-labelledby="contact-heading"
            >
              <div className={styles["section-heading"]}>
                <span>01</span>

                <div>
                  <h2 id="contact-heading">Contact</h2>

                  <p>We will use these details for order updates.</p>
                </div>
              </div>

              <div className={styles["field-grid"]}>
                <div className={styles.field}>
                  <label htmlFor="checkout-first-name">First name</label>

                  <input
                    id="checkout-first-name"
                    type="text"
                    autoComplete="given-name"
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby="checkout-first-name-error"
                    {...register("firstName")}
                  />

                  <FieldError
                    id="checkout-first-name-error"
                    message={errors.firstName?.message}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="checkout-last-name">Last name</label>

                  <input
                    id="checkout-last-name"
                    type="text"
                    autoComplete="family-name"
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby="checkout-last-name-error"
                    {...register("lastName")}
                  />

                  <FieldError
                    id="checkout-last-name-error"
                    message={errors.lastName?.message}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="checkout-email">Email</label>

                  <input
                    id="checkout-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby="checkout-email-error"
                    {...register("email")}
                  />

                  <FieldError
                    id="checkout-email-error"
                    message={errors.email?.message}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="checkout-phone">Phone</label>

                  <input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby="checkout-phone-error"
                    {...register("phone")}
                  />

                  <FieldError
                    id="checkout-phone-error"
                    message={errors.phone?.message}
                  />
                </div>
              </div>
            </section>

            <section
              className={styles["form-section"]}
              aria-labelledby="delivery-heading"
            >
              <div className={styles["section-heading"]}>
                <span>02</span>

                <div>
                  <h2 id="delivery-heading">Delivery</h2>

                  <p>Enter the address where your order should be delivered.</p>
                </div>
              </div>

              <div className={styles["field-grid"]}>
                <div
                  className={`${styles.field} ${styles["field-full-width"]}`}
                >
                  <label htmlFor="checkout-address">Street address</label>

                  <input
                    id="checkout-address"
                    type="text"
                    autoComplete="address-line1"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby="checkout-address-error"
                    {...register("address")}
                  />

                  <FieldError
                    id="checkout-address-error"
                    message={errors.address?.message}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="checkout-city">City</label>

                  <input
                    id="checkout-city"
                    type="text"
                    autoComplete="address-level2"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby="checkout-city-error"
                    {...register("city")}
                  />

                  <FieldError
                    id="checkout-city-error"
                    message={errors.city?.message}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="checkout-postal-code">Postal code</label>

                  <input
                    id="checkout-postal-code"
                    type="text"
                    autoComplete="postal-code"
                    aria-invalid={Boolean(errors.postalCode)}
                    aria-describedby="checkout-postal-code-error"
                    {...register("postalCode")}
                  />

                  <FieldError
                    id="checkout-postal-code-error"
                    message={errors.postalCode?.message}
                  />
                </div>

                <div
                  className={`${styles.field} ${styles["field-full-width"]}`}
                >
                  <label htmlFor="checkout-country">Country</label>

                  <input
                    id="checkout-country"
                    type="text"
                    autoComplete="country-name"
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby="checkout-country-error"
                    {...register("country")}
                  />

                  <FieldError
                    id="checkout-country-error"
                    message={errors.country?.message}
                  />
                </div>
              </div>
            </section>

            <section
              className={styles["form-section"]}
              aria-labelledby="payment-heading"
            >
              <div className={styles["section-heading"]}>
                <span>03</span>

                <div>
                  <h2 id="payment-heading">Payment</h2>

                  <p>This portfolio checkout does not process real payments.</p>
                </div>
              </div>

              <div className={styles["demo-payment"]}>
                <LockKeyhole aria-hidden="true" />

                <div>
                  <strong>Demo order</strong>

                  <p>
                    No card details are required and you will not be charged.
                  </p>
                </div>
              </div>
            </section>

            {serverError && (
              <p className={styles["server-error"]} role="alert">
                {serverError}
              </p>
            )}

            <button
              className={styles["place-order-button"]}
              type="submit"
              disabled={isSubmitting || createOrderMutation.isPending}
            >
              {createOrderMutation.isPending
                ? "Placing order..."
                : `Place demo order · ${formatPrice(total)}`}
            </button>
          </form>

          <aside className={styles.summary} aria-labelledby="summary-heading">
            <div className={styles["summary-heading"]}>
              <h2 id="summary-heading">Your order</h2>

              <Link to={paths.cart}>Edit cart</Link>
            </div>

            <div className={styles["summary-items"]}>
              {cartItems.map((item) => (
                <article className={styles["summary-item"]} key={item.id}>
                  <div className={styles["item-image"]}>
                    <img
                      src={
                        item.product.images[0] ??
                        "/images/product-placeholder.svg"
                      }
                      alt={item.product.name}
                    />

                    <span aria-label={`Quantity ${item.quantity}`}>
                      {item.quantity}
                    </span>
                  </div>

                  <div className={styles["item-details"]}>
                    <h3>{item.product.name}</h3>

                    <p>
                      {item.color} / {item.size}
                    </p>
                  </div>

                  <strong>
                    {formatPrice(item.product.price * item.quantity)}
                  </strong>
                </article>
              ))}
            </div>

            <dl className={styles.totals}>
              <div>
                <dt>Subtotal</dt>

                <dd>{formatPrice(subtotal)}</dd>
              </div>

              <div>
                <dt>Delivery</dt>

                <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
              </div>

              <div className={styles["total-row"]}>
                <dt>Total</dt>

                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>

            <p className={styles["summary-note"]}>
              Product availability and final prices are verified when you
              place the order.
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
};

export default CheckoutPage;
