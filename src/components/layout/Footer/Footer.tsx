import { Link } from "react-router";
import { paths } from "../../../router/paths";
import styles from "./Footer.module.css";

const shopLinks = [
  {
    label: "Shop all",
    to: paths.shop.root,
  },
  {
    label: "New arrivals",
    to: paths.shop.newArrivals,
  },
  {
    label: "Sneakers",
    to: paths.shop.sneakers,
  },
  {
    label: "Clothing",
    to: paths.shop.clothing,
  },
  {
    label: "Accessories",
    to: paths.shop.accessories,
  },
];

const helpLinks = [
  {
    label: "Delivery",
    to: paths.info.delivery,
  },
  {
    label: "Returns",
    to: paths.info.returns,
  },
  {
    label: "Size guide",
    to: paths.info.sizeGuide,
  },
  {
    label: "Contact",
    to: paths.info.contact,
  },
];

const accountLinks = [
  {
    label: "My account",
    to: paths.account.root,
  },
  {
    label: "Orders",
    to: paths.account.orders,
  },
  {
    label: "Wishlist",
    to: paths.wishlist,
  },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/",
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles["footer-main"]}>
        <div className={styles["brand-column"]}>
          <Link className={styles.logo} to={paths.home} aria-label="NØRTH home">
            NØRTH
          </Link>

          <p className={styles["brand-description"]}>
            NØRTH creates modern streetwear and footwear built around
            simplicity, function and everyday movement.
          </p>

          <p className={styles["brand-tagline"]}>
            Designed for the city.
            <br />
            Made to go beyond it.
          </p>
        </div>

        <nav
          className={styles["footer-navigation"]}
          aria-label="Footer navigation"
        >
          <div className={styles["navigation-column"]}>
            <h2>Shop</h2>

            <ul>
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles["navigation-column"]}>
            <h2>Help</h2>

            <ul>
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles["navigation-column"]}>
            <h2>Account</h2>

            <ul>
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles["navigation-column"]}>
            <h2>Follow</h2>

            <ul>
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className={styles["footer-bottom"]}>
        <p>© {currentYear} NØRTH. All rights reserved.</p>

        <nav aria-label="Legal">
          <ul className={styles["legal-links"]}>
            <li>
              <Link to={paths.info.privacy}>Privacy</Link>
            </li>

            <li>
              <Link to={paths.info.terms}>Terms</Link>
            </li>

            <li>
              <Link to={paths.info.cookies}>Cookies</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className={styles["footer-wordmark"]} aria-hidden="true">
        NØRTH
      </div>
    </footer>
  );
};

export default Footer;
