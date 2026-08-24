import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router";
import Container from "../../components/common/Container/Container";
import { useShop } from "../../hooks/useShop";
import { paths } from "../../router/paths";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./CartPage.module.css";

const CartPage = () => {
  const { cartItems, subtotal, updateCartQuantity, removeFromCart, clearCart } =
    useShop();

  if (cartItems.length === 0) {
    return (
      <main className={styles["cart-page"]}>
        <Container>
          <div className={styles["empty-state"]}>
            <p className={styles.eyebrow}>NØRTH</p>

            <h1>Your cart is empty</h1>

            <p>
              Explore the latest pieces and add something to your selection.
            </p>

            <Link className={styles["shop-link"]} to={paths.shop.root}>
              Shop collection
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  const hasFreeDelivery = subtotal >= 150;
  const shipping = hasFreeDelivery ? 0 : 9.9;

  return (
    <main className={styles["cart-page"]}>
      <Container>
        <div className={styles["page-header"]}>
          <div>
            <p className={styles.eyebrow}>Your selection</p>

            <h1>Cart</h1>
          </div>

          <button
            className={styles["clear-button"]}
            type="button"
            onClick={clearCart}
          >
            Clear cart
          </button>
        </div>

        <div className={styles["cart-layout"]}>
          <div className={styles["cart-items"]}>
            {cartItems.map((item) => (
              <article className={styles["cart-item"]} key={item.id}>
                <Link
                  className={styles["image-link"]}
                  to={paths.product.details(item.product.slug)}
                  aria-label={`View ${item.product.name}`}
                >
                  <img src={item.product.images[0]} alt={item.product.name} />
                </Link>

                <div className={styles["item-content"]}>
                  <div className={styles["item-top"]}>
                    <div>
                      <h2>
                        <Link to={paths.product.details(item.product.slug)}>
                          {item.product.name}
                        </Link>
                      </h2>

                      <p>
                        {item.color} / {item.size}
                      </p>
                    </div>

                    <button
                      className={styles["remove-button"]}
                      type="button"
                      aria-label={`Remove ${item.product.name} from cart`}
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 aria-hidden="true" />
                    </button>
                  </div>

                  <div className={styles["item-bottom"]}>
                    <div className={styles["quantity-control"]}>
                      <button
                        type="button"
                        aria-label={`Decrease ${item.product.name} quantity`}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity - 1)
                        }
                      >
                        <Minus aria-hidden="true" />
                      </button>

                      <span aria-live="polite">{item.quantity}</span>

                      <button
                        type="button"
                        aria-label={`Increase ${item.product.name} quantity`}
                        disabled={item.quantity >= item.product.stock}
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus aria-hidden="true" />
                      </button>
                    </div>

                    <strong>
                      {formatPrice(item.product.price * item.quantity)}
                    </strong>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className={styles.summary}>
            <p className={styles["summary-label"]}>Order summary</p>

            <div className={styles["summary-row"]}>
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className={styles["summary-row"]}>
              <span>Delivery</span>

              <span>
                {hasFreeDelivery ? "Free" : formatPrice(shipping)}
              </span>
            </div>

            {!hasFreeDelivery && (
              <p className={styles["delivery-note"]}>
                Add {formatPrice(150 - subtotal)} more for free EU delivery.
              </p>
            )}

            <div className={`${styles["summary-row"]} ${styles.total}`}>
              <span>Estimated total</span>

              <strong>{formatPrice(subtotal + shipping)}</strong>
            </div>

            <Link className={styles["checkout-button"]} to={paths.checkout}>
              Proceed to checkout
            </Link>

            <Link className={styles["continue-link"]} to={paths.shop.root}>
              Continue shopping
            </Link>
          </aside>
        </div>
      </Container>
    </main>
  );
};

export default CartPage;
