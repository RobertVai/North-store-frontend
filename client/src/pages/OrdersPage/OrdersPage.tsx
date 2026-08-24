import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import Container from "../../components/common/Container/Container";
import { useOrdersQuery } from "../../hooks/queries/useOrdersQuery";
import { paths } from "../../router/paths";
import { formatPrice } from "../../utils/formatPrice";
import {
  formatOrderDate,
  formatOrderReference,
  getOrderStatusLabel,
} from "../../utils/order";

import styles from "./OrdersPage.module.css";

const OrdersPage = () => {
  const ordersQuery = useOrdersQuery();

  if (ordersQuery.isPending) {
    return (
      <Container>
        <div className={styles["page-state"]} aria-live="polite">
          <p>NØRTH account</p>

          <h1>Loading orders</h1>
        </div>
      </Container>
    );
  }

  if (ordersQuery.isError) {
    return (
      <Container>
        <div className={styles["page-state"]} role="alert">
          <p>NØRTH account</p>

          <h1>Unable to load orders</h1>

          <button type="button" onClick={() => ordersQuery.refetch()}>
            Try again
          </button>
        </div>
      </Container>
    );
  }

  const orders = ordersQuery.data;

  return (
    <section className={styles["orders-page"]}>
      <Container>
        <header className={styles["page-header"]}>
          <div>
            <p>Purchase history</p>

            <h1>Orders</h1>
          </div>

          <Link to={paths.account.root}>Back to account</Link>
        </header>

        {orders.length === 0 ? (
          <div className={styles["empty-state"]}>
            <h2>No orders yet</h2>

            <p>Your completed demo orders will appear here.</p>

            <Link to={paths.shop.root}>Explore collection</Link>
          </div>
        ) : (
          <div className={styles["orders-list"]}>
            {orders.map((order) => {
              const itemCount = order.items.reduce(
                (total, item) => total + item.quantity,
                0,
              );

              return (
                <article className={styles["order-card"]} key={order.id}>
                  <div className={styles["order-meta"]}>
                    <div>
                      <span>Order</span>

                      <strong>#{formatOrderReference(order.id)}</strong>
                    </div>

                    <div>
                      <span>Placed</span>

                      <strong>{formatOrderDate(order.createdAt)}</strong>
                    </div>

                    <div>
                      <span>Total</span>

                      <strong>
                        {formatPrice(order.totalInCents / 100)}
                      </strong>
                    </div>

                    <span
                      className={`${styles["status-badge"]} ${
                        order.status === "CANCELLED"
                          ? styles["status-cancelled"]
                          : ""
                      }`}
                    >
                      {getOrderStatusLabel(order.status)}
                    </span>
                  </div>

                  <div className={styles["order-content"]}>
                    <div className={styles["item-images"]}>
                      {order.items.slice(0, 3).map((item) => (
                        <img
                          key={item.id}
                          src={
                            item.imageUrl ?? "/images/product-placeholder.svg"
                          }
                          alt={item.productName}
                        />
                      ))}
                    </div>

                    <div className={styles["item-summary"]}>
                      <h2>
                        {itemCount} {itemCount === 1 ? "item" : "items"}
                      </h2>

                      <p>
                        {order.items
                          .slice(0, 2)
                          .map((item) => item.productName)
                          .join(", ")}
                        {order.items.length > 2 ? " and more" : ""}
                      </p>
                    </div>

                    <Link to={paths.account.orderDetails(order.id)}>
                      View order

                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
};

export default OrdersPage;
