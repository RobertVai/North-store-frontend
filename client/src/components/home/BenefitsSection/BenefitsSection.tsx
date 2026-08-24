import { Headphones, RotateCcw, Truck } from "lucide-react";
import Container from "../../common/Container/Container";
import styles from "./BenefitsSection.module.css";

const benefits = [
  {
    icon: Truck,
    title: "Free EU delivery",
    description:
      "Complimentary delivery from €150, with tracking on every order.",
  },
  {
    icon: RotateCcw,
    title: "30-day returns",
    description: "Return unworn pieces within 30 days of delivery.",
  },
  {
    icon: Headphones,
    title: "Product support",
    description: "Sizing, care and demo-order guidance from the NØRTH team.",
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
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <li className={styles["benefit-item"]} key={benefit.title}>
                <Icon aria-hidden="true" />

                <h2 className={styles["benefit-title"]}>{benefit.title}</h2>

                <p className={styles["benefit-description"]}>
                  {benefit.description}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
};

export default BenefitsSection;
