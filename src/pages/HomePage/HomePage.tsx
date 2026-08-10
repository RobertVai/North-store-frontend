import BenefitsSection from "../../components/home/BenefitsSection/BenefitsSection";
import CampaignSection from "../../components/home/CampaignSection/CampaignSection";
import CategorySection from "../../components/home/CategorySection/CategorySection";
import HeroSection from "../../components/home/HeroSection/HeroSection";
import NewsletterSection from "../../components/home/NewsletterSection/NewsletterSection";
import styles from "./HomePage.module.css";

const HomePage = () => {
  return (
    <div className={styles["home-page"]}>
      <HeroSection />

      <section
        className={styles["products-placeholder"]}
        aria-labelledby="new-arrivals-title"
      >
        <div className={styles["products-placeholder-content"]}>
          <div>
            <p className={styles["section-eyebrow"]}>Just dropped</p>

            <h2 className={styles["section-title"]} id="new-arrivals-title">
              New arrivals
            </h2>
          </div>

          <p className={styles["section-description"]}>
            The latest pieces from NØRTH. Designed for everyday movement.
          </p>
        </div>
      </section>

      <CategorySection />

      <CampaignSection />

      <BenefitsSection />

      <NewsletterSection />
    </div>
  );
};

export default HomePage;
