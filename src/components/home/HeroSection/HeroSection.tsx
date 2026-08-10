import { Link } from "react-router";
import heroImage from "../../../assets/images/hero.jpg";
import { paths } from "../../../router/paths";
import styles from "./HeroSection.module.css";

const HeroSection = () => {
  return (
    <section className={styles["hero-section"]} aria-labelledby="hero-title">
      <img
        className={styles["hero-image"]}
        src={heroImage}
        alt="Models wearing the latest NØRTH collection"
      />

      <div className={styles["hero-overlay"]} />

      <div className={styles["hero-content"]}>
        <p className={styles["hero-eyebrow"]}>Autumn / Winter 2026</p>

        <h1 className={styles["hero-title"]} id="hero-title">
          Made for
          <br />
          the city.
          <br />
          Built for
          <br />
          everywhere.
        </h1>

        <p className={styles["hero-description"]}>
          Technical essentials designed for colder days, late nights and
          everything in between.
        </p>

        <div className={styles["hero-actions"]}>
          <Link className={styles["primary-link"]} to={paths.shop.newArrivals}>
            Shop new arrivals
          </Link>

          <Link className={styles["secondary-link"]} to={paths.shop.root}>
            Explore collection
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
