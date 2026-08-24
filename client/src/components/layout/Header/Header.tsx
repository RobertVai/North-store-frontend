import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useShop } from "../../../hooks/useShop";
import { paths } from "../../../router/paths";
import Container from "../../common/Container/Container";
import SearchPanel from "../SearchPanel/SearchPanel";
import styles from "./Header.module.css";

const navigationItems = [
  {
    label: "New Arrivals",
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

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const { cartCount, wishlistCount } = useShop();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  const openMenu = () => {
    setIsSearchOpen(false);
    setIsMenuOpen(true);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const openSearch = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(true);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);

    requestAnimationFrame(() => {
      searchButtonRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.body.classList.add("menu-open");
    document.addEventListener("keydown", handleKeyDown);

    const menuButton = menuButtonRef.current;

    closeButtonRef.current?.focus();

    return () => {
      document.body.classList.remove("menu-open");

      document.removeEventListener("keydown", handleKeyDown);

      menuButton?.focus();
    };
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles["announcement-bar"]}>
        <p>Free EU delivery on orders over €150</p>
      </div>

      <Container>
        <div className={styles["header-content"]}>
          <button
            ref={menuButtonRef}
            className={styles["mobile-menu-button"]}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={openMenu}
          >
            <Menu aria-hidden="true" />
          </button>

          <Link className={styles.logo} to={paths.home} aria-label="NØRTH home">
            NØRTH
          </Link>

          <nav
            className={styles["desktop-navigation"]}
            aria-label="Main navigation"
          >
            <ul className={styles["navigation-list"]}>
              {navigationItems.map((item) => (
                <li key={item.label}>
                  <Link className={styles["navigation-link"]} to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles["header-actions"]}>
            <button
              ref={searchButtonRef}
              className={styles["action-button"]}
              type="button"
              aria-label="Search"
              aria-expanded={isSearchOpen}
              aria-controls="site-search"
              onClick={openSearch}
            >
              <Search aria-hidden="true" />
            </button>

            <Link
              className={styles["action-button"]}
              to={paths.wishlist}
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart aria-hidden="true" />

              {wishlistCount > 0 && (
                <span className={styles["cart-count"]} aria-hidden="true">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              className={styles["action-button"]}
              to={paths.account.root}
              aria-label="Account"
            >
              <UserRound aria-hidden="true" />
            </Link>

            <Link
              className={styles["action-button"]}
              to="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
            >
              <ShoppingBag aria-hidden="true" />

              {cartCount > 0 && (
                <span className={styles["cart-count"]} aria-hidden="true">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </Container>

      <SearchPanel isOpen={isSearchOpen} onClose={closeSearch} />

      <div
        className={`${styles.overlay} ${
          isMenuOpen ? styles["overlay-visible"] : ""
        }`}
        aria-hidden="true"
        onClick={closeMenu}
      />

      <aside
        className={`${styles["mobile-menu"]} ${
          isMenuOpen ? styles["mobile-menu-open"] : ""
        }`}
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
      >
        <div className={styles["mobile-menu-header"]}>
          <Link
            className={styles["mobile-menu-logo"]}
            to={paths.home}
            onClick={closeMenu}
          >
            NØRTH
          </Link>

          <button
            ref={closeButtonRef}
            className={styles["close-menu-button"]}
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          <ul className={styles["mobile-navigation-list"]}>
            <li>
              <button
                className={styles["mobile-navigation-link"]}
                type="button"
                onClick={openSearch}
              >
                Search
              </button>
            </li>

            {navigationItems.map((item) => (
              <li key={item.label}>
                <Link
                  className={styles["mobile-navigation-link"]}
                  to={item.to}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            <li>
              <Link
                className={styles["mobile-navigation-link"]}
                to={paths.shop.root}
                onClick={closeMenu}
              >
                Shop All
              </Link>
            </li>
          </ul>
        </nav>

        <div className={styles["mobile-menu-footer"]}>
          <Link to={paths.account.root} onClick={closeMenu}>
            Account
          </Link>

          <Link to={paths.wishlist} onClick={closeMenu}>
            Wishlist
            {wishlistCount > 0 ? ` (${wishlistCount})` : ""}
          </Link>

          <Link to="/cart" onClick={closeMenu}>
            Cart
            {cartCount > 0 ? ` (${cartCount})` : ""}
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Header;
