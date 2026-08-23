import { Link } from "react-router";

import { useProductsQuery } from "../../../hooks/queries/useProductsQuery";
import { paths } from "../../../router/paths";

import Container from "../../common/Container/Container";
import ProductGrid from "../../product/ProductGrid/ProductGrid";

import styles from "./NewArrivalsSection.module.css";

const NewArrivalsSection = () => {
  const productsQuery = useProductsQuery("new=true&sort=newest");

  const newArrivals = (productsQuery.data ?? []).slice(0, 4);

  return (
    <section
      className={styles["new-arrivals-section"]}
      aria-labelledby="new-arrivals-title"
    >
      <Container>
        <div className={styles["section-header"]}>
          <div>
            <p className={styles["section-eyebrow"]}>Just dropped</p>

            <h2 className={styles["section-title"]} id="new-arrivals-title">
              New arrivals
            </h2>
          </div>

          <div className={styles["section-side"]}>
            <p className={styles["section-description"]}>
              The latest pieces from NØRTH. Designed for everyday movement.
            </p>

            <Link
              className={styles["view-all-link"]}
              to={paths.shop.newArrivals}
            >
              View all
            </Link>
          </div>
        </div>

        {productsQuery.isPending ? (
          <p className={styles["section-description"]} aria-live="polite">
            Loading new arrivals...
          </p>
        ) : productsQuery.isError ? (
          <p className={styles["section-description"]} role="alert">
            Unable to load new arrivals.
          </p>
        ) : newArrivals.length > 0 ? (
          <ProductGrid products={newArrivals} />
        ) : (
          <p className={styles["section-description"]}>
            No new arrivals available.
          </p>
        )}
      </Container>
    </section>
  );
};

export default NewArrivalsSection;
