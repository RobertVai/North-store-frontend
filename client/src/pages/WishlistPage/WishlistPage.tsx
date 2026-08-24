import { Link } from "react-router";
import Container from "../../components/common/Container/Container";
import ProductGrid from "../../components/product/ProductGrid/ProductGrid";
import { useShop } from "../../hooks/useShop";
import { paths } from "../../router/paths";
import styles from "./WishlistPage.module.css";

const WishlistPage = () => {
  const { wishlistItems, clearWishlist } = useShop();

  if (wishlistItems.length === 0) {
    return (
      <main className={styles["wishlist-page"]}>
        <Container>
          <div className={styles["empty-state"]}>
            <p className={styles.eyebrow}>Saved pieces</p>

            <h1>Your wishlist is empty</h1>

            <p>Save pieces you like and return to them whenever you want.</p>

            <Link className={styles["shop-link"]} to={paths.shop.root}>
              Explore collection
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className={styles["wishlist-page"]}>
      <Container>
        <div className={styles["page-header"]}>
          <div>
            <p className={styles.eyebrow}>Saved pieces</p>

            <h1>Wishlist</h1>
          </div>

          <div className={styles["header-side"]}>
            <span>
              {wishlistItems.length}{" "}
              {wishlistItems.length === 1 ? "item" : "items"}
            </span>

            <button type="button" onClick={clearWishlist}>
              Clear wishlist
            </button>
          </div>
        </div>

        <div className={styles["product-section"]}>
          <ProductGrid products={wishlistItems} />
        </div>
      </Container>
    </main>
  );
};

export default WishlistPage;
