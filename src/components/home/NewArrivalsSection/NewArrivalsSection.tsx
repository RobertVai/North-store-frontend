import { Link } from "react-router";
import { products } from "../../../data/products";
import { paths } from "../../../router/paths";
import Container from "../../common/Container/Container";
import ProductGrid from "../../product/ProductGrid/ProductGrid";
import styles from "./NewArrivalsSection.module.css";

const NewArrivalsSection = () => {
  const newArrivals = products.filter((product) => product.isNew).slice(0, 4);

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

        <ProductGrid products={newArrivals} />
      </Container>
    </section>
  );
};

export default NewArrivalsSection;
