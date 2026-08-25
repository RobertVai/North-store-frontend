import { useState } from "react";
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  Ruler,
  Star,
} from "lucide-react";
import { Link } from "react-router";
import {
  getProductContent,
  getProductReviewSummary,
} from "../../../content/productContent";
import { useShop } from "../../../hooks/useShop";
import { paths } from "../../../router/paths";
import type { Product } from "../../../types/product";
import { formatPrice } from "../../../utils/formatPrice";
import styles from "./ProductPurchasePanel.module.css";

type ProductPurchasePanelProps = {
  product: Product;
};

const ProductPurchasePanel = ({ product }: ProductPurchasePanelProps) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "",
  );
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const isWishlisted = isInWishlist(product.id);
  const productContent = getProductContent(product);
  const reviewSummary = getProductReviewSummary(product);
  const discountPercentage =
    product.previousPrice && product.previousPrice > product.price
      ? Math.round(
          ((product.previousPrice - product.price) / product.previousPrice) *
            100,
        )
      : null;
  const isOneSizeProduct =
    product.sizes.length === 1 && product.sizes[0] === "One Size";
  const effectiveSize = isOneSizeProduct ? "One Size" : selectedSize;
  const getVariantStock = (color: string, size: string) =>
    product.variants
      .filter(
        (variant) => variant.color.name === color && variant.size === size,
      )
      .reduce((totalStock, variant) => totalStock + variant.stock, 0);
  const selectedVariantStock =
    selectedColor && effectiveSize && product.variants.length > 0
      ? getVariantStock(selectedColor, effectiveSize)
      : product.stock;

  const increaseQuantity = () => {
    setQuantity((previousQuantity) =>
      Math.min(previousQuantity + 1, selectedVariantStock),
    );
  };

  const decreaseQuantity = () => {
    setQuantity((previousQuantity) => Math.max(previousQuantity - 1, 1));
  };

  const handleAddToCart = () => {
    if (product.stock <= 0) {
      setMessage("This product is currently out of stock.");
      return;
    }

    if (!selectedColor) {
      setMessage("Please select a color.");
      return;
    }

    if (!effectiveSize) {
      setMessage("Please select a size.");
      return;
    }

    if (selectedVariantStock <= 0) {
      setMessage("This color and size combination is currently out of stock.");
      return;
    }

    if (quantity > selectedVariantStock) {
      setMessage(`Only ${selectedVariantStock} units are currently available.`);
      return;
    }

    addToCart({
      product,
      color: selectedColor,
      size: effectiveSize,
      quantity,
    });

    setMessage(`${product.name} added to cart.`);
  };

  return (
    <div className={styles["purchase-panel"]}>
      <p className={styles["product-line"]}>
        NØRTH Labs · {product.category}
      </p>

      <h1 className={styles["product-name"]}>{product.name}</h1>

      <div className={styles["price-wrapper"]}>
        <span
          className={`${styles["current-price"]} ${
            discountPercentage ? styles["sale-price"] : ""
          }`}
        >
          {formatPrice(product.price)}
        </span>

        {product.previousPrice && (
          <span className={styles["previous-price"]}>
            {formatPrice(product.previousPrice)}
          </span>
        )}

        {discountPercentage && (
          <span className={styles["discount-badge"]}>
            &minus;{discountPercentage}%
          </span>
        )}
      </div>

      <div
        className={styles["review-summary"]}
        aria-label={`${reviewSummary.rating} out of 5 stars, ${reviewSummary.reviewCount} reviews`}
      >
        <span className={styles["review-stars"]} aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} fill="currentColor" />
          ))}
        </span>

        <span>{reviewSummary.rating.toFixed(1)}</span>
        <span aria-hidden="true">&middot;</span>
        <span>{reviewSummary.reviewCount} reviews</span>
      </div>

      <p className={styles.description}>{product.description}</p>

      <div
        className={`${styles["stock-status"]} ${
          product.stock <= 0 ? styles["stock-status-empty"] : ""
        } ${
          product.stock > 0 && product.stock <= 5
            ? styles["stock-status-limited"]
            : ""
        }`}
      >
        {product.stock > 0 && <Check aria-hidden="true" />}

        <span>
          {product.stock <= 0
            ? "Out of stock"
            : product.stock <= 5
              ? `Limited stock · ${product.stock} units`
              : "In stock · Ready to dispatch"}
        </span>
      </div>

      <fieldset className={styles["option-group"]}>
        <legend className={styles["option-heading"]}>
          <span className={styles["option-label"]}>Color</span>
          <span className={styles["option-value"]}>{selectedColor}</span>
        </legend>

        <div className={styles["color-options"]}>
          {product.colors.map((color) => (
            <button
              className={`${styles["color-button"]} ${
                selectedColor === color.name
                  ? styles["color-button-active"]
                  : ""
              }`}
              key={color.name}
              type="button"
              aria-label={`Select ${color.name}`}
              aria-pressed={selectedColor === color.name}
              onClick={() => {
                setSelectedColor(color.name);

                if (
                  selectedSize &&
                  getVariantStock(color.name, selectedSize) <= 0
                ) {
                  setSelectedSize("");
                  setQuantity(1);
                }

                setMessage("");
              }}
            >
              <span
                style={{
                  backgroundColor: color.hex,
                }}
                aria-hidden="true"
              />

              <span>{color.name}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles["option-group"]}>
        <legend
          className={`${styles["option-heading"]} ${styles["size-heading"]}`}
        >
          <span className={styles["option-label"]}>
            Size
            {!isOneSizeProduct && selectedSize && (
              <span className={styles["option-value"]}>{selectedSize}</span>
            )}
          </span>

          {!isOneSizeProduct && (
            <Link to={paths.info.sizeGuide}>
              <Ruler aria-hidden="true" />
              Size guide
            </Link>
          )}
        </legend>

        <div className={styles["size-options"]}>
          {product.sizes.map((size) => (
            <button
              className={`${styles["size-button"]} ${
                effectiveSize === size ? styles["size-button-active"] : ""
              }`}
              key={size}
              type="button"
              disabled={
                product.variants.length > 0 &&
                getVariantStock(selectedColor, size) <= 0
              }
              aria-pressed={effectiveSize === size}
              onClick={() => {
                setSelectedSize(size);
                setQuantity((previousQuantity) =>
                  Math.min(
                    previousQuantity,
                    Math.max(getVariantStock(selectedColor, size), 1),
                  ),
                );
                setMessage("");
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </fieldset>

      <div className={styles["action-row"]}>
        <div
          className={styles["quantity-control"]}
          role="group"
          aria-label="Quantity"
        >
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity === 1}
            onClick={decreaseQuantity}
          >
            <Minus aria-hidden="true" />
          </button>

          <span aria-live="polite">{quantity}</span>

          <button
            type="button"
            aria-label="Increase quantity"
            disabled={
              product.stock <= 0 || quantity >= selectedVariantStock
            }
            onClick={increaseQuantity}
          >
            <Plus aria-hidden="true" />
          </button>
        </div>

        <button
          className={styles["add-to-cart-button"]}
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
        >
          {product.stock <= 0 ? "Out of stock" : "Add to cart"}
        </button>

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

      <div className={styles["form-message"]} aria-live="polite">
        {message}
      </div>

      <div className={styles["product-accordions"]}>
        <details>
          <summary>
            <span>Product details</span>
            <ChevronDown aria-hidden="true" />
          </summary>

          <div className={styles["accordion-content"]}>
            <p>{productContent.introduction}</p>

            <ul>
              {productContent.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </details>

        <details>
          <summary>
            <span>Delivery</span>
            <ChevronDown aria-hidden="true" />
          </summary>

          <div className={styles["accordion-content"]}>
            <p>
              Free EU delivery from €150. Orders below the threshold ship for
              €9.90 and include tracking.
            </p>

            <Link to={paths.info.delivery}>Read delivery information</Link>
          </div>
        </details>

        <details>
          <summary>
            <span>Returns &amp; care</span>
            <ChevronDown aria-hidden="true" />
          </summary>

          <div className={styles["accordion-content"]}>
            <p>
              Unworn items can be returned within 30 days. {productContent.care}
            </p>

            <Link to={paths.info.returns}>Read the returns policy</Link>
          </div>
        </details>
      </div>
    </div>
  );
};

export default ProductPurchasePanel;
