import { useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import { useShop } from "../../../hooks/useShop";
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

  const isOneSizeProduct =
    product.sizes.length === 1 && product.sizes[0] === "One Size";

  const effectiveSize = isOneSizeProduct ? "One Size" : selectedSize;

  const increaseQuantity = () => {
    setQuantity((previousQuantity) =>
      Math.min(previousQuantity + 1, product.stock),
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
      <div className={styles["product-heading"]}>
        <div>
          <p className={styles["product-line"]}>NØRTH / {product.line}</p>

          <h1 className={styles["product-name"]}>{product.name}</h1>
        </div>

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

      <p className={styles.description}>{product.description}</p>

      <fieldset className={styles["option-group"]}>
        <legend>
          Color
          <span>{selectedColor}</span>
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
        <legend>
          Size
          {!isOneSizeProduct && selectedSize && <span>{selectedSize}</span>}
        </legend>

        <div className={styles["size-options"]}>
          {product.sizes.map((size) => (
            <button
              className={`${styles["size-button"]} ${
                effectiveSize === size ? styles["size-button-active"] : ""
              }`}
              key={size}
              type="button"
              aria-pressed={effectiveSize === size}
              onClick={() => {
                setSelectedSize(size);
                setMessage("");
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </fieldset>

      <div className={styles["stock-status"]}>
        {product.stock <= 0 ? (
          <p>Out of stock</p>
        ) : product.stock <= 5 ? (
          <p>Only {product.stock} left</p>
        ) : (
          <p>In stock</p>
        )}
      </div>

      <div className={styles["quantity-section"]}>
        <span>Quantity</span>

        <div className={styles["quantity-control"]}>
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
            disabled={product.stock <= 0 || quantity >= product.stock}
            onClick={increaseQuantity}
          >
            <Plus aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        className={styles["add-to-cart-button"]}
        type="button"
        onClick={handleAddToCart}
        disabled={product.stock <= 0}
      >
        {product.stock <= 0 ? "Out of stock" : "Add to cart"}
      </button>

      <div className={styles["form-message"]} aria-live="polite">
        {message}
      </div>

      <div className={styles["product-services"]}>
        <div>
          <h2>Delivery</h2>
          <p>Free EU delivery on orders over €150.</p>
        </div>

        <div>
          <h2>Returns</h2>
          <p>Returns accepted within 30 days of delivery.</p>
        </div>

        <div>
          <h2>Secure checkout</h2>
          <p>
            Payments are processed securely through trusted payment providers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductPurchasePanel;
