import { getProductContent } from "../../../content/productContent";
import type { Product } from "../../../types/product";
import styles from "./ProductInformation.module.css";

type ProductInformationProps = {
  product: Product;
};

const ProductInformation = ({ product }: ProductInformationProps) => {
  const content = getProductContent(product);

  return (
    <section
      className={styles["product-information"]}
      aria-labelledby="product-information-title"
    >
      <div className={styles["information-heading"]}>
        <p>{product.line} / Product notes</p>

        <h2 id="product-information-title">Designed for repeat wear</h2>
      </div>

      <div className={styles["information-intro"]}>
        <p>{content.introduction}</p>

        <ul>
          {content.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>

      <div className={styles["information-grid"]}>
        <article>
          <span>01</span>
          <h3>Construction</h3>
          <p>{content.construction}</p>
        </article>

        <article>
          <span>02</span>
          <h3>Fit &amp; use</h3>
          <p>{content.fit}</p>
        </article>

        <article>
          <span>03</span>
          <h3>Care</h3>
          <p>{content.care}</p>
        </article>
      </div>
    </section>
  );
};

export default ProductInformation;
