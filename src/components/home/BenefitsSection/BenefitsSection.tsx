import Container from "../../common/Container/Container";
import styles from "./BenefitsSection.module.css";

const benefits = [
  {
    title: "Free EU delivery",
    description: "Free delivery on orders over €150.",
  },
  {
    title: "30-day returns",
    description: "Simple returns within 30 days of delivery.",
  },
  {
    title: "Secure checkout",
    description: "Protected payments through trusted payment providers.",
  },
];

const BenefitsSection = () => {
  return (
    <section
      className={styles["benefits-section"]}
      aria-label="Shopping benefits"
    >
      <Container>
        <ul className={styles["benefits-grid"]}>
          {benefits.map((benefit) => (
            <li className={styles["benefit-item"]} key={benefit.title}>
              <h2 className={styles["benefit-title"]}>{benefit.title}</h2>

              <p className={styles["benefit-description"]}>
                {benefit.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default BenefitsSection;
