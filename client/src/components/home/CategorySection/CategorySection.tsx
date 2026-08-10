import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { paths } from "../../../router/paths";
import Container from "../../common/Container/Container";
import styles from "./CategorySection.module.css";

const categories = [
  {
    name: "Sneakers",
    number: "01",
    to: paths.shop.sneakers,
  },
  {
    name: "Clothing",
    number: "02",
    to: paths.shop.clothing,
  },
  {
    name: "Accessories",
    number: "03",
    to: paths.shop.accessories,
  },
];

const CategorySection = () => {
  return (
    <section
      className={styles["category-section"]}
      aria-labelledby="categories-title"
    >
      <Container>
        <div className={styles["section-header"]}>
          <p className={styles["section-eyebrow"]}>Explore NØRTH</p>

          <h2 className={styles["section-title"]} id="categories-title">
            Shop by category
          </h2>
        </div>

        <ul className={styles["category-list"]}>
          {categories.map((category) => (
            <li key={category.name}>
              <Link className={styles["category-link"]} to={category.to}>
                <span className={styles["category-number"]}>
                  {category.number}
                </span>

                <span className={styles["category-name"]}>{category.name}</span>

                <ArrowUpRight
                  className={styles["category-icon"]}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default CategorySection;
