import { Heart } from "lucide-react";
import { Link } from "react-router";
import { useShop } from "../../../hooks/useShop";
import { paths } from "../../../router/paths";
import type { Product } from "../../../types/product";
import { formatPrice } from "../../../utils/formatPrice";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const { toggleWishlist, isInWishlist } = useShop();

  const isWishlisted = isInWishlist(product.id);

  const productPath = paths.product.details(product.slug);

  const mainImage = product.images[0];
  const hoverImage = product.images[1];

  return (
    <article className={styles["product-card"]}>
      <div className={styles["image-wrapper"]}>
        <Link
          className={`${styles["image-link"]} ${
            product.category === "Sneakers"
              ? styles["image-link-contained"]
              : ""
          }`}
          to={productPath}
          aria-label={`View ${product.name}`}
        >
          <img
            className={styles["product-image"]}
            src={mainImage}
            alt={product.name}
            loading="lazy"
          />

          {hoverImage && (
            <img
              className={styles["hover-image"]}
              src={hoverImage}
              alt=""
              loading="lazy"
              aria-hidden="true"
            />
          )}
        </Link>

        {product.badge && (
          <span className={styles["product-badge"]}>{product.badge}</span>
        )}

        <button
          className={`${styles["wishlist-button"]} ${
            isWishlisted ? styles["wishlist-button-active"] : ""
          }`}
          type="button"
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          onClick={() => toggleWishlist(product)}
        >
          <Heart
            aria-hidden="true"
            fill={isWishlisted ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className={styles["product-info"]}>
        <div className={styles["product-heading"]}>
          <div>
            <h3 className={styles["product-name"]}>
              <Link to={productPath}>{product.name}</Link>
            </h3>

            <p className={styles["product-category"]}>{product.category}</p>
          </div>

          <div className={styles["price-wrapper"]}>
            {product.previousPrice && (
              <span className={styles["previous-price"]}>
                {formatPrice(product.previousPrice)}
              </span>
            )}

            <span className={styles["current-price"]}>
              {formatPrice(product.price)}
            </span>
          </div>
        </div>

        <div
          className={styles["product-colors"]}
          aria-label={`${product.colors.length} available colors`}
        >
          {product.colors.map((color) => (
            <span
              className={styles["color-swatch"]}
              key={color.name}
              title={color.name}
            >
              <span
                className={styles["color-swatch-inner"]}
                style={{
                  backgroundColor: color.hex,
                }}
              />
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
