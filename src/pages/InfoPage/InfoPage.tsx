import { Link, useLocation } from "react-router";
import Container from "../../components/common/Container/Container";
import { paths } from "../../router/paths";
import styles from "./InfoPage.module.css";

const pageContent: Record<
  string,
  {
    title: string;
    description: string;
  }
> = {
  "/delivery": {
    title: "Delivery",
    description: "Delivery information will be available here.",
  },

  "/returns": {
    title: "Returns",
    description: "Return and refund information will be available here.",
  },

  "/size-guide": {
    title: "Size guide",
    description: "Detailed NØRTH sizing information will be available here.",
  },

  "/contact": {
    title: "Contact",
    description:
      "Customer support and contact information will be available here.",
  },

  "/privacy": {
    title: "Privacy",
    description: "Our privacy policy will be available here.",
  },

  "/terms": {
    title: "Terms",
    description: "Terms and conditions will be available here.",
  },

  "/cookies": {
    title: "Cookies",
    description: "Cookie information will be available here.",
  },
};

const InfoPage = () => {
  const location = useLocation();

  const content = pageContent[location.pathname];

  if (!content) {
    return null;
  }

  return (
    <Container>
      <section className={styles["info-page"]}>
        <p className={styles["page-eyebrow"]}>NØRTH</p>

        <h1>{content.title}</h1>

        <p className={styles["page-description"]}>{content.description}</p>

        <Link className={styles["shop-link"]} to={paths.shop.root}>
          Continue shopping
        </Link>
      </section>
    </Container>
  );
};

export default InfoPage;
