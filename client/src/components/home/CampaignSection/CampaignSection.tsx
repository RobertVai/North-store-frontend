import { Link } from "react-router";
import campaignImage from "../../../assets/images/campaign.jpg";
import { paths } from "../../../router/paths";
import styles from "./CampaignSection.module.css";

const CampaignSection = () => {
  return (
    <section
      className={styles["campaign-section"]}
      aria-labelledby="campaign-title"
    >
      <img
        className={styles["campaign-image"]}
        src={campaignImage}
        alt="NØRTH campaign featuring two people in an underground station"
      />

      <div className={styles["campaign-overlay"]} />

      <div className={styles["campaign-content"]}>
        <p className={styles["campaign-eyebrow"]}>Campaign 01</p>

        <h2 className={styles["campaign-title"]} id="campaign-title">
          Between
          <br />
          seasons
        </h2>

        <p className={styles["campaign-description"]}>
          Built around layers, movement and changing weather. A collection
          designed for cold mornings, city streets and late nights.
        </p>

        <Link className={styles["campaign-link"]} to={paths.shop.root}>
          Explore the campaign
        </Link>
      </div>
    </section>
  );
};

export default CampaignSection;
