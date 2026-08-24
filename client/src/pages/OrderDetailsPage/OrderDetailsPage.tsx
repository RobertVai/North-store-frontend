import { Check, ChevronLeft } from "lucide-react";
import { Link, useParams } from "react-router";

import Container from "../../components/common/Container/Container";
import { useOrderQuery } from "../../hooks/queries/useOrderQuery";
import { paths } from "../../router/paths";
import { ApiError } from "../../services/apiClient";
import { formatPrice } from "../../utils/formatPrice";
import {
  formatOrderDate,
  formatOrderReference,
  getOrderStatusLabel,
} from "../../utils/order";

import styles from "./OrderDetailsPage.module.css";

const OrderDetailsPage = () => {
  const { orderId } = useParams<{
    orderId: string;
  }>();

  const orderQuery = useOrderQuery(orderId);

  if (orderQuery.isPending) {
    return (
      <Container>
        <div className={styles["page-state"]} aria-live="polite">
          <p>NØRTH order</p>

          <h1>Loading details</h1>
        </div>
      </Container>
    );
  }

  if (orderQuery.isError) {
    const isNotFound =
      orderQuery.error instanceof ApiError && orderQuery.error.status === 404;

    return (
      <Container>
        <div className={styles["page-state"]} role="alert">
          <p>NØRTH order</p>

          <h1>{isNotFound ? "Order not found" : "Unable to load order"}</h1>

          <Link to={paths.account.orders}>Return to orders</Link>
        </div>
      </Container>
    );
  }

  const order = orderQuery.data;

  return (
    <section className={styles["order-details-page"]}>
      <Container>
        <Link className={styles["back-link"]} to={paths.account.orders}>
          <ChevronLeft aria-hidden="true" />

          All orders
        </Link>

        <header className={styles["page-header"]}>
          <div>
            <p>Order #{formatOrderReference(order.id)}</p>

            <h1>Order details</h1>
          </div>

          <div className={styles["header-meta"]}>
            <span>{formatOrderDate(order.createdAt)}</span>

            <strong
              className={
                order.status === "CANCELLED" ? styles.cancelled : undefined
              }
            >
              {getOrderStatusLabel(order.status)}
            </strong>
          </div>
        </header>

        <div className={styles["confirmation-banner"]}>
          <span>
            <Check aria-hidden="true" />
          </span>

          <div>
            <h2>
              {order.status === "CANCELLED"
                ? "This order was cancelled"
                : "Your demo order is confirmed"}
            </h2>

            <p>
              {order.status === "CANCELLED"
                ? "The order remains in your history for reference."
                : "No payment was taken. You can follow the demo status from this page."}
            </p>
          </div>
        </div>

        <div className={styles["details-layout"]}>
          <div className={styles["details-main"]}>
            <section
              className={styles["items-section"]}
              aria-labelledby="items-heading"
            >
              <div className={styles["section-title"]}>
                <h2 id="items-heading">Items</h2>

                <span>
                  {order.items.reduce(
                    (total, item) => total + item.quantity,
                    0,
                  )}
                </span>
              </div>

              <div className={styles["order-items"]}>
                {order.items.map((item) => (
                  <article className={styles["order-item"]} key={item.id}>
                    <Link
                      className={styles["image-link"]}
                      to={paths.product.details(item.productSlug)}
                      aria-label={`View ${item.productName}`}
                    >
                      <img
                        src={
                          item.imageUrl ?? "/images/product-placeholder.svg"
                        }
                        alt={item.productName}
                      />
                    </Link>

                    <div className={styles["item-details"]}>
                      <div>
                        <h3>
                          <Link to={paths.product.details(item.productSlug)}>
                            {item.productName}
                          </Link>
                        </h3>

                        <p>
                          {item.colorName} / {item.size}
                        </p>

                        <span>SKU {item.sku}</span>
                      </div>

                      <div className={styles["item-price"]}>
                        <span>Qty {item.quantity}</span>

                        <strong>
                          {formatPrice(item.totalInCents / 100)}
                        </strong>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div className={styles["information-grid"]}>
              <section aria-labelledby="delivery-address-heading">
                <h2 id="delivery-address-heading">Delivery address</h2>

                <address>
                  {order.firstName} {order.lastName}
                  <br />
                  {order.address}
                  <br />
                  {order.postalCode} {order.city}
                  <br />
                  {order.country}
                </address>
              </section>

              <section aria-labelledby="contact-information-heading">
                <h2 id="contact-information-heading">Contact</h2>

                <dl>
                  <div>
                    <dt>Email</dt>

                    <dd>{order.email}</dd>
                  </div>

                  <div>
                    <dt>Phone</dt>

                    <dd>{order.phone}</dd>
                  </div>
                </dl>
              </section>
            </div>
          </div>

          <aside className={styles.summary} aria-labelledby="total-heading">
            <h2 id="total-heading">Order total</h2>

            <dl>
              <div>
                <dt>Subtotal</dt>

                <dd>{formatPrice(order.subtotalInCents / 100)}</dd>
              </div>

              <div>
                <dt>Delivery</dt>

                <dd>
                  {order.shippingInCents === 0
                    ? "Free"
                    : formatPrice(order.shippingInCents / 100)}
                </dd>
              </div>

              <div className={styles["total-row"]}>
                <dt>Total</dt>

                <dd>{formatPrice(order.totalInCents / 100)}</dd>
              </div>
            </dl>

            <div className={styles["order-reference"]}>
              <span>Full order reference</span>

              <code>{order.id}</code>
            </div>

            <p>Demo checkout · No payment was processed.</p>
          </aside>
        </div>
      </Container>
    </section>
  );
};

export default OrderDetailsPage;
